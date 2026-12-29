/* ============================================================================
 * TOEIC SPEAKING — PART 01: READ A TEXT ALOUD (Q1–Q2)
 * 6 Bài Practice chuẩn Collins TOEIC + Karaoke Audio + Hover Speak + ETS Timer
 * + Built-in Voice Recorder
 * ============================================================================ */

(function () {
    'use strict';

    // Lightweight Audio & Web Speech Engine for Part 1
    const Part1Audio = {
        audioEl: null,
        activeBtn: null,
        sfxCtx: null,

        stop() {
            if (this.audioEl) {
                try {
                    this.audioEl.pause();
                    this.audioEl.currentTime = 0;
                    this.audioEl.ontimeupdate = null;
                    this.audioEl.onended = null;
                    this.audioEl.onerror = null;
                } catch (_) {}
            }
            try {
                if (window.speechSynthesis) {
                    window.speechSynthesis.cancel();
                }
            } catch (_) {}
            document.querySelectorAll('.p1-audio-btn.playing, .btn-tone-audio.playing').forEach((b) => {
                b.classList.remove('playing');
            });
            this.activeBtn = null;
        },

        pickVoice() {
            if (!window.speechSynthesis) return null;
            const voices = window.speechSynthesis.getVoices() || [];
            if (!voices.length) return null;
            const preferred = [
                'Google US English',
                'Samantha',
                'Ava',
                'Allison',
                'Microsoft Aria',
                'Microsoft Jenny',
                'Alex',
                'Karen'
            ];
            for (const name of preferred) {
                const found = voices.find((v) => v.name && v.name.includes(name));
                if (found) return found;
            }
            return voices.find((v) => /^en[-_]US/i.test(v.lang)) ||
                voices.find((v) => /^en/i.test(v.lang)) ||
                voices[0];
        },

        speakTTS(text, rate = 0.9) {
            if (!text || !window.speechSynthesis) return;
            try {
                window.speechSynthesis.cancel();
                const utter = new SpeechSynthesisUtterance(text);
                const v = this.pickVoice();
                if (v) utter.voice = v;
                utter.lang = (v && v.lang) || 'en-US';
                utter.rate = rate;
                utter.pitch = 1.0;
                window.speechSynthesis.speak(utter);
            } catch (e) {
                console.warn('TTS unavailable:', e);
            }
        },

        playUrl(url, fallbackText, rate = 1.0, btnEl = null, onEndedCb = null) {
            this.stop();
            if (!url) {
                this.speakTTS(fallbackText, rate);
                return;
            }
            if (!this.audioEl) {
                this.audioEl = new Audio();
            }
            const audio = this.audioEl;
            audio.src = url;
            audio.playbackRate = rate || 1.0;

            if (btnEl && btnEl.classList) {
                btnEl.classList.add('playing');
                this.activeBtn = btnEl;
            }

            const cleanup = () => {
                if (btnEl && btnEl.classList) btnEl.classList.remove('playing');
                if (this.activeBtn === btnEl) this.activeBtn = null;
                if (typeof onEndedCb === 'function') onEndedCb();
            };

            audio.onended = cleanup;
            audio.onerror = () => {
                cleanup();
                if (fallbackText) this.speakTTS(fallbackText, 0.9);
            };

            const p = audio.play();
            if (p && typeof p.catch === 'function') {
                p.catch(() => {
                    cleanup();
                    if (fallbackText) this.speakTTS(fallbackText, 0.9);
                });
            }
        },

        playBeep(freq = 880, dur = 0.22) {
            try {
                if (!this.sfxCtx) {
                    this.sfxCtx = new (window.AudioContext || window.webkitAudioContext)();
                }
                if (this.sfxCtx.state === 'suspended') {
                    this.sfxCtx.resume();
                }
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
        }
    };

    const Part1Manager = {
        selectedPracticeId: 'practice_1',
        practiceMode: 'marked', // 'marked' | 'clean'
        hoverSpeakEnabled: true,
        showTranslation: true,
        hoverTimer: null,
        currentHoveredEl: null,
        currentKaraokeIdx: -1,
        currentPlayingId: null,
        currentPlayingRate: 1.0,

        // ETS 45s Timer state
        timerInterval: null,
        timerType: null, // 'prep' | 'speak' | null
        timerLeft: 45,
        timerTotal: 45,

        // Built-in Microphone Recorder state
        mediaRecorder: null,
        mediaStream: null,
        recordedChunks: [],
        isRecording: false,
        recordingsByPractice: {},

        getData() {
            return window.PART1_DATA && window.PART1_DATA.toeicPractice;
        },

        getCurrentPractice() {
            const data = this.getData();
            if (!data || !data.practices || !data.practices.length) return null;
            return data.practices.find((p) => p.id === this.selectedPracticeId) || data.practices[0];
        },

        stopAudioOnly() {
            Part1Audio.stop();
            this.clearKaraokeHighlight();
            this.cancelWordPronounce();
            this.currentPlayingId = null;
        },

        stopAll() {
            this.stopAudioOnly();
            this.stopExamTimer();
            this.stopRecording();
            if (window.SpeakingStudio) window.SpeakingStudio.stopAll();
        },

        render() {
            const container = document.getElementById('part1-root');
            if (!container) return;

            const rootData = window.PART1_DATA;
            const data = this.getData();
            if (!data || !data.practices) {
                container.innerHTML = `<div class="cat-frame-card"><p>Đang tải dữ liệu 6 bài Practice Part 01...</p></div>`;
                return;
            }

            const practices = data.practices;
            const current = this.getCurrentPractice();
            const exam = data.examInfo;
            const pronUrl = (rootData && rootData.pronunciationLink) || 'https://englishwithmsnguyet-dev.github.io/pronunciation/';
            const pronCaption = (rootData && rootData.pronunciationCaption) || 'ÔN LẠI NGỮ ÂM TẠI ĐÂY';
            const submittedCount = window.SpeakingStudio
                ? window.SpeakingStudio.getSubmittedCount(practices.map((p) => 'part1_' + p.id))
                : 0;

            container.innerHTML = `
                <div class="p1-wrapper">

                    <!-- BANNER DẪN LINK ÔN LẠI NGỮ ÂM -->
                    <div class="p1-pron-banner">
                        <div class="p1-pron-left">
                            <span class="p1-pron-icon">🗣️</span>
                            <div>
                                <div class="p1-pron-tag">NỀN TẢNG PHÁT ÂM &amp; NGỮ ĐIỆU • ENGLISH WITH MISS NGUYET</div>
                                <div class="p1-pron-title">Cần củng cố 44 âm IPA, âm cuối (-s/-ed) hoặc lý thuyết Ngữ điệu trước khi đọc?</div>
                            </div>
                        </div>
                        <a href="${pronUrl}" target="_blank" rel="noopener noreferrer" class="p1-pron-cta">
                            <i class="fa-solid fa-volume-high"></i>
                            <span>${pronCaption}</span>
                            <i class="fa-solid fa-arrow-up-right-from-square"></i>
                        </a>
                    </div>

                    <!-- HEADER PART 01 + 4 TIÊU CHÍ CHẤM ĐIỂM ETS -->
                    <div class="cat-frame-card p1-hero-card">
                        <div class="p1-hero-top">
                            <div>
                                <span class="p1-hero-pill">🎙️ ${exam.part} • Collins TOEIC Official (6 Bài Thực Chiến)</span>
                                <h2 class="p1-hero-heading">${data.title}</h2>
                                <p class="p1-hero-sub">${data.subtitle}</p>
                            </div>
                        </div>
                        <div class="p1-criteria-grid">
                            ${exam.scoringCriteria.map((sc) => `
                                <div class="p1-criteria-item">
                                    <div class="p1-criteria-label"><span>${sc.icon}</span> ${sc.label}</div>
                                    <div class="p1-criteria-desc">${sc.desc}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- THANH CHỌN 6 BÀI PRACTICE -->
                    <div class="p1-selector-block">
                        <div class="p1-selector-row">
                            <div class="p1-selector-heading">
                                🐾 Chọn Đề Luyện Tập Part 01 (${practices.length} Đề Khảo Thí Collins):
                            </div>
                            <span class="p1-submit-progress-pill" id="p1SubmittedProgressPill">
                                📤 Tiến độ nộp bài: <strong>${submittedCount}/${practices.length} bài</strong>
                            </span>
                        </div>
                        <div class="p1-nav-pills">
                            ${practices.map((p) => {
                                const parts = p.title.split(':');
                                const shortTitle = parts[0] || `PRACTICE 0${p.num}`;
                                const subTitle = (parts[1] || '').trim();
                                const isSub = window.SpeakingStudio && window.SpeakingStudio.isSubmitted('part1_' + p.id);
                                return `
                                    <button type="button" class="p1-nav-btn ${p.id === current.id ? 'active' : ''}" onclick="Part1Manager.selectPractice('${p.id}')">
                                        <div class="p1-nav-btn-top">
                                            <span class="p1-nav-btn-title">${shortTitle}</span>
                                            ${isSub ? '<span class="p1-nav-done-pill">✅ Đã nộp</span>' : ''}
                                        </div>
                                        <span class="p1-nav-btn-sub">${subTitle}</span>
                                        <span class="p1-nav-btn-badge">${p.badge}</span>
                                    </button>
                                `;
                            }).join('')}
                        </div>
                    </div>

                    <!-- BĂNG GỐC GIỌNG BẢN XỨ COLLINS -->
                    <div class="p1-collins-bar">
                        <div class="p1-collins-info">
                            <span class="p1-collins-mic">🎙️</span>
                            <div>
                                <div class="p1-collins-title">Băng Gốc Giọng Bản Xứ: ${current.trackInfo}</div>
                                <div class="p1-collins-sub">Bản thu âm chuẩn khảo thí từ NXB Collins Education (Speaking Questions 1–2). Khớp 100% với file trên Google Drive của cô Nguyệt.</div>
                            </div>
                        </div>
                        <div class="p1-collins-actions">
                            <a href="https://drive.google.com/drive/folders/1sAxlOJmUrJdbr0dnvxCMQae2K2Rc0ugV?usp=sharing" target="_blank" rel="noopener noreferrer" class="p1-drive-btn" title="Mở thư mục Google Drive tải file MP3">
                                <span>📁</span> Tải File Google Drive
                            </a>
                            <button type="button" class="p1-audio-btn p1-btn-slow" onclick="Part1Manager.playFullAudio('${current.id}', 0.80, this)" title="Nghe chậm tốc độ 0.8x từ băng gốc để luyện nhại (Shadowing)">
                                <span>🐢</span> Nghe Chậm (0.8x)
                            </button>
                            <button type="button" class="p1-audio-btn p1-btn-normal" onclick="Part1Manager.playFullAudio('${current.id}', 1.0, this)" title="Nghe toàn bộ bài đọc mẫu từ băng gốc Collins chuẩn tốc độ thi">
                                <span>▶️</span> Nghe Chuẩn (1.0x)
                            </button>
                        </div>
                    </div>

                    <!-- KHUNG ĐỀ ĐỌC ETS + ANALYZED + ĐỒNG HỒ 45S + GHI ÂM -->
                    <div class="cat-frame-card p1-exam-card">
                        <div class="p1-exam-header">
                            <div class="p1-exam-title">${current.title}</div>
                            <div class="p1-mode-controls">
                                <button type="button" id="p1ToggleHoverBtn" class="p1-mode-btn ${this.hoverSpeakEnabled ? 'hover-on' : ''}" onclick="Part1Manager.toggleHoverSpeak()" title="Bật/Tắt tính năng rê chuột vào từ bất kỳ để nghe phát âm">
                                    <span>${this.hoverSpeakEnabled ? '🔊' : '🔇'}</span> Rê Chuột Đọc Từ: <strong>${this.hoverSpeakEnabled ? 'BẬT' : 'TẮT'}</strong>
                                </button>
                                <button type="button" class="p1-mode-btn ${this.practiceMode === 'clean' ? 'active-mode' : ''}" onclick="Part1Manager.setPracticeMode('clean')">
                                    📄 Đề Thi Chuẩn (ETS Mode)
                                </button>
                                <button type="button" class="p1-mode-btn ${this.practiceMode === 'marked' ? 'active-mode' : ''}" onclick="Part1Manager.setPracticeMode('marked')">
                                    🎯 Ký Hiệu Ngữ Điệu (Analyzed)
                                </button>
                            </div>
                        </div>

                        <div class="p1-directions-strip">
                            <strong>Directions:</strong> ${exam.directions}
                        </div>

                        <!-- PHÒNG GHI ÂM & NỘP BÀI CHO GIÁO VIÊN CHẤM (SpeakingStudio) -->
                        <div id="p1SpeakingStudioMount"></div>

                        <!-- Đoạn Văn Bài Đọc (Karaoke + Hover Speak) -->
                        <div class="p1-passage-box ${this.practiceMode === 'clean' ? 'clean-mode' : 'marked-mode'}">
                            ${this.renderPassageHtml(current)}
                        </div>

                        <!-- Chú Thích Ký Hiệu Ngữ Điệu -->
                        <div class="p1-legend-bar">
                            ${this.practiceMode === 'marked' ? `
                                <div class="p1-legend-items">
                                    <span><strong>Ký hiệu:</strong></span>
                                    <span><span class="tone-pill-rise">↗</span> Lên giọng (Rise)</span>
                                    <span><span class="tone-pill-fall">↘</span> Xuống giọng (Fall)</span>
                                    <span><span class="pause-pill-light">/</span> Ngắt nhẹ (0.3s)</span>
                                    <span><span class="pause-pill-heavy">//</span> Ngắt trọn vẹn (0.7s)</span>
                                    <span><span class="link-pill">‿</span> Nối âm (Linking)</span>
                                </div>
                            ` : `<div></div>`}
                            <span class="p1-legend-tip">💡 Rê chuột vào từ để nghe phát âm • Bấm vào câu để nghe giọng bản xứ</span>
                        </div>
                    </div>

                    <!-- BẢN DỊCH CHUẨN TIẾNG VIỆT -->
                    ${current.vietnameseTranslation ? `
                        <div class="p1-translation-card">
                            <div class="p1-translation-head">
                                <div class="p1-translation-title"><span>🇻🇳</span> Bản Dịch Chuẩn Tham Khảo</div>
                                <button type="button" id="p1ToggleTransBtn" class="p1-trans-btn" onclick="Part1Manager.toggleTranslation()">
                                    ${this.showTranslation ? '🙈 Ẩn bản dịch' : '👁️ Hiện bản dịch'}
                                </button>
                            </div>
                            <div id="p1TranslationBody" class="p1-translation-body" style="display:${this.showTranslation ? 'block' : 'none'};">
                                ${current.vietnameseTranslation}
                            </div>
                        </div>
                    ` : ''}

                    <!-- PHÂN TÍCH CHI TIẾT TỪNG CÂU (CHUNKING & INTONATION) -->
                    <div class="cat-frame-card p1-section-card">
                        <div class="p1-section-head">
                            <h3 class="p1-section-title">🔬 Phân Tích Kỹ Thuật Chunking &amp; Ngữ Điệu Từng Câu</h3>
                            <span class="p1-section-pill pill-mint">Bấm 🔊 để luyện đọc từng câu bản xứ</span>
                        </div>
                        <div class="p1-chunks-list">
                            ${current.chunkedSentences.map((sent, sIdx) => `
                                <div class="practice-chunk-row" id="p1-chunk-row-${sIdx}">
                                    <div class="p1-chunk-num">${sIdx + 1}</div>
                                    <div class="p1-chunk-content">
                                        <div class="p1-chunk-text">${this.addLinkingMarks(sent.text)}</div>
                                        <div class="p1-chunk-note">👉 <strong>Phân tích:</strong> ${sent.note}</div>
                                    </div>
                                    <button type="button" class="btn-tone-audio" onclick="Part1Manager.playSentence('${current.id}', ${sIdx}, this)" title="Nghe giọng bản xứ câu này">
                                        🔊
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <!-- BẢNG TỪ VỰNG & TRỌNG ÂM TRỌNG TÂM -->
                    <div class="cat-frame-card p1-section-card">
                        <div class="p1-section-head">
                            <div>
                                <h3 class="p1-section-title">📚 Bảng Từ Vựng &amp; Trọng Âm Trọng Tâm</h3>
                                <p class="p1-section-sub">Tập trung xử lý trọng âm âm tiết chính xác và các phụ âm đuôi (/t/, /d/, /s/, /z/, /θ/) để không mất điểm phát âm.</p>
                            </div>
                            <span class="p1-section-pill pill-purple">${current.vocabulary.length} từ vựng then chốt</span>
                        </div>

                        <div class="score-table-wrap">
                            <table class="iig-format-table p1-vocab-table">
                                <thead>
                                    <tr>
                                        <th style="width:24%;">Từ vựng (Word)</th>
                                        <th style="width:25%;">Phiên âm (IPA)</th>
                                        <th style="width:11%;">Từ loại</th>
                                        <th style="width:31%;">Nghĩa tiếng Việt</th>
                                        <th style="width:9%; text-align:center;">Nghe</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${current.vocabulary.map((it) => {
                                        const safeWord = String(it.word || '').replace(/'/g, "\\'");
                                        return `
                                            <tr>
                                                <td class="p1-vocab-word">${it.word}</td>
                                                <td class="p1-vocab-ipa">${it.ipa}</td>
                                                <td><span class="p1-pos-badge">${it.pos}</span></td>
                                                <td>${it.meaning}</td>
                                                <td style="text-align:center;">
                                                    <button type="button" class="btn-tone-audio btn-vocab-sm" onclick="Part1Manager.playWord('${safeWord}', this)" title="Nghe phát âm từ ${it.word}">
                                                        🔊
                                                    </button>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            `;

            if (window.SpeakingStudio) {
                const practiceNum = Number(current.num) || 1;
                window.SpeakingStudio.mount('p1SpeakingStudioMount', {
                    itemKey: 'part1_' + current.id,
                    testId: 200 + practiceNum,
                    topicTitle: `TOEIC Speaking · Part 01 · ${current.title}`,
                    audioLabel: `Part 01 · ${current.title.split(':')[0] || current.id}`,
                    promptText: `[TOEIC SPEAKING PART 1 — READ A TEXT ALOUD]\nBài: ${current.title}\nĐoạn văn mẫu chuẩn thí sinh cần đọc to:\n${current.rawText}\n\nTiêu chí chấm điểm ETS Part 1: Phát âm (Pronunciation), Phụ âm cuối, Trọng âm từ & câu (Word & Sentence Stress), Ngữ điệu (Intonation) và Ngắt nghỉ cụm nghĩa (Pausing & Chunking).`,
                    prepSeconds: exam.prepTime || 45,
                    speakSeconds: exam.speakTime || 45,
                    onSubmitted: () => {
                        this.refreshSubmittedBadges();
                    }
                });
            }
        },

        refreshSubmittedBadges() {
            const data = this.getData();
            if (!data || !data.practices || !window.SpeakingStudio) return;
            const practices = data.practices;
            const count = window.SpeakingStudio.getSubmittedCount(practices.map((p) => 'part1_' + p.id));
            const pill = document.getElementById('p1SubmittedProgressPill');
            if (pill) {
                pill.innerHTML = `📤 Tiến độ nộp bài: <strong>${count}/${practices.length} bài</strong>`;
            }
            document.querySelectorAll('.p1-nav-btn').forEach((btn, idx) => {
                const p = practices[idx];
                if (!p) return;
                const isSub = window.SpeakingStudio.isSubmitted('part1_' + p.id);
                const top = btn.querySelector('.p1-nav-btn-top');
                if (top && isSub && !top.querySelector('.p1-nav-done-pill')) {
                    const span = document.createElement('span');
                    span.className = 'p1-nav-done-pill';
                    span.textContent = '✅ Đã nộp';
                    top.appendChild(span);
                }
            });
        },

        wrapWordsForHover(html) {
            if (!html) return '';
            const parts = html.split(/(<[^>]+>)/g);
            return parts.map((part) => {
                if (part.startsWith('<') && part.endsWith('>')) return part;
                return part.replace(/([a-zA-Z0-9’'-]+)/g, (match) => {
                    const cleanWord = match.replace(/[’']/g, "'");
                    const safeData = cleanWord.replace(/"/g, '&quot;');
                    return `<span class="hover-word" data-word="${safeData}" onmouseenter="Part1Manager.queueWordPronounce(this)" onmouseleave="Part1Manager.cancelWordPronounce()" onclick="Part1Manager.playHoverWord(this, event)">${match}</span>`;
                });
            }).join('');
        },

        addLinkingMarks(html) {
            if (!html) return '';
            const endsWithConsonant = (raw) => {
                const w = raw.toLowerCase().replace(/[’']/g, "'").replace(/^'+|'+$/g, '');
                if (!w || /^(the|we|he|she|be|me|to|do|go|no|so|who|you|i|a)$/.test(w)) return false;
                if (w.endsWith("'s") || w.endsWith("s'")) return true;
                if (/[aeiouy]e$/.test(w)) return false; // ee, ie, oe, ue, ae, ye
                if (/[bcdfgjklmnpqrstvwxz]e$/.test(w)) {
                    // Silent -e after consonant keeps consonant ending (have, please, are, there, side, come...)
                    return !/(que|gue)$/.test(w) && w.length >= 3;
                }
                return /[bcdfgjklmnpqrstxz]$/.test(w);
            };
            const startsWithVowel = (raw) => {
                const w = raw.toLowerCase().replace(/[’']/g, "'").replace(/^'+|'+$/g, '');
                if (!w) return false;
                if (/^(hour|hours|honest|honor|honored|honors)/.test(w)) return true;
                if (/^(uni|use|used|user|usual|usually|euro|europe|one|once)/.test(w)) return false;
                return /^[aeiou]/.test(w);
            };
            return html.split(/(<[^>]+>)/g).map((part) => {
                if (part.startsWith('<') && part.endsWith('>')) return part;
                return part.replace(/([a-zA-Z’']+)([ \t]+)(?=([a-zA-Z’']+))/g, (m, w1, sp, w2) => {
                    return endsWithConsonant(w1) && startsWithVowel(w2)
                        ? `${w1}<span class="link-pill" title="Nối âm">‿</span>`
                        : m;
                });
            }).join('');
        },

        renderPassageHtml(p) {
            if (!p || !p.chunkedSentences) return p ? p.rawText : '';
            const isClean = this.practiceMode === 'clean';
            return p.chunkedSentences.map((s, sIdx) => {
                const rawContent = isClean ? s.speechText : this.addLinkingMarks(s.markedHtml || s.text);
                const wrapped = this.wrapWordsForHover(rawContent);
                return `<span class="passage-sentence" id="p1-sent-${sIdx}" data-sent-idx="${sIdx}" onclick="Part1Manager.playSentence('${p.id}', ${sIdx})">${wrapped}</span>`;
            }).join(' ');
        },

        selectPractice(practiceId) {
            this.stopAll();
            this.selectedPracticeId = practiceId;
            this.render();
        },

        setPracticeMode(mode) {
            this.practiceMode = mode;
            const prevKaraoke = this.currentKaraokeIdx;
            this.cancelWordPronounce();
            this.render();
            if (prevKaraoke >= 0) {
                setTimeout(() => this.setKaraokeHighlight(prevKaraoke), 30);
            }
        },

        toggleHoverSpeak() {
            this.hoverSpeakEnabled = !this.hoverSpeakEnabled;
            this.cancelWordPronounce();
            this.render();
        },

        toggleTranslation() {
            this.showTranslation = !this.showTranslation;
            const body = document.getElementById('p1TranslationBody');
            const btn = document.getElementById('p1ToggleTransBtn');
            if (body) body.style.display = this.showTranslation ? 'block' : 'none';
            if (btn) btn.innerHTML = this.showTranslation ? '🙈 Ẩn bản dịch' : '👁️ Hiện bản dịch';
        },

        queueWordPronounce(targetEl) {
            this.cancelWordPronounce();
            if (!this.hoverSpeakEnabled) return;
            if (!targetEl || !targetEl.dataset || !targetEl.dataset.word) return;
            if (Part1Audio.audioEl && !Part1Audio.audioEl.paused && this.currentPlayingId) return;

            this.currentHoveredEl = targetEl;
            targetEl.classList.add('hover-active-word');
            this.hoverTimer = setTimeout(() => {
                this.playHoverWord(targetEl);
            }, 240);
        },

        cancelWordPronounce() {
            if (this.hoverTimer) {
                clearTimeout(this.hoverTimer);
                this.hoverTimer = null;
            }
            if (this.currentHoveredEl) {
                this.currentHoveredEl.classList.remove('hover-active-word');
                this.currentHoveredEl = null;
            }
        },

        playHoverWord(targetEl, ev) {
            if (ev && typeof ev.stopPropagation === 'function') ev.stopPropagation();
            if (!targetEl) return;
            const word = typeof targetEl === 'string' ? targetEl : (targetEl.dataset ? targetEl.dataset.word : '');
            if (!word) return;

            if (targetEl.classList) {
                targetEl.classList.add('hover-playing-word');
                setTimeout(() => targetEl.classList.remove('hover-playing-word'), 600);
            }
            Part1Audio.speakTTS(word, 0.88);
        },

        playWord(word, btnEl) {
            if (!word) return;
            if (btnEl && btnEl.classList) {
                btnEl.classList.add('playing');
                setTimeout(() => btnEl.classList.remove('playing'), 650);
            }
            Part1Audio.speakTTS(word, 0.86);
        },

        setKaraokeHighlight(activeIdx) {
            if (this.currentKaraokeIdx === activeIdx) return;
            this.currentKaraokeIdx = activeIdx;
            document.querySelectorAll('.passage-sentence.active-karaoke').forEach((el) => el.classList.remove('active-karaoke'));
            document.querySelectorAll('.practice-chunk-row.active-karaoke').forEach((el) => el.classList.remove('active-karaoke'));
            if (activeIdx >= 0) {
                const sEl = document.getElementById(`p1-sent-${activeIdx}`);
                if (sEl) sEl.classList.add('active-karaoke');
                const rEl = document.getElementById(`p1-chunk-row-${activeIdx}`);
                if (rEl) rEl.classList.add('active-karaoke');
            }
        },

        clearKaraokeHighlight() {
            this.currentKaraokeIdx = -1;
            document.querySelectorAll('.passage-sentence.active-karaoke').forEach((el) => el.classList.remove('active-karaoke'));
            document.querySelectorAll('.practice-chunk-row.active-karaoke').forEach((el) => el.classList.remove('active-karaoke'));
        },

        playFullAudio(practiceId, rate, btnEl) {
            const data = this.getData();
            if (!data) return;
            const p = data.practices.find((item) => item.id === practiceId);
            if (!p || !p.audioUrl) return;

            const isSamePlaying = Part1Audio.audioEl &&
                !Part1Audio.audioEl.paused &&
                this.currentPlayingId === practiceId &&
                this.currentPlayingRate === rate;

            if (isSamePlaying) {
                Part1Audio.stop();
                this.currentPlayingId = null;
                this.clearKaraokeHighlight();
                return;
            }

            Part1Audio.stop();
            this.clearKaraokeHighlight();
            this.currentPlayingId = practiceId;
            this.currentPlayingRate = rate || 1.0;

            if (!Part1Audio.audioEl) {
                Part1Audio.audioEl = new Audio();
            }
            const audio = Part1Audio.audioEl;
            audio.src = p.audioUrl;
            audio.playbackRate = rate || 1.0;

            if (btnEl) btnEl.classList.add('playing');

            audio.ontimeupdate = () => {
                const cur = audio.currentTime;
                let activeIdx = -1;
                if (p.chunkedSentences) {
                    for (let i = 0; i < p.chunkedSentences.length; i++) {
                        const s = p.chunkedSentences[i];
                        if (typeof s.startTime === 'number' && typeof s.endTime === 'number') {
                            if (cur >= s.startTime && cur < s.endTime) {
                                activeIdx = i;
                                break;
                            }
                        }
                    }
                }
                this.setKaraokeHighlight(activeIdx);
            };

            const onFinish = () => {
                if (btnEl) btnEl.classList.remove('playing');
                this.clearKaraokeHighlight();
                this.currentPlayingId = null;
                audio.ontimeupdate = null;
            };

            audio.onended = onFinish;
            audio.onerror = () => {
                onFinish();
                Part1Audio.speakTTS(p.rawText, rate || 0.92);
            };

            const prom = audio.play();
            if (prom && typeof prom.catch === 'function') {
                prom.catch(() => {
                    onFinish();
                    Part1Audio.speakTTS(p.rawText, rate || 0.92);
                });
            }
        },

        playSentence(practiceId, sentIdx, btnEl) {
            const data = this.getData();
            if (!data) return;
            const p = data.practices.find((item) => item.id === practiceId);
            if (!p || !p.chunkedSentences || !p.chunkedSentences[sentIdx]) return;
            const sent = p.chunkedSentences[sentIdx];

            this.clearKaraokeHighlight();
            this.currentPlayingId = null;
            this.setKaraokeHighlight(sentIdx);

            Part1Audio.playUrl(
                sent.audioUrl,
                sent.speechText || sent.text.replace(/[↗↘|\/]/g, '').trim(),
                1.0,
                btnEl || null,
                () => this.clearKaraokeHighlight()
            );
        },

        formatTime(seconds) {
            const safe = Math.max(0, seconds);
            const m = Math.floor(safe / 60);
            const s = safe % 60;
            return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
        },

        startExamTimer(type, seconds = 45) {
            this.stopExamTimer();
            this.timerType = type;
            this.timerLeft = seconds;
            this.timerTotal = seconds;
            Part1Audio.playBeep(type === 'prep' ? 660 : 880, 0.16);

            const displayEl = document.getElementById('p1TimerDisplay');
            const statusEl = document.getElementById('p1TimerStatus');
            const progEl = document.getElementById('p1TimerProgressBar');

            if (displayEl) {
                displayEl.textContent = this.formatTime(seconds);
                displayEl.className = `p1-timer-clock ${type === 'prep' ? 'prep-mode' : 'speak-mode'}`;
            }
            if (statusEl) {
                statusEl.textContent = type === 'prep'
                    ? '⏳ Đang trong 45s CHUẨN BỊ (Lướt mắt, xác định từ khó & chỗ ngắt hơi)'
                    : '🎙️ Đang trong 45s ĐỌC TO (Đọc to, rõ âm cuối, giữ ngữ điệu tự nhiên)';
            }
            if (progEl) {
                progEl.style.width = '100%';
                progEl.style.background = type === 'prep' ? '#f59e0b' : '#ef4444';
            }

            this.timerInterval = setInterval(() => {
                this.timerLeft--;
                if (this.timerLeft < 0) {
                    const finishedType = this.timerType;
                    this.stopExamTimer();
                    Part1Audio.playBeep(1046.5, 0.32);
                    const sEl = document.getElementById('p1TimerStatus');
                    if (sEl) {
                        sEl.textContent = finishedType === 'prep'
                            ? '🔔 HẾT 45S CHUẨN BỊ! Bấm "🎙️ 45s Đọc To" hoặc "🔴 Tự Ghi Âm" ngay!'
                            : '🎉 HOÀN THÀNH 45S ĐỌC TO! Bấm "▶️ Nghe Chuẩn (1.0x)" để đối chiếu!';
                    }
                    return;
                }
                const disp = document.getElementById('p1TimerDisplay');
                const prog = document.getElementById('p1TimerProgressBar');
                if (disp) disp.textContent = this.formatTime(this.timerLeft);
                if (prog) prog.style.width = `${(this.timerLeft / this.timerTotal) * 100}%`;
            }, 1000);
        },

        stopExamTimer() {
            if (this.timerInterval) {
                clearInterval(this.timerInterval);
                this.timerInterval = null;
            }
            this.timerType = null;
            this.timerLeft = 45;
            this.timerTotal = 45;
            const displayEl = document.getElementById('p1TimerDisplay');
            const statusEl = document.getElementById('p1TimerStatus');
            const progEl = document.getElementById('p1TimerProgressBar');
            if (displayEl) {
                displayEl.textContent = '00:45';
                displayEl.className = 'p1-timer-clock';
            }
            if (statusEl) statusEl.textContent = 'Đồng hồ bấm giờ mô phỏng phòng thi ETS';
            if (progEl) {
                progEl.style.width = '100%';
                progEl.style.background = '#cbd5e1';
            }
        },

        async toggleRecording() {
            if (this.isRecording) {
                this.stopRecording();
                return;
            }
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                alert('Trình duyệt hiện tại không hỗ trợ ghi âm micro.');
                return;
            }
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                this.mediaStream = stream;
                this.recordedChunks = [];
                this.mediaRecorder = new MediaRecorder(stream);
                const practice = this.getCurrentPractice();
                const practiceId = practice ? practice.id : 'practice_1';

                this.mediaRecorder.ondataavailable = (ev) => {
                    if (ev.data && ev.data.size > 0) this.recordedChunks.push(ev.data);
                };

                this.mediaRecorder.onstop = () => {
                    const blob = new Blob(this.recordedChunks, { type: 'audio/webm' });
                    const url = URL.createObjectURL(blob);
                    this.recordingsByPractice[practiceId] = url;

                    const wrap = document.getElementById('p1RecordingPlaybackWrap');
                    const audioEl = document.getElementById('p1RecordedAudio');
                    if (audioEl) audioEl.src = url;
                    if (wrap) wrap.style.display = 'flex';
                };

                this.mediaRecorder.start();
                this.isRecording = true;
                Part1Audio.playBeep(880, 0.14);

                const btn = document.getElementById('p1RecordBtn');
                if (btn) {
                    btn.className = 'p1-tbtn p1-tbtn-rec-active';
                    btn.innerHTML = '⏹️ Dừng Ghi Âm';
                }
            } catch (err) {
                console.warn('Mic access denied:', err);
                alert('Vui lòng cấp quyền truy cập Micro trên trình duyệt để sử dụng tính năng tự ghi âm.');
            }
        },

        stopRecording() {
            if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
                try { this.mediaRecorder.stop(); } catch (_) {}
            }
            if (this.mediaStream) {
                try { this.mediaStream.getTracks().forEach((t) => t.stop()); } catch (_) {}
                this.mediaStream = null;
            }
            this.isRecording = false;
            const btn = document.getElementById('p1RecordBtn');
            if (btn) {
                btn.className = 'p1-tbtn p1-tbtn-rec';
                btn.innerHTML = '🔴 Tự Ghi Âm';
            }
        }
    };

    window.Part1Manager = Part1Manager;
})();
