/* ============================================================================
 * TOEIC SPEAKING — REUSABLE RECORDING STUDIO + SUPABASE AI/TEACHER GRADER
 * Tích hợp trực tiếp với VstepSpeakingGrader (Supabase + Edge Function swift-worker
 * + Trang Giáo viên teacher-grading.html + Chuông thông báo Bài sửa Speaking).
 * ============================================================================ */

(function () {
    'use strict';

    const SUBMISSIONS_STORAGE_KEY = 'toeic_speaking_submissions_v1';

    const SpeakingStudio = {
        containerId: null,
        config: null,

        // Recorder & Visualizer
        mediaStream: null,
        mediaRecorder: null,
        audioCtx: null,
        analyser: null,
        waveRafId: null,
        chunks: [],
        isRecording: false,
        isAutoExamMode: false,

        // Timers
        phase: 'idle', // 'idle' | 'prep' | 'recording' | 'review'
        prepLeft: 45,
        speakLeft: 45,
        elapsedSec: 0,
        timerInterval: null,

        // Draft audio blobs per itemKey in memory
        drafts: {}, // { [itemKey]: { blob, url, mime, durationSec, sizeKb, createdAt } }
        graderHandle: null,
        sfxCtx: null,

        getStorageKey() {
            const id = this.getStudentIdentity() || {};
            const name = String(id.name || '').trim().toLowerCase();
            const cls = String(id.classCode || '').trim().toUpperCase();
            return name ? `${SUBMISSIONS_STORAGE_KEY}::${name}__${cls}` : SUBMISSIONS_STORAGE_KEY;
        },

        loadSubmittedMap() {
            try {
                const key = this.getStorageKey();
                let raw = localStorage.getItem(key);
                // One-time migration from legacy shared key into the logged-in student's own backup key
                if (!raw && key !== SUBMISSIONS_STORAGE_KEY) {
                    const legacyRaw = localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
                    if (legacyRaw) {
                        const id = this.getStudentIdentity() || {};
                        const myName = String(id.name || '').trim().toLowerCase();
                        const legacy = JSON.parse(legacyRaw);
                        if (legacy && typeof legacy === 'object') {
                            const mine = {};
                            Object.keys(legacy).forEach((k) => {
                                const rec = legacy[k];
                                const recName = String((rec && rec.studentName) || '').trim().toLowerCase();
                                if (!recName || recName === myName) mine[k] = rec;
                            });
                            if (Object.keys(mine).length > 0) {
                                localStorage.setItem(key, JSON.stringify(mine));
                                return mine;
                            }
                        }
                    }
                }
                const parsed = raw ? JSON.parse(raw) : {};
                return parsed && typeof parsed === 'object' ? parsed : {};
            } catch (_) {
                return {};
            }
        },

        saveSubmittedRecord(itemKey, record) {
            try {
                const map = this.loadSubmittedMap();
                map[itemKey] = record;
                localStorage.setItem(this.getStorageKey(), JSON.stringify(map));
            } catch (_) {}
        },

        isSubmitted(itemKey) {
            const map = this.loadSubmittedMap();
            return !!map[itemKey];
        },

        getSubmittedRecord(itemKey) {
            const map = this.loadSubmittedMap();
            return map[itemKey] || null;
        },

        getSubmittedCount(keys) {
            const map = this.loadSubmittedMap();
            return (keys || []).filter((k) => !!map[k]).length;
        },

        playBeep(freq = 880, dur = 0.2) {
            try {
                if (!this.sfxCtx) {
                    this.sfxCtx = new (window.AudioContext || window.webkitAudioContext)();
                }
                if (this.sfxCtx.state === 'suspended') this.sfxCtx.resume();
                const now = this.sfxCtx.currentTime;
                const osc = this.sfxCtx.createOscillator();
                const gain = this.sfxCtx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now);
                gain.gain.setValueAtTime(0.14, now);
                gain.gain.exponentialRampToValueAtTime(0.008, now + dur);
                osc.connect(gain);
                gain.connect(this.sfxCtx.destination);
                osc.start(now);
                osc.stop(now + dur);
            } catch (_) {}
        },

        pickSupportedMime() {
            if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) {
                return '';
            }
            const candidates = [
                'audio/mp4',
                'audio/webm;codecs=opus',
                'audio/webm',
                'audio/ogg;codecs=opus'
            ];
            for (const m of candidates) {
                try {
                    if (MediaRecorder.isTypeSupported(m)) return m;
                } catch (_) {}
            }
            return '';
        },

        formatTime(sec) {
            const safe = Math.max(0, Math.floor(sec || 0));
            const m = Math.floor(safe / 60);
            const s = safe % 60;
            return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
        },

        formatTimestamp(ts) {
            const d = new Date(ts || Date.now());
            const pad = (n) => (n < 10 ? '0' + n : '' + n);
            return `${pad(d.getHours())}:${pad(d.getMinutes())} • ${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
        },

        getStudentIdentity() {
            if (window.ToeicSpeakingAuth && typeof window.ToeicSpeakingAuth.getIdentity === 'function') {
                return window.ToeicSpeakingAuth.getIdentity();
            }
            try {
                const ssoRaw = localStorage.getItem('vstep_elearning_sso_v1');
                if (ssoRaw) {
                    const sso = JSON.parse(ssoRaw);
                    if (sso && sso.studentName) {
                        return {
                            name: String(sso.studentName).trim(),
                            classCode: String(sso.classCode || 'TOEIC2026').trim().toUpperCase()
                        };
                    }
                }
            } catch (_) {}
            try {
                return {
                    name: sessionStorage.getItem('toeic_speaking_name') || '',
                    classCode: sessionStorage.getItem('toeic_speaking_class') || 'TOEIC2026'
                };
            } catch (_) {
                return { name: '', classCode: 'TOEIC2026' };
            }
        },

        stopAll() {
            if (this.timerInterval) {
                clearInterval(this.timerInterval);
                this.timerInterval = null;
            }
            this.stopWaveform();
            if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
                try {
                    this.mediaRecorder.onstop = null;
                    this.mediaRecorder.stop();
                } catch (_) {}
            }
            if (this.mediaStream) {
                try {
                    this.mediaStream.getTracks().forEach((t) => t.stop());
                } catch (_) {}
                this.mediaStream = null;
            }
            this.isRecording = false;
            this.isAutoExamMode = false;
            this.phase = 'idle';
        },

        mount(containerId, config) {
            this.stopAll();
            this.containerId = containerId;
            this.graderHandle = null;
            this.config = Object.assign({
                itemKey: 'default_item',
                testId: 201,
                topicTitle: 'TOEIC Speaking Practice',
                audioLabel: 'Speaking Recording',
                promptText: '',
                prepSeconds: 45,
                speakSeconds: 45,
                hideFreeRecord: false,
                onSubmitted: null
            }, config || {});
            this.prepLeft = this.config.prepSeconds;
            this.speakLeft = this.config.speakSeconds;
            this.elapsedSec = 0;
            this.render();
        },

        render() {
            const root = document.getElementById(this.containerId);
            if (!root || !this.config) return;

            const key = this.config.itemKey;
            const draft = this.drafts[key] || null;
            const submitted = this.getSubmittedRecord(key);
            const prepSec = this.config.prepSeconds;
            const speakSec = this.config.speakSeconds;

            let statusText = 'Ghi âm bài nói của bạn, nghe lại rồi gửi cho Trợ lý Miss Nguyệt & Giáo viên chấm điểm chi tiết';
            let clockText = this.formatTime(prepSec);
            let clockClass = '';

            if (this.phase === 'prep') {
                statusText = `⏳ Đang đếm ngược ${prepSec}s CHUẨN BỊ — Hết giờ sẽ tự bật micro ghi âm!`;
                clockText = this.formatTime(this.prepLeft);
                clockClass = 'ss-clock-prep';
            } else if (this.phase === 'recording') {
                statusText = this.isAutoExamMode
                    ? `🔴 ĐANG GHI ÂM THI THẬT (${speakSec}s) — Đọc to, rõ âm cuối và tự nhiên!`
                    : '🔴 ĐANG GHI ÂM TỰ DO — Bấm "Dừng Ghi Âm" khi đọc xong!';
                clockText = this.isAutoExamMode ? this.formatTime(this.speakLeft) : this.formatTime(this.elapsedSec);
                clockClass = 'ss-clock-rec';
            } else if (draft) {
                statusText = `🎧 Đã ghi âm xong (${this.formatTime(draft.durationSec)} • ${draft.sizeKb} KB) — Nghe lại rồi bấm nút Nộp bài chấm điểm bên dưới nhé!`;
                clockText = this.formatTime(draft.durationSec);
                clockClass = 'ss-clock-ready';
            }

            root.innerHTML = `
                <div class="ss-studio-box ${this.phase === 'recording' ? 'is-recording' : ''}">
                    <div class="ss-top-row">
                        <div class="ss-title-group">
                            <span class="ss-mic-badge">${this.phase === 'recording' ? '🔴' : '🎙️'}</span>
                            <div>
                                <div class="ss-heading">
                                    PHÒNG GHI ÂM &amp; NỘP BÀI CHẤM ĐIỂM
                                    ${submitted ? `<span class="ss-submitted-chip">✅ Đã nộp (${submitted.timeLabel})</span>` : `<span class="ss-pending-chip">Chưa nộp bài</span>`}
                                </div>
                                <div class="ss-status-text" id="ssStatusText">${statusText}</div>
                            </div>
                        </div>
                        <div class="ss-clock ${clockClass}" id="ssClockDisplay">${clockText}</div>
                    </div>

                    <!-- Thanh Tiến Trình -->
                    <div class="ss-progress-track">
                        <div class="ss-progress-fill" id="ssProgressBar" style="width:${this.getProgressPercent()}%; background:${this.getProgressColor()};"></div>
                    </div>

                    <!-- Sóng Âm Trực Tiếp Khi Đang Ghi Âm -->
                    <div class="ss-wave-wrap" id="ssWaveWrap" style="display:${this.phase === 'recording' ? 'flex' : 'none'};">
                        <span class="ss-rec-dot-pill"><span class="ss-dot-blink"></span> REC</span>
                        <canvas id="ssWaveCanvas" class="ss-wave-canvas" width="520" height="44"></canvas>
                        <span class="ss-wave-hint">Micro đang thu giọng nói của bạn...</span>
                    </div>

                    <!-- Các Nút Điều Khiển Ghi Âm -->
                    <div class="ss-controls-row">
                        ${this.phase === 'prep' ? `
                            <button type="button" class="ss-btn ss-btn-rec" onclick="SpeakingStudio.skipPrepAndRecordNow()">
                                🎙️ Bỏ Qua Chuẩn Bị &amp; Ghi Âm Ngay
                            </button>
                            <button type="button" class="ss-btn ss-btn-muted" onclick="SpeakingStudio.cancelSession()">
                                ⏹️ Hủy
                            </button>
                        ` : this.phase === 'recording' ? `
                            <button type="button" class="ss-btn ss-btn-stop-rec" onclick="SpeakingStudio.finishRecording()">
                                ⏹️ Dừng Ghi Âm &amp; Nghe Lại
                            </button>
                            <button type="button" class="ss-btn ss-btn-muted" onclick="SpeakingStudio.cancelSession()">
                                ✖️ Hủy Bản Này
                            </button>
                        ` : `
                            <button type="button" class="ss-btn ss-btn-exam" onclick="SpeakingStudio.startAutoExamMode()">
                                🚀 Thi Thật (${prepSec}s Chuẩn Bị → ${speakSec}s Ghi Âm)
                            </button>
                            ${this.config.hideFreeRecord ? '' : `
                            <button type="button" class="ss-btn ss-btn-rec" onclick="SpeakingStudio.startFreeRecording()">
                                🔴 ${draft ? 'Ghi Âm Lại (Tự Do)' : 'Bắt Đầu Ghi Âm Tự Do'}
                            </button>
                            `}
                        `}
                    </div>

                    <!-- Nghe lại bản ghi âm mới nhất -->
                    ${draft && this.phase !== 'recording' && this.phase !== 'prep' ? `
                        <div class="ss-review-card">
                            <div class="ss-review-head">
                                <span>🎧 <strong>Bản ghi âm của bạn</strong></span>
                                <span class="ss-file-meta">Thời lượng: <strong>${this.formatTime(draft.durationSec)}</strong> • Dung lượng: <strong>${draft.sizeKb} KB</strong></span>
                            </div>
                            <audio id="ssDraftAudio" class="ss-audio-player" controls data-no-auto-upload="true" src="${draft.url}"></audio>
                            <div class="ss-submit-actions">
                                <button type="button" class="ss-btn ss-btn-download" onclick="SpeakingStudio.downloadDraft()">
                                    <i class="fa-solid fa-download"></i> Tải File Ghi Âm
                                </button>
                                <button type="button" class="ss-btn ss-btn-muted" onclick="SpeakingStudio.clearDraft()">
                                    <i class="fa-solid fa-trash-can"></i> Xóa &amp; Ghi Lại
                                </button>
                            </div>
                        </div>
                    ` : ''}

                    <div id="ssErrorMsg" class="ss-error-msg" style="display:none;"></div>

                    <!-- Khung Nộp Bài & Trả Kết Quả Chấm Điểm Supabase (chuẩn VSTEP Speaking Mock Tests) -->
                    <div id="ssGraderHost" class="ss-grader-host"></div>
                </div>
            `;

            this.mountGraderPanel();
        },

        mountGraderPanel() {
            const hostEl = document.getElementById('ssGraderHost');
            if (!hostEl || !this.config) return;
            if (!window.VstepSpeakingGrader || typeof window.VstepSpeakingGrader.mountCustomTestPanel !== 'function') {
                return;
            }

            const cfg = this.config;
            const self = this;

            this.graderHandle = window.VstepSpeakingGrader.mountCustomTestPanel(hostEl, {
                testId: cfg.testId,
                testTitle: cfg.topicTitle,
                singlePartMode: true,
                singlePartLabel: cfg.audioLabel,
                eyebrow: 'TRỢ LÝ MISS NGUYỆT · CHẤM TOEIC SPEAKING',
                panelTitle: 'Nộp bài ghi âm để Trợ lý Miss Nguyệt & Giáo viên chấm điểm',
                getStudentIdentity: () => self.getStudentIdentity(),
                getRecordings: async () => {
                    const d = self.drafts[cfg.itemKey];
                    return { 1: d ? d.blob : null, 2: null, 3: null };
                },
                getDurations: async () => {
                    const d = self.drafts[cfg.itemKey];
                    return { 1: d ? d.durationSec : 0, 2: 0, 3: 0 };
                },
                getPrompts: () => ({
                    part1: cfg.promptText || cfg.topicTitle,
                    part2: '',
                    part3: ''
                }),
                onSubmitted: (cloudItem) => {
                    const d = self.drafts[cfg.itemKey];
                    const id = self.getStudentIdentity();
                    const rec = {
                        itemKey: cfg.itemKey,
                        testId: cfg.testId,
                        topicTitle: cfg.topicTitle,
                        studentName: id.name || 'Học viên',
                        classCode: id.classCode || '',
                        durationLabel: d ? self.formatTime(d.durationSec) : '00:45',
                        sizeKb: d ? d.sizeKb : 0,
                        submittedAt: Date.now(),
                        timeLabel: self.formatTimestamp(Date.now()),
                        releaseAt: cloudItem && cloudItem.release_at ? cloudItem.release_at : ''
                    };
                    self.saveSubmittedRecord(cfg.itemKey, rec);
                    self.playBeep(1046.5, 0.25);

                    // Cập nhật chip Đã nộp trên thanh studio
                    const pendingChip = document.querySelector('.ss-pending-chip');
                    if (pendingChip) {
                        pendingChip.className = 'ss-submitted-chip';
                        pendingChip.textContent = `✅ Đã nộp (${rec.timeLabel})`;
                    }

                    // Làm mới chuông thông báo 🔔 Bài sửa Speaking
                    if (window.ToeicGraderBell && typeof window.ToeicGraderBell.refresh === 'function') {
                        window.ToeicGraderBell.refresh();
                    }

                    if (typeof cfg.onSubmitted === 'function') {
                        cfg.onSubmitted(rec);
                    }
                }
            });
        },

        getProgressPercent() {
            if (!this.config) return 100;
            if (this.phase === 'prep') {
                return Math.max(0, (this.prepLeft / this.config.prepSeconds) * 100);
            }
            if (this.phase === 'recording' && this.isAutoExamMode) {
                return Math.max(0, (this.speakLeft / this.config.speakSeconds) * 100);
            }
            return 100;
        },

        getProgressColor() {
            if (this.phase === 'prep') return '#f59e0b';
            if (this.phase === 'recording') return '#ef4444';
            return '#cbd5e1';
        },

        showError(msg) {
            const el = document.getElementById('ssErrorMsg');
            if (!el) return;
            if (!msg) {
                el.style.display = 'none';
                el.textContent = '';
            } else {
                el.style.display = 'block';
                el.textContent = msg;
            }
        },

        async requestMicStream() {
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                throw new Error('Trình duyệt hiện tại không hỗ trợ ghi âm micro (hãy dùng Chrome, Safari hoặc Edge bản mới).');
            }
            return navigator.mediaDevices.getUserMedia({ audio: true });
        },

        startPrepOnly() {
            this.stopAll();
            this.isAutoExamMode = false;
            this.phase = 'prep';
            this.prepLeft = this.config.prepSeconds;
            this.playBeep(660, 0.16);
            this.render();

            const statusEl = document.getElementById('ssStatusText');
            if (statusEl) statusEl.textContent = `⏳ Đang đếm ngược ${this.config.prepSeconds}s CHUẨN BỊ (Lướt mắt, xác định từ khó & chỗ ngắt hơi)`;

            this.timerInterval = setInterval(() => {
                this.prepLeft--;
                if (this.prepLeft <= 0) {
                    this.stopAll();
                    this.playBeep(987.77, 0.28);
                    this.render();
                    const sEl = document.getElementById('ssStatusText');
                    if (sEl) sEl.textContent = '🔔 Hết giờ chuẩn bị! Bấm "🔴 Bắt Đầu Ghi Âm Tự Do" để đọc bài ngay!';
                    return;
                }
                this.updateLiveClock(this.prepLeft, this.config.prepSeconds, '#f59e0b');
            }, 1000);
        },

        async startAutoExamMode() {
            this.stopAll();
            this.showError('');
            try {
                const testStream = await this.requestMicStream();
                testStream.getTracks().forEach((t) => t.stop());
            } catch (err) {
                this.showError('⚠️ ' + (err.message || 'Vui lòng cấp quyền Micro trên trình duyệt để thi ghi âm.'));
                return;
            }

            this.isAutoExamMode = true;
            this.phase = 'prep';
            this.prepLeft = this.config.prepSeconds;
            this.playBeep(660, 0.16);
            this.render();

            this.timerInterval = setInterval(() => {
                this.prepLeft--;
                if (this.prepLeft <= 0) {
                    clearInterval(this.timerInterval);
                    this.timerInterval = null;
                    this.beginMicRecording(true);
                    return;
                }
                this.updateLiveClock(this.prepLeft, this.config.prepSeconds, '#f59e0b');
            }, 1000);
        },

        skipPrepAndRecordNow() {
            const wasAuto = this.isAutoExamMode;
            if (this.timerInterval) {
                clearInterval(this.timerInterval);
                this.timerInterval = null;
            }
            this.beginMicRecording(wasAuto);
        },

        startFreeRecording() {
            this.stopAll();
            this.beginMicRecording(false);
        },

        async beginMicRecording(autoCountdown) {
            this.showError('');
            if (window.Part1Manager && typeof window.Part1Manager.stopAudioOnly === 'function') {
                window.Part1Manager.stopAudioOnly();
            }
            try {
                document.querySelectorAll('audio').forEach((a) => { if (!a.paused) a.pause(); });
            } catch (_) {}

            try {
                const stream = await this.requestMicStream();
                this.mediaStream = stream;
                this.chunks = [];

                const mime = this.pickSupportedMime();
                const options = mime ? { mimeType: mime } : undefined;
                this.mediaRecorder = new MediaRecorder(stream, options);
                const actualMime = this.mediaRecorder.mimeType || mime || 'audio/webm';
                const currentKey = this.config.itemKey;
                const startedAt = Date.now();

                this.mediaRecorder.ondataavailable = (ev) => {
                    if (ev.data && ev.data.size > 0) this.chunks.push(ev.data);
                };

                this.mediaRecorder.onstop = () => {
                    const blob = new Blob(this.chunks, { type: actualMime });
                    const durationSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
                    if (this.drafts[currentKey] && this.drafts[currentKey].url) {
                        try { URL.revokeObjectURL(this.drafts[currentKey].url); } catch (_) {}
                    }
                    const url = URL.createObjectURL(blob);
                    this.drafts[currentKey] = {
                        blob: blob,
                        url: url,
                        mime: actualMime,
                        durationSec: durationSec,
                        sizeKb: Math.max(1, Math.round(blob.size / 1024)),
                        createdAt: Date.now()
                    };
                    this.phase = 'review';
                    this.isRecording = false;
                    this.isAutoExamMode = false;
                    this.render();
                };

                this.isAutoExamMode = !!autoCountdown;
                this.isRecording = true;
                this.phase = 'recording';
                this.elapsedSec = 0;
                this.speakLeft = this.config.speakSeconds;

                this.playBeep(880, 0.22);
                this.mediaRecorder.start(250);
                this.render();
                this.startWaveform(stream);

                this.timerInterval = setInterval(() => {
                    this.elapsedSec++;
                    if (this.isAutoExamMode) {
                        this.speakLeft--;
                        if (this.speakLeft <= 0) {
                            this.playBeep(1046.5, 0.3);
                            this.finishRecording();
                            return;
                        }
                        this.updateLiveClock(this.speakLeft, this.config.speakSeconds, '#ef4444');
                    } else {
                        if (this.elapsedSec >= 180) {
                            this.finishRecording();
                            return;
                        }
                        const clk = document.getElementById('ssClockDisplay');
                        if (clk) clk.textContent = this.formatTime(this.elapsedSec);
                    }
                }, 1000);
            } catch (err) {
                this.stopAll();
                this.render();
                this.showError('⚠️ ' + (err.message || 'Không thể mở Micro. Vui lòng cho phép quyền Micro trên trình duyệt.'));
            }
        },

        finishRecording() {
            if (this.timerInterval) {
                clearInterval(this.timerInterval);
                this.timerInterval = null;
            }
            this.stopWaveform();
            if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
                try { this.mediaRecorder.stop(); } catch (_) {}
            }
            if (this.mediaStream) {
                try { this.mediaStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
                this.mediaStream = null;
            }
        },

        cancelSession() {
            this.stopAll();
            this.render();
        },

        clearDraft() {
            if (!this.config) return;
            const key = this.config.itemKey;
            if (this.drafts[key] && this.drafts[key].url) {
                try { URL.revokeObjectURL(this.drafts[key].url); } catch (_) {}
            }
            delete this.drafts[key];
            this.phase = 'idle';
            this.render();
        },

        downloadDraft() {
            if (!this.config) return;
            const draft = this.drafts[this.config.itemKey];
            if (!draft || !draft.url) return;
            const ext = /mp4/i.test(draft.mime) ? 'm4a' : 'webm';
            const safeName = String(this.config.itemKey || 'speaking').replace(/[^a-zA-Z0-9_-]/g, '_');
            const a = document.createElement('a');
            a.href = draft.url;
            a.download = `TOEIC_Speaking_${safeName}.${ext}`;
            document.body.appendChild(a);
            a.click();
            a.remove();
        },

        updateLiveClock(left, total, color) {
            const clk = document.getElementById('ssClockDisplay');
            const bar = document.getElementById('ssProgressBar');
            if (clk) clk.textContent = this.formatTime(left);
            if (bar) {
                bar.style.width = `${Math.max(0, (left / total) * 100)}%`;
                bar.style.background = color;
            }
        },

        startWaveform(stream) {
            this.stopWaveform();
            const canvas = document.getElementById('ssWaveCanvas');
            if (!canvas) return;
            try {
                const AC = window.AudioContext || window.webkitAudioContext;
                this.audioCtx = new AC();
                const source = this.audioCtx.createMediaStreamSource(stream);
                this.analyser = this.audioCtx.createAnalyser();
                this.analyser.fftSize = 64;
                source.connect(this.analyser);

                const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
                const ctx = canvas.getContext('2d');

                const draw = () => {
                    this.waveRafId = requestAnimationFrame(draw);
                    this.analyser.getByteFrequencyData(dataArray);
                    ctx.clearRect(0, 0, canvas.width, canvas.height);

                    const bars = 28;
                    const gap = 5;
                    const barW = Math.floor((canvas.width - gap * (bars - 1)) / bars);
                    for (let i = 0; i < bars; i++) {
                        const val = dataArray[i % dataArray.length] || 0;
                        const h = Math.max(5, Math.round((val / 255) * (canvas.height - 6)));
                        const x = i * (barW + gap);
                        const y = Math.round((canvas.height - h) / 2);
                        const grad = ctx.createLinearGradient(0, y, 0, y + h);
                        grad.addColorStop(0, '#ec4899');
                        grad.addColorStop(1, '#4361ee');
                        ctx.fillStyle = grad;
                        ctx.beginPath();
                        if (ctx.roundRect) {
                            ctx.roundRect(x, y, barW, h, 4);
                        } else {
                            ctx.rect(x, y, barW, h);
                        }
                        ctx.fill();
                    }
                };
                draw();
            } catch (_) {}
        },

        stopWaveform() {
            if (this.waveRafId) {
                cancelAnimationFrame(this.waveRafId);
                this.waveRafId = null;
            }
            if (this.audioCtx) {
                try { this.audioCtx.close(); } catch (_) {}
                this.audioCtx = null;
            }
            this.analyser = null;
        }
    };

    window.SpeakingStudio = SpeakingStudio;
})();
