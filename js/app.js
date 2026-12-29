/* ============================================================================
 * TOEIC SPEAKING WEB — Application Core (Navigation, Auth Sync & Theme)
 * English with Miss Nguyet
 * ============================================================================ */

(function () {
    'use strict';

    const ALLOWED_CLASSES = ['TOEIC2026'];
    const REQUIRED_PASSWORD = 'STUDYHARD';
    const THEME_STORAGE_KEY = 'toeic_speaking_theme_v1';
    const TEACHER_TOOLS_STORAGE_KEY = 'toeic_speaking_show_teacher_tools_v1';
    const LOCKED_VIEWS = new Set(['part3', 'part4', 'part5', 'mock01', 'mock02']);

    const VIEW_META = {
        home: {
            badge: 'TRANG CHỦ • CHUẨN IIG',
            title: 'TRANG CHỦ'
        },
        part1: {
            badge: 'SPEAKING PART 01 (Q1-Q2)',
            emoji: '📖',
            title: 'SPEAKING PART 01 (Q1-Q2): READ A TEXT ALOUD',
            desc: 'Khu vực bài giảng chiến thuật phát âm, ngắt nghỉ cụm nghĩa, trọng âm, ngữ điệu, audio mẫu và luyện đọc ghi âm trực tiếp cho Câu 1 – Câu 2. Nội dung đang sẵn sàng chờ nạp bài học từ Miss Nguyệt!',
            pills: ['⏱ Chuẩn bị: 45s / câu', '🎙 Đọc to: 45s / câu', '🎯 Thang điểm: 0 – 3']
        },
        part2: {
            badge: 'SPEAKING PART 02 (Q3-Q4)',
            emoji: '🖼️',
            title: 'SPEAKING PART 02 (Q3-Q4): DESCRIBE A PICTURE',
            desc: 'Khu vực học khung miêu tả tranh 4 bước, bộ từ vựng ngoại hình – hành động – vị trí, bài mẫu band cao và thực hành ghi âm 30 giây/tranh. Nội dung đang sẵn sàng chờ nạp bài học từ Miss Nguyệt!',
            pills: ['⏱ Chuẩn bị: 45s / tranh', '🎙 Miêu tả: 30s / tranh', '🎯 Thang điểm: 0 – 3']
        },
        part3: {
            badge: 'SPEAKING PART 03 (Q5-Q7)',
            emoji: '💬',
            title: 'SPEAKING PART 03 (Q5-Q7): RESPOND TO QUESTIONS',
            desc: 'Khu vực luyện phản xạ nhanh cho chuỗi 3 câu hỏi phỏng vấn/khảo sát theo chủ đề quen thuộc, công thức mở rộng ý và ghi âm tự luyện. Nội dung đang sẵn sàng chờ nạp bài học từ Miss Nguyệt!',
            pills: ['⏱ Chuẩn bị: 3s / câu', '🎙 Q5–6: 15s • Q7: 30s', '🎯 Thang điểm: 0 – 3']
        },
        part4: {
            badge: 'SPEAKING PART 04 (Q8-Q10)',
            emoji: '📋',
            title: 'SPEAKING PART 04 (Q8-Q10): RESPOND USING INFORMATION PROVIDED',
            desc: 'Khu vực thực hành đọc nhanh lịch trình/bảng biểu trong 45 giây, nghe câu hỏi không hiện chữ (nghe 2 lần ở Q10) và cách đính chính thông tin sai ở Q9. Nội dung đang sẵn sàng chờ nạp bài học từ Miss Nguyệt!',
            pills: ['📄 Đọc bảng: 45s + 3s/câu', '🎙 Q8–9: 15s • Q10: 30s', '🎯 Thang điểm: 0 – 3']
        },
        part5: {
            badge: 'SPEAKING PART 05 (Q11)',
            emoji: '💡',
            title: 'SPEAKING PART 05 (Q11): EXPRESS AN OPINION',
            desc: 'Khu vực luyện khung lập luận 60 giây chuẩn điểm 4–5/5, ngân hàng lý do đa năng, từ vựng nối ý mượt mà và luyện ghi âm có đồng hồ đếm ngược. Nội dung đang sẵn sàng chờ nạp bài học từ Miss Nguyệt!',
            pills: ['⏱ Chuẩn bị: 45s', '🎙 Trình bày: 60s', '⭐ Thang điểm: 0 – 5']
        },
        mock01: {
            badge: 'CBT • MOCK TEST 01',
            emoji: '🎙️',
            title: 'PHÒNG THI THỬ CBT — MOCK TEST 01',
            desc: 'Phòng thi thử TOEIC Speaking bấm giờ tự động 11 câu (~20 phút) chuẩn giao diện máy tính IIG: tự đếm Prep Time → phát tiếng Beep → ghi âm Response Time và cho phép nghe lại toàn bộ 11 bản thu âm sau khi hoàn thành.',
            pills: ['📝 11 Câu hỏi', '⏱ ~20 Phút tự động', '🎙 Ghi âm & Nghe lại']
        },
        mock02: {
            badge: 'CBT • MOCK TEST 02',
            emoji: '🎧',
            title: 'PHÒNG THI THỬ CBT — MOCK TEST 02',
            desc: 'Đề thi thử TOEIC Speaking số 02 mô phỏng trọn vẹn áp lực thời gian thi thật tại IIG Việt Nam, kèm đáp án tham khảo và bảng tự đánh giá theo 6 tiêu chí ETS.',
            pills: ['📝 11 Câu hỏi', '⏱ ~20 Phút tự động', '🎙 Ghi âm & Nghe lại']
        }
    };

    const state = {
        studentName: '',
        studentClass: '',
        isTeacher: false,
        currentView: 'home'
    };

    function $(id) {
        return document.getElementById(id);
    }

    function isTeacherName(name) {
        const norm = String(name || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[đĐ]/g, 'd')
            .toLowerCase()
            .replace(/[-_]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
        if (!norm) return false;
        return norm === 'ptmn' ||
            norm === 'gv' ||
            norm === 'giao vien' ||
            norm === 'teacher' ||
            norm === 'co nguyet' ||
            norm === 'miss nguyet' ||
            norm === 'ms nguyet' ||
            norm === 'nguyet pham' ||
            norm === 'pham thi minh nguyet' ||
            norm === 'pham minh nguyet' ||
            norm === 'minh nguyet' ||
            norm === 'missnguyet2026' ||
            norm === 'ptmn2026' ||
            norm === 'que anh' ||
            norm.includes('ptmn');
    }

    function isTeacherLogin(name, cls) {
        const c = String(cls || '').replace(/\s+/g, '').trim().toUpperCase();
        return c === 'GV' && isTeacherName(name);
    }

    function showLoginError(msg) {
        const el = $('login-error');
        if (!el) return;
        if (!msg) {
            el.style.display = 'none';
            el.textContent = '';
        } else {
            el.textContent = msg;
            el.style.display = 'block';
        }
    }

    function enterApp(name, cls, isTeacher) {
        state.studentName = name;
        state.studentClass = cls;
        state.isTeacher = !!isTeacher;

        try {
            sessionStorage.removeItem('toeic_speaking_logged_out');
            sessionStorage.setItem('toeic_speaking_name', state.studentName);
            sessionStorage.setItem('toeic_speaking_class', state.studentClass);
            sessionStorage.setItem('toeic_speaking_teacher', state.isTeacher ? '1' : '0');
        } catch (_) {}

        const displayEl = $('display-name');
        if (displayEl) {
            displayEl.textContent = state.studentClass
                ? `${state.studentName} (${state.studentClass})`
                : state.studentName;
        }

        const loginScreen = $('login-screen');
        const appScreen = $('app-screen');
        if (loginScreen) loginScreen.classList.remove('active');
        if (appScreen) appScreen.classList.add('active');

        if (state.currentView === 'part1' && window.Part1Manager && typeof window.Part1Manager.render === 'function') {
            window.Part1Manager.render();
        }
        if (state.currentView === 'part2' && window.Part2Manager && typeof window.Part2Manager.render === 'function') {
            window.Part2Manager.render();
        }
        if (window.ToeicGraderBell) {
            if (typeof window.ToeicGraderBell.updateVisibility === 'function') {
                window.ToeicGraderBell.updateVisibility();
            }
            if (typeof window.ToeicGraderBell.refresh === 'function') {
                window.ToeicGraderBell.refresh();
            }
        }
    }

    window.logoutUser = function () {
        if (!confirm('Bạn muốn đăng xuất khỏi tài khoản hiện tại?\n(Tiến độ học và lịch sử bài sửa đã lưu vẫn được giữ nguyên.)')) return;

        if (window.VstepSpeakingGrader && typeof window.VstepSpeakingGrader.stopActiveTts === 'function') {
            window.VstepSpeakingGrader.stopActiveTts();
        }
        document.querySelectorAll('audio').forEach((a) => {
            try { a.pause(); } catch (_) {}
        });

        state.studentName = '';
        state.studentClass = '';
        state.isTeacher = false;

        try {
            sessionStorage.removeItem('toeic_speaking_name');
            sessionStorage.removeItem('toeic_speaking_class');
            sessionStorage.removeItem('toeic_speaking_teacher');
            sessionStorage.setItem('toeic_speaking_logged_out', '1');
        } catch (_) {}

        const displayEl = $('display-name');
        if (displayEl) displayEl.textContent = 'Khách';

        showLoginError('');
        ['fullName', 'classCode', 'accessPassword'].forEach((id) => {
            const el = $(id);
            if (el) el.value = '';
        });

        // Close mobile sidebar drawer if open (keep desktop sidebar expanded)
        if (window.innerWidth <= 960 && typeof window.toggleAppSidebar === 'function') {
            window.toggleAppSidebar(false);
        }

        const appScreen = $('app-screen');
        const loginScreen = $('login-screen');
        if (appScreen) appScreen.classList.remove('active');
        if (loginScreen) loginScreen.classList.add('active');

        if (window.ToeicGraderBell && typeof window.ToeicGraderBell.updateVisibility === 'function') {
            window.ToeicGraderBell.updateVisibility();
        }
        const nameEl = $('fullName');
        if (nameEl) nameEl.focus();
    };

    window.ToeicSpeakingAuth = {
        getIdentity() {
            if (state.studentName) {
                return { name: state.studentName, classCode: state.studentClass || 'TOEIC2026' };
            }
            try {
                if (sessionStorage.getItem('toeic_speaking_logged_out') === '1') {
                    return { name: '', classCode: 'TOEIC2026' };
                }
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
        isTeacher() {
            if (state.isTeacher) return true;
            try {
                if (sessionStorage.getItem('toeic_speaking_logged_out') === '1') return false;
                if (localStorage.getItem('vstep_elearning_teacher_v1')) return true;
                const ssoRaw = localStorage.getItem('vstep_elearning_sso_v1');
                if (ssoRaw) {
                    const sso = JSON.parse(ssoRaw);
                    if (sso && sso.isTeacher) return true;
                }
                if (sessionStorage.getItem('toeic_speaking_teacher') === '1') return true;
            } catch (_) {}
            return false;
        }
    };

    function tryAutoEnterFromPortalSSO() {
        try {
            if (sessionStorage.getItem('toeic_speaking_logged_out') === '1') return false;
            // 1. Check Teacher Portal session
            const teacherRaw = localStorage.getItem('vstep_elearning_teacher_v1');
            if (teacherRaw) {
                const parsed = JSON.parse(teacherRaw);
                if (parsed && parsed.key) {
                    enterApp('Cô Nguyệt (PTMN)', 'GV', true);
                    return true;
                }
            }

            // 2. Check E-Learning Profile SSO session
            const ssoRaw = localStorage.getItem('vstep_elearning_sso_v1');
            if (ssoRaw) {
                const sso = JSON.parse(ssoRaw);
                if (sso && sso.isTeacher) {
                    enterApp('Cô Nguyệt (PTMN)', 'GV', true);
                    return true;
                }
                if (sso && sso.studentName && sso.classCode) {
                    enterApp(sso.studentName, String(sso.classCode).toUpperCase(), false);
                    return true;
                }
            }

            // 3. Check current tab sessionStorage
            const savedName = sessionStorage.getItem('toeic_speaking_name');
            const savedClass = sessionStorage.getItem('toeic_speaking_class');
            const savedTeacher = sessionStorage.getItem('toeic_speaking_teacher') === '1';
            if (savedName) {
                enterApp(savedName, savedClass || '', savedTeacher);
                return true;
            }
        } catch (_) {}
        return false;
    }

    function handleLoginSubmit(e) {
        e.preventDefault();
        showLoginError('');

        const fullNameEl = $('fullName');
        const classCodeEl = $('classCode');
        const passEl = $('accessPassword');

        const nameInput = (fullNameEl ? fullNameEl.value : '').replace(/\s+/g, ' ').trim();
        const classInput = (classCodeEl ? classCodeEl.value : '').replace(/\s+/g, '').trim().toUpperCase();
        const passInput = (passEl ? passEl.value : '').trim();

        if (!nameInput || nameInput.length < 2) {
            showLoginError('⚠️ Vui lòng nhập đầy đủ Họ và tên học viên.');
            if (fullNameEl) fullNameEl.focus();
            return;
        }

        const teacherMode = isTeacherLogin(nameInput, classInput);

        if (!teacherMode) {
            if (!classInput) {
                showLoginError('⚠️ Vui lòng nhập Mã lớp học của bạn.');
                if (classCodeEl) classCodeEl.focus();
                return;
            }
            if (!ALLOWED_CLASSES.includes(classInput)) {
                showLoginError(`⚠️ Mã lớp "${classInput}" không hợp lệ! Vui lòng kiểm tra và nhập đúng mã lớp được Miss Nguyệt cấp.`);
                if (classCodeEl) classCodeEl.focus();
                return;
            }
            if (!passInput) {
                showLoginError('⚠️ Vui lòng nhập Mật khẩu truy cập.');
                if (passEl) passEl.focus();
                return;
            }
            if (passInput.toUpperCase() !== REQUIRED_PASSWORD) {
                showLoginError('⚠️ Mật khẩu truy cập chưa chính xác! Vui lòng nhập lại.');
                if (passEl) {
                    passEl.value = '';
                    passEl.focus();
                }
                return;
            }
        }

        enterApp(
            teacherMode ? 'Cô Nguyệt (PTMN)' : nameInput,
            teacherMode ? 'GV' : classInput,
            teacherMode
        );
    }

    // Sidebar Collapse / Mobile Drawer
    window.toggleAppSidebar = function (forceOpen) {
        const shell = document.querySelector('.app-shell');
        const backdrop = $('sidebar-backdrop');
        if (!shell) return;
        const isMobile = window.innerWidth <= 960;

        if (isMobile) {
            const shouldOpen = typeof forceOpen === 'boolean'
                ? forceOpen
                : !shell.classList.contains('sidebar-mobile-open');
            shell.classList.toggle('sidebar-mobile-open', shouldOpen);
            if (backdrop) backdrop.classList.toggle('active', shouldOpen);
        } else {
            const shouldCollapse = typeof forceOpen === 'boolean'
                ? !forceOpen
                : !shell.classList.contains('sidebar-collapsed');
            shell.classList.toggle('sidebar-collapsed', shouldCollapse);
        }
    };

    // Sidebar Navigation
    window.navigateSidebar = function (viewId) {
        if (LOCKED_VIEWS.has(viewId)) return;
        const meta = VIEW_META[viewId] || VIEW_META.home;

        if (state.currentView === 'part1' && viewId !== 'part1' && window.Part1Manager) {
            window.Part1Manager.stopAll();
        }
        if (state.currentView === 'part2' && viewId !== 'part2' && window.Part2Manager) {
            window.Part2Manager.stopAudio();
        }
        state.currentView = viewId;

        document.querySelectorAll('.sidebar-nav-item').forEach((btn) => {
            btn.classList.toggle('active', btn.getAttribute('data-view') === viewId);
        });

        const badgeLabel = $('active-section-label');
        if (badgeLabel) badgeLabel.textContent = meta.badge;

        const homeSec = $('home-section');
        const part1Sec = $('part1-section');
        const part2Sec = $('part2-section');
        const wsSec = $('workspace-section');

        if (homeSec) homeSec.classList.toggle('active', viewId === 'home');
        if (part1Sec) part1Sec.classList.toggle('active', viewId === 'part1');
        if (part2Sec) part2Sec.classList.toggle('active', viewId === 'part2');
        if (wsSec) wsSec.classList.toggle('active', viewId !== 'home' && viewId !== 'part1' && viewId !== 'part2');

        if (viewId === 'part1' && window.Part1Manager) {
            window.Part1Manager.render();
        } else if (viewId === 'part2' && window.Part2Manager) {
            window.Part2Manager.render();
        } else if (viewId !== 'home') {
            if ($('ws-emoji')) $('ws-emoji').textContent = meta.emoji || '🎙️';
            if ($('ws-title')) $('ws-title').textContent = meta.title || '';
            if ($('ws-desc')) $('ws-desc').textContent = meta.desc || '';
            const metaWrap = $('ws-meta');
            if (metaWrap) {
                metaWrap.innerHTML = (meta.pills || [])
                    .map((p) => `<span class="time-pill time-prep">${p}</span>`)
                    .join('');
            }
        }

        const scrollArea = $('main-scroll-area');
        if (scrollArea) scrollArea.scrollTop = 0;

        if (window.innerWidth <= 960) {
            window.toggleAppSidebar(false);
        }
    };

    // Light / Dark Mode ("Bật Đèn / Tắt Đèn")
    function applyTheme(isDark) {
        document.body.classList.toggle('dark-theme', isDark);
        const icon = $('theme-toggle-icon');
        const label = $('theme-toggle-label');
        if (icon) icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        if (label) label.textContent = isDark ? 'Bật Đèn' : 'Tắt Đèn';
        try {
            localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
        } catch (_) {}
    }

    function initTheme() {
        let saved = 'light';
        try {
            saved = localStorage.getItem(THEME_STORAGE_KEY) || 'light';
        } catch (_) {}
        applyTheme(saved === 'dark');

        const btn = $('theme-toggle-btn');
        if (btn) {
            btn.addEventListener('click', () => {
                applyTheme(!document.body.classList.contains('dark-theme'));
            });
        }
    }

    function applyTeacherToolsVisibility(show) {
        document.body.classList.toggle('hide-teacher-tools', !show);
        const icon = $('teacher-tools-icon');
        const label = $('teacher-tools-label');
        if (icon) icon.className = show ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash';
        if (label) label.textContent = show ? 'Ẩn Quản lý' : 'Hiện Quản lý';
        try {
            localStorage.setItem(TEACHER_TOOLS_STORAGE_KEY, show ? '1' : '0');
        } catch (_) {}
    }

    function initTeacherToolsToggle() {
        let show = false; // Default hidden so floating docks never cover content
        try {
            show = localStorage.getItem(TEACHER_TOOLS_STORAGE_KEY) === '1';
        } catch (_) {}
        applyTeacherToolsVisibility(show);

        const btn = $('btn-toggle-teacher-tools');
        if (btn) {
            btn.addEventListener('click', () => {
                applyTeacherToolsVisibility(document.body.classList.contains('hide-teacher-tools'));
            });
        }
    }

    function initLoginForm() {
        const form = $('login-form');
        if (form) form.addEventListener('submit', handleLoginSubmit);

        const btnTogglePwd = $('btn-toggle-pwd');
        const pwdInputEl = $('accessPassword');
        const pwdIconEl = $('toggle-pwd-icon');
        if (btnTogglePwd && pwdInputEl) {
            btnTogglePwd.addEventListener('click', () => {
                const isPwd = pwdInputEl.type === 'password';
                pwdInputEl.type = isPwd ? 'text' : 'password';
                if (pwdIconEl) {
                    pwdIconEl.className = isPwd ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye';
                }
            });
        }

        function syncTeacherHint() {
            const nm = ($('fullName')?.value || '').trim();
            const cl = ($('classCode')?.value || '').trim();
            if (!pwdInputEl) return;
            if (isTeacherLogin(nm, cl)) {
                pwdInputEl.required = false;
                pwdInputEl.placeholder = 'Tài khoản Giáo viên — không cần mật khẩu ✨';
            } else {
                pwdInputEl.required = true;
                pwdInputEl.placeholder = 'Nhập mật khẩu truy cập...';
            }
        }

        ['fullName', 'classCode', 'accessPassword'].forEach((id) => {
            const el = $(id);
            if (el) {
                el.addEventListener('input', () => {
                    showLoginError('');
                    syncTeacherHint();
                });
            }
        });
    }

    // Per-login backup & restore (scoped by studentName__CLASS)
    function getCurrentUserKey() {
        const id = window.ToeicSpeakingAuth.getIdentity() || {};
        const name = String(id.name || '').trim().toLowerCase();
        const cls = String(id.classCode || '').trim().toUpperCase();
        return name ? `${name}__${cls}` : '';
    }

    function readJsonKey(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (_) {
            return fallback;
        }
    }

    window.exportUserBackup = function () {
        const userKey = getCurrentUserKey();
        if (!userKey) {
            alert('⚠️ Vui lòng đăng nhập trước khi sao lưu dữ liệu.');
            return;
        }
        const id = window.ToeicSpeakingAuth.getIdentity();
        const payload = {
            app: 'toeic_speaking_web',
            version: 1,
            exportedAt: new Date().toISOString(),
            studentName: id.name,
            classCode: id.classCode,
            submissions: readJsonKey(`toeic_speaking_submissions_v1::${userKey}`, {}),
            reviewHistory: readJsonKey(`toeic_speaking_review_history_v1::${userKey}`, []),
            hiddenHistory: readJsonKey(`toeic_speaking_hidden_history_v1::${userKey}`, [])
        };
        try {
            const slug = String(id.name || 'hoc-vien')
                .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd')
                .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'hoc-vien';
            const cls = String(id.classCode || '').replace(/[^a-zA-Z0-9]+/g, '') || 'CLASS';
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `toeic-speaking-backup_${slug}_${cls}.json`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch (err) {
            alert('⚠️ Không thể tạo file sao lưu: ' + (err && err.message ? err.message : err));
        }
    };

    window.triggerUserRestore = function () {
        const inp = $('user-backup-file-input');
        if (inp) {
            inp.value = '';
            inp.click();
        }
    };

    window.handleUserRestoreFile = function (inputEl) {
        const file = inputEl && inputEl.files && inputEl.files[0];
        if (!file) return;
        const userKey = getCurrentUserKey();
        if (!userKey) {
            alert('⚠️ Vui lòng đăng nhập trước khi khôi phục dữ liệu.');
            return;
        }
        const id = window.ToeicSpeakingAuth.getIdentity();
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const data = JSON.parse(String(reader.result || ''));
                if (!data || typeof data !== 'object' || data.app !== 'toeic_speaking_web') {
                    alert('⚠️ File sao lưu không hợp lệ (không phải bản sao lưu TOEIC Speaking).');
                    return;
                }
                if (data.studentName && String(data.studentName).trim().toLowerCase() !== String(id.name).trim().toLowerCase()) {
                    const ok = window.confirm(
                        `File này được sao lưu cho "${data.studentName} (${data.classCode || ''})", khác với tài khoản hiện tại "${id.name} (${id.classCode || ''})".\nBạn vẫn muốn khôi phục vào tài khoản hiện tại?`
                    );
                    if (!ok) return;
                }
                const subs = data.submissions && typeof data.submissions === 'object' && !Array.isArray(data.submissions) ? data.submissions : {};
                const hist = Array.isArray(data.reviewHistory) ? data.reviewHistory : [];
                const hidden = Array.isArray(data.hiddenHistory) ? data.hiddenHistory : [];
                localStorage.setItem(`toeic_speaking_submissions_v1::${userKey}`, JSON.stringify(subs));
                localStorage.setItem(`toeic_speaking_review_history_v1::${userKey}`, JSON.stringify(hist));
                localStorage.setItem(`toeic_speaking_hidden_history_v1::${userKey}`, JSON.stringify(hidden));

                if (state.currentView === 'part1' && window.Part1Manager) window.Part1Manager.render();
                if (state.currentView === 'part2' && window.Part2Manager) window.Part2Manager.render();
                if (window.ToeicGraderBell && typeof window.ToeicGraderBell.refresh === 'function') {
                    window.ToeicGraderBell.refresh();
                }
                alert(`✅ Đã khôi phục dữ liệu cho ${id.name} (${Object.keys(subs).length} bài đã nộp, ${hist.length} lịch sử bài sửa)!`);
            } catch (_) {
                alert('⚠️ Không đọc được file sao lưu JSON.');
            }
        };
        reader.readAsText(file, 'utf-8');
    };

    document.addEventListener('DOMContentLoaded', () => {
        initTheme();
        initTeacherToolsToggle();
        initLoginForm();

        // Mount floating 🔔 Bài sửa Speaking bell & 👨‍🏫 Chấm Speaking teacher button
        if (window.VstepSpeakingGrader && typeof window.VstepSpeakingGrader.mountFloatingBell === 'function') {
            window.ToeicGraderBell = window.VstepSpeakingGrader.mountFloatingBell({
                teacherPageUrl: 'teacher-grading.html',
                minTestId: 200,
                getStudentIdentity: () => window.ToeicSpeakingAuth.getIdentity(),
                isTeacher: () => window.ToeicSpeakingAuth.isTeacher(),
                shouldShow: () => Boolean($('app-screen')?.classList.contains('active'))
            });
        }

        // Try immediate SSO entry, and keep watching briefly while login screen is open
        // (so clicking "Dành cho Giáo viên" or E-Learning SSO unlock enters Trang Chủ instantly)
        if (!tryAutoEnterFromPortalSSO()) {
            const ssoPoll = setInterval(() => {
                if ($('app-screen')?.classList.contains('active')) {
                    clearInterval(ssoPoll);
                    return;
                }
                if (tryAutoEnterFromPortalSSO()) {
                    clearInterval(ssoPoll);
                }
            }, 400);
        }
    });
})();
