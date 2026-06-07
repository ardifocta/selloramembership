  <script>
        // =========================================================================
        // KONFIGURASI LINK BACKEND
        // =========================================================================
        const GAS_URL = "https://script.google.com/macros/s/AKfycbx1EioC61KXUU-D5iFSIqMsFT0yN6t_Oj9PA4OhZPSClyFI7afdt990U4QLPljdqDGh/exec";
        const LICENSE_API_URL = "https://script.google.com/macros/s/AKfycbyl3rumcEKQ1iEZB5JtdaphgE7SgXnvHWbYyT-r5TzaTC9E5bQn4CgFnsNgloHjZZ1ing/exec";
        const ADMIN_WA_NUMBER = "6281234567890"; // Ganti dengan Nomor WA Admin untuk Floating Button (Format 628...)
        const IS_PREVIEW = false; // Ubah ke false saat rilis
        // =========================================================================

        let currentUser = null; 
        let platformSettings = { 
            name: 'Sellora', 
            theme: 'purple',
            loginImage: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
            loginEffect: 'animate-bounce',
            webLoginUrl: '',
            fonnteToken: '',
            fonnteStatus: 'off'
        }; 
        
        const colorPalettes = {
            blue: { 50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a', 950: '#172554' },
            purple: { 50: '#faf5ff', 100: '#f3e8ff', 200: '#e9d5ff', 500: '#a855f7', 600: '#9333ea', 700: '#7e22ce', 800: '#6b21a8', 900: '#581c87', 950: '#3b0764' },
            emerald: { 50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 500: '#10b981', 600: '#059669', 700: '#047857', 800: '#065f46', 900: '#064e3b', 950: '#022c22' },
            rose: { 50: '#fff1f2', 100: '#ffe4e6', 200: '#fecdd3', 500: '#f43f5e', 600: '#e11d48', 700: '#be123c', 800: '#9f1239', 900: '#881337', 950: '#4c0519' },
            slate: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a', 950: '#020617' }
        };

        window.getBtnColorClasses = function(colorName) {
            const colors = {
                'emerald': 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700',
                'blue': 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700',
                'purple': 'bg-purple-600 text-white border-purple-600 hover:bg-purple-700',
                'orange': 'bg-orange-600 text-white border-orange-600 hover:bg-orange-700',
                'gray': 'bg-gray-800 text-white border-gray-800 hover:bg-gray-900',
                'outline': 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50 text-gray-600'
            };
            return colors[colorName] || colors['emerald'];
        };

        let dummyDB = {
            settings: { platformName: 'Sellora', theme: 'purple', loginImage: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800', loginEffect: 'animate-bounce' },
            users: [
                { id: 'u1', name: 'Administrator', email: 'admin@sellora.com', phone: '081111111111', password: '123', role: 'admin', status: 'active' }, 
                { id: 'u2', name: 'Peserta Satu', email: 'peserta@sellora.com', phone: '082222222222', password: '123', role: 'member', status: 'active' }
            ],
            productCategories: [{ id: 'cat1', name: 'Aplikasi Web' }, { id: 'cat2', name: 'Template Web' }, { id: 'cat3', name: 'E-Book' }],
            courseCategories: [{ id: 'ccat1', name: 'Web Development' }, { id: 'ccat2', name: 'Blogging' }, { id: 'ccat3', name: 'Marketing' }],
            products: [
                { id: 'p1', title: 'Aplikasi Kasir Pro', desc: 'Aplikasi manajemen kasir full responsif dengan fitur lengkap.', price: 'Rp 150.000', thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80', demo_url: '#', url: '#', category: 'Aplikasi Web', wa_group: '', btn_config: '{"btn1_label":"Beli Sekarang","btn1_color":"emerald","btn2_label":"Live Preview","btn2_color":"outline","btn3_show":true,"btn3_label":"Tanya via WhatsApp","btn3_url":"#","btn3_color":"blue"}' },
                { id: 'p2', title: 'Template E-Commerce', desc: 'Template toko online super cepat dan modern untuk Blogger.', price: 'Rp 99.000', thumbnail: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=500&q=80', demo_url: '#', url: '#', category: 'Template Web', wa_group: '', btn_config: '{}' }
            ],
            courses: [
                { id: 'c1', title: 'Tutorial Webapp', desc: 'Belajar membuat web SPA dari nol', video: 'https://www.youtube.com/embed/dQw4w9WgXcQ', thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80', category: 'Web Development', is_public: true }
            ],
            userAccess: [{ userId: 'u2', itemId: 'p1', type: 'product' }, { userId: 'u2', itemId: 'c1', type: 'course' }],
            announcements: [
                { id: 'info1', title: 'Cara Meningkatkan Penjualan 300%', content: 'Fokus pada copywriting dan buat funneling yang tepat. Pelajari lebih lanjut di artikel ini...', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80', date: '11/05/2026', is_public: true },
                { id: 'info2', title: 'Pentingnya Database Customer', content: 'Database adalah aset digital. Kumpulkan email dan WhatsApp pelanggan Anda mulai sekarang.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80', date: '10/05/2026', is_public: true }
            ],
            mediaLibrary: [{ id: 'm1', name: 'Banner Promo Bulan Ini', url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&q=80', type: 'image', date: '10/05/2026' }]
        };

        window.showToast = function(message, type = 'success') {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            toast.className = `fixed top-5 right-5 z-[80] px-6 py-3 rounded-xl shadow-2xl text-white font-bold transition-opacity duration-300 ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`;
            toast.classList.remove('hidden');
            setTimeout(() => toast.classList.add('hidden'), 3000);
        }

        window.showConfirm = function(title, message, callback) {
            const modal = document.getElementById('confirm-modal');
            document.getElementById('confirm-title').innerText = title;
            document.getElementById('confirm-message').innerText = message;
            const btnOk = document.getElementById('btn-ok-confirm');
            const btnCancel = document.getElementById('btn-cancel-confirm');
            const newBtnOk = btnOk.cloneNode(true); btnOk.parentNode.replaceChild(newBtnOk, btnOk);
            const newBtnCancel = btnCancel.cloneNode(true); btnCancel.parentNode.replaceChild(newBtnCancel, btnCancel);
            modal.classList.remove('hidden');
            newBtnOk.addEventListener('click', () => { modal.classList.add('hidden'); callback(); });
            newBtnCancel.addEventListener('click', () => { modal.classList.add('hidden'); });
        }

        window.showPrompt = function(title, defaultValue, callback) {
            const modal = document.getElementById('prompt-modal');
            document.getElementById('prompt-title').innerText = title;
            const inputField = document.getElementById('prompt-input'); inputField.value = defaultValue || '';
            const btnOk = document.getElementById('btn-ok-prompt');
            const btnCancel = document.getElementById('btn-cancel-prompt');
            const newBtnOk = btnOk.cloneNode(true); btnOk.parentNode.replaceChild(newBtnOk, btnOk);
            const newBtnCancel = btnCancel.cloneNode(true); btnCancel.parentNode.replaceChild(newBtnCancel, btnCancel);
            modal.classList.remove('hidden'); inputField.focus();
            newBtnOk.addEventListener('click', () => { modal.classList.add('hidden'); callback(document.getElementById('prompt-input').value); });
            newBtnCancel.addEventListener('click', () => { modal.classList.add('hidden'); });
        }

        window.showLoading = function() { document.getElementById('loading-overlay').classList.remove('hidden'); }
        window.hideLoading = function() { document.getElementById('loading-overlay').classList.add('hidden'); }
        window.toggleSidebar = function() {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebar-overlay');
            if (!sidebar || !overlay) return; 
            if (sidebar.classList.contains('-translate-x-full')) {
                sidebar.classList.remove('-translate-x-full'); overlay.classList.remove('hidden');
            } else {
                sidebar.classList.add('-translate-x-full'); overlay.classList.add('hidden');
            }
        }

        window.applyTheme = function(themeName) {
            const colors = colorPalettes[themeName] || colorPalettes['purple'];
            const root = document.documentElement;
            Object.keys(colors).forEach(k => { root.style.setProperty(`--brand-${k}`, colors[k]); });
            document.title = platformSettings.name + ' Membership';
        }

        const CACHE_KEY_ADMIN = 'sellora_cache_admin_data';
        const CACHE_KEY_MEMBER = 'sellora_cache_member_data';

        window.clearCache = function() {
            sessionStorage.removeItem(CACHE_KEY_ADMIN);
            sessionStorage.removeItem(CACHE_KEY_MEMBER);
        }

        async function fetchAPI(action, payload = {}, forceRefresh = false) {
            if (!forceRefresh && !IS_PREVIEW) {
                if (action === 'getAdminData' && sessionStorage.getItem(CACHE_KEY_ADMIN)) return JSON.parse(sessionStorage.getItem(CACHE_KEY_ADMIN));
                if (action === 'getMemberData' && sessionStorage.getItem(CACHE_KEY_MEMBER)) {
                    const cachedData = JSON.parse(sessionStorage.getItem(CACHE_KEY_MEMBER));
                    if (cachedData._userId === payload.userId) return cachedData.response;
                }
            }

            showLoading();
            if (IS_PREVIEW) {
                await new Promise(r => setTimeout(r, 800));
                hideLoading();
                return mockAPI(action, payload);
            } else {
                try {
                    const response = await fetch(GAS_URL, { method: 'POST', body: JSON.stringify({ action: action, payload: payload }) });
                    const result = await response.json();
                    hideLoading();
                    if(result.status === 'error') throw new Error(result.message);

                    if (action === 'getAdminData') sessionStorage.setItem(CACHE_KEY_ADMIN, JSON.stringify(result));
                    if (action === 'getMemberData') sessionStorage.setItem(CACHE_KEY_MEMBER, JSON.stringify({ _userId: payload.userId, response: result }));

                    const isMutationAction = ['addProduct', 'editProduct', 'deleteProduct', 'addCategory', 'editCategory', 'deleteCategory', 'addCourse', 'editCourse', 'deleteCourse', 'addCourseCategory', 'editCourseCategory', 'deleteCourseCategory', 'addMember', 'editUser', 'deleteUser', 'grantAccess', 'toggleUserStatus', 'addAnnouncement', 'editAnnouncement', 'deleteAnnouncement', 'addMedia', 'uploadMedia', 'deleteMedia'].includes(action);
                    if (isMutationAction) clearCache();

                    return result;
                } catch (err) {
                    hideLoading(); 
                    showToast(err.message, 'error'); 
                    throw err;
                }
            }
        }

        function mockAPI(action, payload) {
            switch(action) {
                case 'getSettings': return { status: 'success', data: dummyDB.settings };
                case 'updateSettings':
                    dummyDB.settings.platformName = payload.platformName !== undefined ? payload.platformName : dummyDB.settings.platformName;
                    dummyDB.settings.theme = payload.theme !== undefined ? payload.theme : dummyDB.settings.theme;
                    dummyDB.settings.loginImage = payload.loginImage !== undefined ? payload.loginImage : dummyDB.settings.loginImage;
                    dummyDB.settings.loginEffect = payload.loginEffect !== undefined ? payload.loginEffect : dummyDB.settings.loginEffect;
                    dummyDB.settings.webLoginUrl = payload.webLoginUrl !== undefined ? payload.webLoginUrl : dummyDB.settings.webLoginUrl;
                    dummyDB.settings.fonnteToken = payload.fonnteToken !== undefined ? payload.fonnteToken : dummyDB.settings.fonnteToken;
                    dummyDB.settings.fonnteStatus = payload.fonnteStatus !== undefined ? payload.fonnteStatus : dummyDB.settings.fonnteStatus;
                    return { status: 'success', message: 'Pengaturan berhasil disimpan!' };
                case 'login':
                    const userLogin = dummyDB.users.find(u => u.email === payload.email && u.password === payload.password);
                    if (userLogin) {
                        if (userLogin.status === 'inactive') return { status: 'error', message: 'Akun Anda dinonaktifkan Admin.' };
                        return { status: 'success', data: userLogin };
                    }
                    return { status: 'error', message: 'Kredensial salah!' };
                case 'register':
                    dummyDB.users.push({ id: 'u' + Date.now(), name: payload.name, email: payload.email, phone: payload.phone, password: payload.password, role: 'member', status: 'active' });
                    return { status: 'success', message: 'Registrasi berhasil. Silakan login.' };
                case 'getAdminData': return { status: 'success', data: dummyDB };
                case 'getMemberData':
                    const myProdIds = dummyDB.userAccess.filter(a => a.userId === payload.userId && a.type === 'product').map(a => a.itemId);
                    const myCourseIds = dummyDB.userAccess.filter(a => a.userId === payload.userId && a.type === 'course').map(a => a.itemId);
                    return { status: 'success', data: { products: dummyDB.products.filter(p => myProdIds.includes(p.id)), courses: dummyDB.courses.filter(c => myCourseIds.includes(c.id)), allProducts: dummyDB.products, allCourses: dummyDB.courses, announcements: dummyDB.announcements }};
                case 'addProduct': dummyDB.products.push({id: 'p'+Date.now(), ...payload}); return { status: 'success', message: 'Produk ditambahkan' };
                case 'editProduct': const pIdx = dummyDB.products.findIndex(p => p.id === payload.id); if(pIdx > -1) { Object.assign(dummyDB.products[pIdx], payload); return { status: 'success', message: 'Diperbarui' }; } return { status: 'error' };
                case 'deleteProduct': dummyDB.products = dummyDB.products.filter(p => p.id !== payload.id); return { status: 'success', message: 'Dihapus' };
                case 'addCategory': dummyDB.productCategories.push({id: 'cat'+Date.now(), name: payload.name}); return { status: 'success', message: 'Kategori ditambahkan' };
                case 'editCategory': const catIdx = dummyDB.productCategories.findIndex(c => c.id === payload.id); if(catIdx > -1) { dummyDB.productCategories[catIdx].name = payload.name; return { status: 'success', message: 'Kategori diperbarui' }; } return { status: 'error' };
                case 'deleteCategory': dummyDB.productCategories = dummyDB.productCategories.filter(c => c.id !== payload.id); return { status: 'success', message: 'Dihapus' };
                case 'addCourse': dummyDB.courses.push({id: 'c'+Date.now(), ...payload}); return { status: 'success', message: 'Course ditambahkan' };
                case 'editCourse': const cIdx = dummyDB.courses.findIndex(c => c.id === payload.id); if(cIdx > -1) { Object.assign(dummyDB.courses[cIdx], payload); return { status: 'success', message: 'Course diperbarui' }; } return { status: 'error' };
                case 'deleteCourse': dummyDB.courses = dummyDB.courses.filter(c => c.id !== payload.id); return { status: 'success', message: 'Course dihapus' };
                case 'addCourseCategory': dummyDB.courseCategories.push({id: 'ccat'+Date.now(), name: payload.name}); return { status: 'success', message: 'Kategori ditambahkan' };
                case 'editCourseCategory': const ccatIdx = dummyDB.courseCategories.findIndex(c => c.id === payload.id); if(ccatIdx > -1) { dummyDB.courseCategories[ccatIdx].name = payload.name; return { status: 'success', message: 'Diperbarui' }; } return { status: 'error' };
                case 'deleteCourseCategory': dummyDB.courseCategories = dummyDB.courseCategories.filter(c => c.id !== payload.id); return { status: 'success', message: 'Dihapus' };
                case 'grantAccess': dummyDB.userAccess.push({ userId: payload.userId, itemId: payload.itemId, type: payload.type }); return { status: 'success', message: 'Akses diberikan' };
                case 'addMember': dummyDB.users.unshift({ id: 'u' + Date.now(), name: payload.name, email: payload.email, phone: payload.phone, password: payload.password, role: 'member', status: 'active' }); return { status: 'success', message: 'Member berhasil ditambahkan' };
                case 'toggleUserStatus': const tUserIdx = dummyDB.users.findIndex(u => u.id === payload.id); if(tUserIdx > -1) { dummyDB.users[tUserIdx].status = payload.status; return { status: 'success', message: `Berhasil diperbarui.` }; } return { status: 'error' };
                case 'sendWABlast': return { status: 'success', message: `Pesan akan dikirim ke ${payload.targetIds ? payload.targetIds.length : 0} member terpilih!` };
                case 'sendEmailBlast': return { status: 'success', message: `Email akan dikirim ke ${payload.targetIds ? payload.targetIds.length : 0} member terpilih!` };
                case 'deleteUser': dummyDB.users = dummyDB.users.filter(u => u.id !== payload.userId); return { status: 'success', message: 'Member dihapus' };
                case 'editUser': const userIdx = dummyDB.users.findIndex(u => u.id === payload.id); if (userIdx > -1) { Object.assign(dummyDB.users[userIdx], payload); return { status: 'success', message: 'Kontak Diperbarui' }; } return { status: 'error' };
                case 'addAnnouncement': dummyDB.announcements.unshift({id: 'info'+Date.now(), date: new Date().toLocaleDateString('id-ID'), ...payload}); return { status: 'success', message: 'Info ditambahkan' };
                case 'editAnnouncement': const infoIdx = dummyDB.announcements.findIndex(a => a.id === payload.id); if(infoIdx > -1) { Object.assign(dummyDB.announcements[infoIdx], payload); return { status: 'success', message: 'Info diperbarui' }; } return { status: 'error' };
                case 'deleteAnnouncement': dummyDB.announcements = dummyDB.announcements.filter(a => a.id !== payload.id); return { status: 'success', message: 'Dihapus' };
                case 'addMedia': dummyDB.mediaLibrary.unshift({ id: 'm'+Date.now(), name: payload.name, url: payload.url, type: (payload.url.match(/\.(jpeg|jpg|gif|png|webp|svg)/i) != null || payload.url.includes('images.unsplash.com')) ? 'image' : 'file', date: new Date().toLocaleDateString('id-ID') }); return { status: 'success', message: 'Media ditambahkan' };
                case 'uploadMedia': const dataUrl = `data:${payload.mimeType};base64,${payload.base64}`; dummyDB.mediaLibrary.unshift({ id: 'm'+Date.now(), name: payload.name, url: dataUrl, type: payload.mimeType.startsWith('image/') ? 'image' : 'file', date: new Date().toLocaleDateString('id-ID') }); return { status: 'success', message: 'File diunggah' };
                case 'deleteMedia': dummyDB.mediaLibrary = dummyDB.mediaLibrary.filter(m => m.id !== payload.id); return { status: 'success', message: 'Media dihapus' };
                case 'updateMemberProfile': 
                    const uIdx = dummyDB.users.findIndex(u => u.id === payload.id);
                    if (uIdx > -1) { dummyDB.users[uIdx].name = payload.name; dummyDB.users[uIdx].phone = payload.phone; if (payload.password) dummyDB.users[uIdx].password = payload.password; return { status: 'success', message: 'Profil Anda berhasil diperbarui!' }; }
                    return { status: 'error', message: 'User tidak ditemukan' };
                default: return { status: 'error', message: 'Action not found' };
            }
        }

        window.navigate = function(view) {
            if(window.heroInterval) clearInterval(window.heroInterval);
            
            const container = document.getElementById('main-content');
            container.innerHTML = ''; 
            
            if (!currentUser && view !== 'login' && view !== 'register' && view !== 'landing') {
                view = 'landing';
            }

            const isActivated = localStorage.getItem('sellora_app_activated') === 'true';
            const premiumFeatures = ['admin_media', 'admin_products', 'admin_courses', 'admin_wablast', 'admin_emailmarketing'];
            
            if (currentUser && currentUser.role === 'admin' && premiumFeatures.includes(view) && !isActivated) {
                showToast('Akses Terkunci! Masukkan PIN Lisensi di menu Pengaturan untuk membuka fitur ini.', 'error');
                view = 'admin_settings';
            }

            if (view === 'landing') renderLanding(container);
            else if (view === 'login') renderLogin(container);
            else if (view === 'register') renderRegister(container); 
            else if (view === 'admin_dashboard' && currentUser.role === 'admin') renderAdmin(container, 'dashboard');
            else if (view === 'admin_settings' && currentUser.role === 'admin') renderAdmin(container, 'settings');
            else if (view === 'admin_media' && currentUser.role === 'admin') renderAdmin(container, 'media');
            else if (view === 'admin_information' && currentUser.role === 'admin') renderAdmin(container, 'information');
            else if (view === 'admin_products' && currentUser.role === 'admin') renderAdmin(container, 'products');
            else if (view === 'admin_courses' && currentUser.role === 'admin') renderAdmin(container, 'courses');
            else if (view === 'admin_users' && currentUser.role === 'admin') renderAdmin(container, 'users');
            else if (view === 'admin_wablast' && currentUser.role === 'admin') renderAdmin(container, 'wablast');
            else if (view === 'admin_emailmarketing' && currentUser.role === 'admin') renderAdmin(container, 'emailmarketing');
            else if (view === 'member_dashboard' && currentUser.role === 'member') renderMember(container, 'dashboard');
            else if (view === 'member_marketplace' && currentUser.role === 'member') renderMember(container, 'marketplace');
            else if (view === 'member_information' && currentUser.role === 'member') renderMember(container, 'information');
            else if (view === 'member_products' && currentUser.role === 'member') renderMember(container, 'products');
            else if (view === 'member_courses' && currentUser.role === 'member') renderMember(container, 'courses');
            else if (view === 'member_profile' && currentUser.role === 'member') renderMember(container, 'profile');
        }

        window.logout = function() { 
            currentUser = null; 
            localStorage.removeItem('sellora_user');
            sessionStorage.removeItem('sellora_user');
            clearCache();
            navigate('landing'); 
            showToast('Berhasil logout'); 
        }

        // --- VIEWS PUBLIC ---
        async function renderLanding(container) {
            let db = dummyDB;
            if (!IS_PREVIEW) {
                try {
                    const res = await fetchAPI('getAdminData'); 
                    if (res.status === 'success') db = res.data;
                } catch(e) { console.warn("Failed fetching public data", e); }
            }

            const publicProducts = db.products ? db.products.slice(0, 8) : [];
            
            let publicItems = [];
            if(db.announcements) {
                db.announcements.forEach(a => {
                    if(a.is_public === 'true' || a.is_public === true) {
                        publicItems.push({ type: 'info', id: a.id, title: a.title, content: a.content, image: a.image, date: a.date });
                    }
                });
            }
            if(db.courses) {
                db.courses.forEach(c => {
                    if(c.is_public === 'true' || c.is_public === true) {
                        publicItems.push({ type: 'course', id: c.id, title: c.title, content: c.desc, image: c.thumbnail, date: 'Kelas Publik', link: c.video });
                    }
                });
            }
            
            const displayItems = publicItems.slice(0, 6);

            let heroImages = [platformSettings.loginImage || 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg'];
            if(db.products && db.products.length > 0) {
                const prodImages = db.products.map(p => p.thumbnail).filter(url => url && url.trim() !== '');
                heroImages = [...new Set(heroImages.concat(prodImages))].slice(0, 6); 
            }

            container.innerHTML = `
                <div class="w-full h-full overflow-y-auto bg-slate-50 flex flex-col relative landing-scroll">
                    
                    <a href="https://wa.me/${ADMIN_WA_NUMBER}?text=Halo%20Admin,%20saya%20butuh%20bantuan." target="_blank" class="fixed bottom-6 right-6 w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center text-3xl shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] hover:bg-emerald-600 hover:-translate-y-1 hover:scale-110 transition-all z-50 animate-bounce cursor-pointer border-2 border-white">
                        <i class="fab fa-whatsapp"></i>
                    </a>

                    <nav class="fixed top-0 w-full bg-white/80 backdrop-blur-lg shadow-sm z-40 border-b border-slate-100 transition-all">
                        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div class="flex justify-between h-20 items-center">
                                <div class="flex-shrink-0 flex items-center gap-3 cursor-pointer" onclick="window.scrollTo(0,0)">
                                    <div class="w-10 h-10 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md"><i class="fas fa-layer-group"></i></div>
                                    <span class="font-extrabold text-2xl text-slate-800 tracking-tight">${platformSettings.name}</span>
                                </div>
                                <div class="hidden md:flex space-x-8">
                                    <a href="#hero" class="text-sm font-bold text-slate-500 hover:text-brand-600 transition">Beranda</a>
                                    <a href="#products" class="text-sm font-bold text-slate-500 hover:text-brand-600 transition">Produk Terbaik</a>
                                    <a href="#articles" class="text-sm font-bold text-slate-500 hover:text-brand-600 transition">Tips & Artikel</a>
                                    <a href="#contact" class="text-sm font-bold text-slate-500 hover:text-brand-600 transition">Hubungi Kami</a>
                                </div>
                                <div class="flex items-center gap-3">
                                    <button onclick="navigate('login')" class="bg-brand-50 text-brand-700 px-6 py-2.5 rounded-xl font-bold hover:bg-brand-100 hover:shadow transition border border-brand-200 text-sm flex items-center"><i class="fas fa-sign-in-alt mr-2"></i> Area Member</button>
                                </div>
                            </div>
                        </div>
                    </nav>

                    <div class="flex-grow pt-20">
                        <section id="hero" class="relative bg-white overflow-hidden py-16 sm:py-24 lg:py-32">
                            <div class="absolute inset-0 bg-brand-50/50" style="background-image: radial-gradient(var(--brand-200) 1px, transparent 1px); background-size: 30px 30px;"></div>
                            <div class="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-400 opacity-20 blur-3xl filter"></div>
                            
                            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                                <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                    <div>
                                        <div class="inline-block px-4 py-1.5 rounded-full bg-brand-100 text-brand-700 font-bold text-xs uppercase tracking-wider mb-6 shadow-sm"><i class="fas fa-star mr-1 text-amber-500"></i> Platform Digital Terpercaya</div>
                                        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
                                            Solusi Cerdas Untuk <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-indigo-600">Kebutuhan Digital</span> Anda
                                        </h1>
                                        <p class="text-lg text-slate-500 mb-8 max-w-lg leading-relaxed">
                                            Temukan berbagai macam produk digital, template, aplikasi web, dan e-course berkualitas tinggi yang dirancang khusus untuk mempercepat pertumbuhan bisnis Anda.
                                        </p>
                                        <div class="flex flex-col sm:flex-row gap-4">
                                            <a href="#products" class="bg-brand-600 text-white text-center px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-brand-500/30 hover:bg-brand-700 transition flex justify-center items-center"><i class="fas fa-shopping-bag mr-2"></i> Jelajahi Produk</a>
                                            <a href="#contact" class="bg-white text-slate-700 text-center border-2 border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 hover:border-slate-300 transition flex justify-center items-center"><i class="fas fa-headset mr-2"></i> Butuh Bantuan?</a>
                                        </div>
                                    </div>
                                    <div class="relative hidden lg:block">
                                        <div class="absolute inset-0 bg-gradient-to-tr from-brand-100 to-blue-50 rounded-[3rem] transform rotate-3 scale-105"></div>
                                        <img id="hero-slideshow-img" src="${heroImages[0]}" onerror="this.src='https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg';" alt="Hero Image" class="relative rounded-[3rem] shadow-2xl object-cover h-[500px] w-full border-4 border-white transition-opacity duration-500 ease-in-out bg-white">
                                        
                                        <div class="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce" style="animation-duration: 3s;">
                                            <div class="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xl"><i class="fas fa-check-circle"></i></div>
                                            <div>
                                                <p class="text-xs text-slate-500 font-bold uppercase">Kualitas</p>
                                                <p class="text-slate-800 font-extrabold text-sm">Terjamin 100%</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section id="products" class="py-20 lg:py-24 bg-slate-50 relative border-t border-slate-200">
                            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                                <div class="text-center max-w-3xl mx-auto mb-16">
                                    <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight mb-4">Koleksi Produk Terbaik</h2>
                                    <p class="text-slate-500 text-lg">Pilih dari katalog karya dan aplikasi terbaik kami yang siap pakai untuk menunjang aktivitas Anda.</p>
                                </div>

                                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                                    ${publicProducts.length > 0 ? publicProducts.map(p => {
                                        let btnConfig = {}; try { btnConfig = JSON.parse(p.btn_config || '{}'); } catch(e){}
                                        let btn1Label = btnConfig.btn1_label || 'Beli Sekarang'; 
                                        let btn1Color = window.getBtnColorClasses(btnConfig.btn1_color || 'emerald');
                                        return `
                                        <div class="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col group overflow-hidden">
                                            <div class="relative aspect-[4/3] w-full bg-slate-200 overflow-hidden">
                                                <img src="${p.thumbnail || 'https://via.placeholder.com/500x300?text=No+Image'}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                                                <div class="absolute top-3 left-3 bg-white/90 backdrop-blur text-slate-800 text-[10px] font-extrabold px-2.5 py-1 rounded shadow-sm uppercase tracking-wider">${p.category || 'UMUM'}</div>
                                            </div>
                                            <div class="p-6 flex-grow flex flex-col">
                                                <h4 class="font-bold text-slate-800 text-lg mb-2 line-clamp-2">${p.title}</h4>
                                                <p class="text-sm text-slate-500 mb-5 flex-grow line-clamp-3 leading-relaxed">${p.desc}</p>
                                                <div class="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                                                    <span class="font-extrabold text-slate-800 text-lg">${p.price || 'Rp -'}</span>
                                                    <a href="${p.order_url || p.url || '#'}" target="_blank" class="px-5 py-2.5 text-xs font-bold rounded-xl transition-colors shadow-sm ${btn1Color}">${btn1Label}</a>
                                                </div>
                                            </div>
                                        </div>
                                        `;
                                    }).join('') : '<div class="col-span-full text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300"><p class="text-slate-500 font-medium">Belum ada produk yang ditampilkan.</p></div>'}
                                </div>
                            </div>
                        </section>

                        <section id="articles" class="py-20 lg:py-24 bg-white relative">
                            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                                <div class="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                                    <div class="max-w-2xl">
                                        <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight mb-4">Tips & E-Course Gratis</h2>
                                        <p class="text-slate-500 text-lg">Dapatkan wawasan, berita, dan kelas materi gratis seputar teknologi dan bisnis digital.</p>
                                    </div>
                                    <div class="hidden md:block">
                                        <div class="w-16 h-1 bg-brand-500 rounded-full"></div>
                                    </div>
                                </div>

                                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    ${displayItems.length > 0 ? displayItems.map(item => `
                                        <article class="bg-white rounded-2xl shadow-sm hover:shadow-lg transition border border-slate-100 overflow-hidden flex flex-col relative group">
                                            ${item.type === 'course' ? `<div class="absolute top-4 right-4 bg-brand-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm z-10 uppercase flex items-center"><i class="fas fa-play mr-1"></i> Kelas Gratis</div>` : ''}
                                            ${item.image ? `<div class="h-56 overflow-hidden relative"><img src="${item.image}" class="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"></div>` : ''}
                                            <div class="p-6 flex-grow flex flex-col">
                                                <div class="flex items-center text-xs text-brand-600 font-bold mb-3 uppercase tracking-wider"><i class="${item.type === 'course' ? 'fas fa-graduation-cap' : 'far fa-clock'} mr-1.5"></i> ${item.date}</div>
                                                <h3 class="text-xl font-extrabold text-slate-800 mb-3 leading-tight group-hover:text-brand-600 transition cursor-pointer">${item.title}</h3>
                                                <p class="text-slate-500 text-sm line-clamp-3 mb-4 leading-relaxed">${item.content}</p>
                                                ${item.type === 'course' 
                                                    ? `<a href="${item.link}" target="_blank" class="mt-auto w-full bg-brand-50 hover:bg-brand-100 text-brand-700 py-2.5 rounded-xl font-bold text-sm text-center transition flex justify-center items-center"><i class="fas fa-play-circle mr-2"></i> Tonton Sekarang</a>`
                                                    : `<button class="mt-auto text-left text-brand-600 font-bold text-sm hover:text-brand-700 flex items-center">Baca Selengkapnya <i class="fas fa-arrow-right ml-1.5 text-xs"></i></button>`
                                                }
                                            </div>
                                        </article>
                                    `).join('') : '<div class="col-span-full text-center py-12 border border-dashed border-slate-200 rounded-2xl"><p class="text-slate-500 font-medium">Belum ada artikel atau kelas publik.</p></div>'}
                                </div>
                            </div>
                        </section>

                        <section id="contact" class="py-20 lg:py-24 relative overflow-hidden bg-slate-900 text-white">
                            <div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(white 1px, transparent 1px); background-size: 30px 30px;"></div>
                            
                            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                                <div class="bg-white/10 backdrop-blur-md rounded-[2.5rem] p-8 sm:p-12 border border-white/10 shadow-2xl">
                                    <div class="text-center max-w-2xl mx-auto">
                                        <div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl mx-auto mb-6"><i class="fas fa-headset text-white"></i></div>
                                        <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">Butuh Bantuan atau Pertanyaan?</h2>
                                        <p class="text-slate-300 text-lg mb-10 leading-relaxed">
                                            Tim kami selalu siap membantu Anda. Jangan ragu untuk menghubungi kami jika Anda memiliki pertanyaan mengenai produk, pembelian, atau kendala teknis.
                                        </p>
                                        <div class="flex flex-col sm:flex-row justify-center gap-4">
                                            <a href="https://wa.me/${ADMIN_WA_NUMBER}" target="_blank" class="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center transition shadow-lg shadow-emerald-500/30">
                                                <i class="fab fa-whatsapp text-xl mr-2"></i> Chat WhatsApp
                                            </a>
                                            <a href="mailto:admin@sellora.com" class="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center transition">
                                                <i class="far fa-envelope text-xl mr-2"></i> Kirim Email
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    <footer class="bg-slate-950 pt-16 pb-8 border-t border-slate-900">
                        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div class="flex flex-col md:flex-row justify-between items-center gap-6">
                                <div class="flex items-center gap-2">
                                    <div class="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 font-bold"><i class="fas fa-layer-group text-sm"></i></div>
                                    <span class="font-extrabold text-xl text-white tracking-tight">${platformSettings.name}</span>
                                </div>
                                <div class="flex space-x-6">
                                    <a href="#" class="text-slate-500 hover:text-white transition"><i class="fab fa-facebook text-lg"></i></a>
                                    <a href="#" class="text-slate-500 hover:text-white transition"><i class="fab fa-twitter text-lg"></i></a>
                                    <a href="#" class="text-slate-500 hover:text-white transition"><i class="fab fa-instagram text-lg"></i></a>
                                </div>
                            </div>
                            <div class="border-t border-slate-800 mt-8 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
                                <p class="text-slate-500 text-sm">© 2026 ${platformSettings.name}. All rights reserved.</p>
                                <div class="flex space-x-4 text-sm text-slate-500">
                                    <a href="#" class="hover:text-white transition">Privacy Policy</a>
                                    <a href="#" class="hover:text-white transition">Terms of Service</a>
                                </div>
                            </div>
                        </div>
                    </footer>
                </div>
            `;

            if (heroImages.length > 1) {
                let currentIdx = 0;
                const heroImgEl = document.getElementById('hero-slideshow-img');
                
                if(window.heroInterval) clearInterval(window.heroInterval);
                
                window.heroInterval = setInterval(() => {
                    if(!document.getElementById('hero-slideshow-img')) {
                        clearInterval(window.heroInterval);
                        return;
                    }
                    heroImgEl.style.opacity = '0';
                    setTimeout(() => {
                        currentIdx = (currentIdx + 1) % heroImages.length;
                        heroImgEl.src = heroImages[currentIdx];
                        heroImgEl.style.opacity = '1';
                    }, 500); 
                }, 3500); 
            }
        }

        function renderLogin(container) {
            container.innerHTML = `
                <div class="flex h-screen w-full font-sans items-center justify-center p-4 sm:p-8 overflow-y-auto bg-gray-100">
                    <div class="w-full max-w-4xl bg-white shadow-2xl flex flex-col md:flex-row overflow-hidden my-auto" style="border-radius: 2rem; min-height: 550px;">
                        <div class="w-full md:w-1/2 flex flex-col justify-center p-8 sm:p-12 bg-white relative z-10">
                            <div class="max-w-sm w-full mx-auto">
                                <button onclick="navigate('landing')" class="text-slate-400 hover:text-brand-600 mb-6 flex items-center text-sm font-bold transition"><i class="fas fa-arrow-left mr-2"></i> Kembali ke Beranda</button>
                                <h2 class="text-3xl font-extrabold text-gray-800 mb-2 tracking-tight">Welcome Back</h2>
                                <p class="text-gray-500 text-sm mb-8 font-medium">Please login to your account.</p>

                                <form id="loginForm" class="space-y-4">
                                    <div class="relative">
                                        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><i class="far fa-user text-gray-400"></i></div>
                                        <input type="email" id="log_email" class="w-full pl-11 pr-4 py-3.5 bg-gray-50 border-transparent rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all text-gray-800 placeholder-gray-400 font-medium" placeholder="Email Address" required>
                                    </div>
                                    <div class="relative">
                                        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><i class="fas fa-lock text-gray-400"></i></div>
                                        <input type="password" id="log_password" class="w-full pl-11 pr-4 py-3.5 bg-gray-50 border-transparent rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all text-gray-800 placeholder-gray-400 font-medium" placeholder="Password" required>
                                    </div>

                                    <div class="flex items-center pt-1 pb-2">
                                        <input id="remember_me" type="checkbox" class="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 rounded cursor-pointer transition">
                                        <label for="remember_me" class="ml-2 block text-sm text-gray-500 cursor-pointer font-medium">Remember Me</label>
                                    </div>

                                    <div class="pt-2">
                                        <button type="submit" class="w-full bg-brand-600 text-white rounded-xl py-3.5 text-sm font-bold shadow-md hover:bg-brand-700 transition-all text-center flex justify-center items-center">
                                            <i class="fas fa-sign-in-alt mr-2"></i> Login Now
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div class="hidden md:!flex w-1/2 relative items-center justify-center p-12 overflow-hidden" style="background-color: var(--brand-500);">
                            <div class="absolute inset-0 opacity-20">
                                <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="w-full h-full text-white fill-current"><path d="M0 100 C 20 0 50 0 100 100 Z"></path><path d="M0 50 C 30 100 70 0 100 50 Z" opacity="0.5"></path></svg>
                            </div>
                            <div class="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                            <div class="absolute bottom-10 left-10 w-48 h-48 rounded-full blur-2xl" style="background-color: var(--brand-800); opacity: 0.4;"></div>
                            <div class="relative z-10 w-full max-w-[340px] rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/20 p-2.5 shadow-2xl transform transition-transform hover:scale-105 duration-500">
                                <div class="w-full h-[420px] rounded-[1.5rem] overflow-hidden relative bg-brand-800 group bg-white">
                                    <img src="${platformSettings.loginImage || 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg'}" onerror="this.src='https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg';" alt="Login Graphic" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 z-10">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            document.getElementById('loginForm').addEventListener('submit', async (e) => {
                e.preventDefault();
                const res = await fetchAPI('login', { email: document.getElementById('log_email').value, password: document.getElementById('log_password').value });
                if (res.status === 'success') { 
                    currentUser = res.data; 
                    const rememberMe = document.getElementById('remember_me').checked;
                    if (rememberMe) localStorage.setItem('sellora_user', JSON.stringify(currentUser));
                    else sessionStorage.setItem('sellora_user', JSON.stringify(currentUser));
                    showToast('Login berhasil!'); 
                    navigate(currentUser.role === 'admin' ? 'admin_dashboard' : 'member_dashboard'); 
                }
            });
        }

        // --- VIEWS ADMIN ---
        async function renderAdmin(container, activeMenu) {
            const data = await fetchAPI('getAdminData');
            const db = data.data;

            const sidebarHtml = `
                <div id="sidebar-overlay" class="fixed inset-0 bg-black/50 z-40 hidden lg:hidden backdrop-blur-sm transition-opacity" onclick="toggleSidebar()"></div>
                <div id="sidebar" class="w-72 bg-gray-900 text-white flex-shrink-0 flex flex-col fixed lg:static inset-y-0 left-0 transform -translate-x-full lg:translate-x-0 transition-transform duration-300 z-50 shadow-2xl lg:shadow-none">
                    <div class="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-950">
                        <span class="text-2xl font-bold tracking-wide truncate"><i class="fas fa-layer-group text-brand-500 mr-2"></i> ${platformSettings.name}</span>
                        <button onclick="toggleSidebar()" class="lg:hidden text-gray-400 hover:text-white p-2"><i class="fas fa-times text-xl"></i></button>
                    </div>
                    <nav class="flex-1 p-4 space-y-1.5 overflow-y-auto">
                        <p class="px-3 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 mt-4">Menu Utama</p>
                        <a href="#" onclick="navigate('admin_dashboard'); toggleSidebar();" class="flex items-center p-3 rounded-xl hover:bg-gray-800 transition-colors ${activeMenu==='dashboard'?'bg-brand-600 text-white shadow-md':'text-gray-300'}"><i class="fas fa-home w-6 text-center mr-3"></i> Dashboard</a>
                        <a href="#" onclick="navigate('admin_media'); toggleSidebar();" class="flex items-center p-3 rounded-xl hover:bg-gray-800 transition-colors ${activeMenu==='media'?'bg-teal-600 text-white shadow-md':'text-gray-300'}"><i class="fas fa-photo-video w-6 text-center mr-3"></i> Media Library</a>
                        <a href="#" onclick="navigate('admin_information'); toggleSidebar();" class="flex items-center p-3 rounded-xl hover:bg-gray-800 transition-colors ${activeMenu==='information'?'bg-cyan-600 text-white shadow-md':'text-gray-300'}"><i class="fas fa-bullhorn w-6 text-center mr-3"></i> Informasi</a>
                        
                        <p class="px-3 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 mt-6">Manajemen</p>
                        <a href="#" onclick="navigate('admin_users'); toggleSidebar();" class="flex items-center p-3 rounded-xl hover:bg-gray-800 transition-colors ${activeMenu==='users'?'bg-brand-600 text-white shadow-md':'text-gray-300'}"><i class="fas fa-users w-6 text-center mr-3"></i> Kelola Member</a>
                        <a href="#" onclick="navigate('admin_products'); toggleSidebar();" class="flex items-center p-3 rounded-xl hover:bg-gray-800 transition-colors ${activeMenu==='products'?'bg-emerald-600 text-white shadow-md':'text-gray-300'}"><i class="fas fa-store w-6 text-center mr-3"></i> Produk</a>
                        <a href="#" onclick="navigate('admin_courses'); toggleSidebar();" class="flex items-center p-3 rounded-xl hover:bg-gray-800 transition-colors ${activeMenu==='courses'?'bg-indigo-600 text-white shadow-md':'text-gray-300'}"><i class="fas fa-graduation-cap w-6 text-center mr-3"></i> E-Courses</a>
                        
                        <p class="px-3 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 mt-6">Marketing Tools</p>
                        <a href="#" onclick="navigate('admin_wablast'); toggleSidebar();" class="flex items-center p-3 rounded-xl hover:bg-gray-800 transition-colors ${activeMenu==='wablast'?'bg-green-600 text-white shadow-md':'text-gray-300'}"><i class="fab fa-whatsapp w-6 text-center mr-3 text-lg"></i> WA Blast</a>
                        <a href="#" onclick="navigate('admin_emailmarketing'); toggleSidebar();" class="flex items-center p-3 rounded-xl hover:bg-gray-800 transition-colors ${activeMenu==='emailmarketing'?'bg-orange-600 text-white shadow-md':'text-gray-300'}"><i class="fas fa-envelope-open-text w-6 text-center mr-3 text-sm"></i> Email Blast</a>

                        <p class="px-3 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 mt-6">Sistem</p>
                        <a href="#" onclick="navigate('admin_settings'); toggleSidebar();" class="flex items-center p-3 rounded-xl hover:bg-gray-800 transition-colors ${activeMenu==='settings'?'bg-gray-700 text-white shadow-md':'text-gray-300'}"><i class="fas fa-cog w-6 text-center mr-3"></i> Pengaturan</a>
                    </nav>
                    <div class="p-4 border-t border-gray-800 flex justify-between gap-2">
                        <button onclick="fetchAPI('getAdminData', {}, true).then(()=>navigate('admin_${activeMenu}'))" class="flex-1 p-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-xl transition-colors font-medium flex justify-center items-center" title="Refresh Data (Sync dengan Server)"><i class="fas fa-sync-alt"></i></button>
                        <button onclick="logout()" class="flex-1 p-3 text-red-400 hover:bg-gray-800 hover:text-red-300 rounded-xl transition-colors font-medium flex justify-center items-center" title="Logout"><i class="fas fa-sign-out-alt"></i></button>
                    </div>
                </div>
            `;

            let content = '';
            if (activeMenu === 'dashboard') {
                const productAccessCount = (db.userAccess || []).filter(a => a.type === 'product').length;
                const courseAccessCount = (db.userAccess || []).filter(a => a.type === 'course').length;
                const totalAccess = productAccessCount + courseAccessCount;
                const prodPct = totalAccess === 0 ? 0 : Math.round((productAccessCount / totalAccess) * 100);
                const coursePct = totalAccess === 0 ? 0 : Math.round((courseAccessCount / totalAccess) * 100);

                content = `
                    <div class="mb-6">
                        <h2 class="text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">Dashboard Statistik</h2>
                        <p class="text-gray-600 mt-1">Selamat datang kembali di panel kontrol, <span class="font-bold">${String(currentUser.name || '')}</span></p>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                            <div class="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex justify-center items-center text-2xl mr-4"><i class="fas fa-users"></i></div>
                            <div>
                                <h3 class="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Member</h3>
                                <p class="text-3xl font-extrabold text-gray-800">${(db.users || []).filter(u=>u.role==='member').length}</p>
                            </div>
                        </div>
                        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                            <div class="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex justify-center items-center text-2xl mr-4"><i class="fas fa-box-open"></i></div>
                            <div>
                                <h3 class="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Produk</h3>
                                <p class="text-3xl font-extrabold text-gray-800">${(db.products || []).length}</p>
                            </div>
                        </div>
                        <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                            <div class="w-14 h-14 rounded-full bg-indigo-100 text-indigo-600 flex justify-center items-center text-2xl mr-4"><i class="fas fa-graduation-cap"></i></div>
                            <div>
                                <h3 class="text-gray-500 text-xs font-bold uppercase tracking-wider">Total E-Courses</h3>
                                <p class="text-3xl font-extrabold text-gray-800">${(db.courses || []).length}</p>
                            </div>
                        </div>
                    </div>

                    <div class="mt-8 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h3 class="text-lg font-bold text-gray-800 mb-6 flex items-center"><i class="fas fa-chart-pie text-brand-500 mr-2"></i> Analytics Aktivitas Member</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="flex items-center p-5 bg-emerald-50 rounded-xl border border-emerald-100 relative overflow-hidden transition hover:shadow-md">
                                <div class="absolute -right-4 -bottom-4 opacity-10"><i class="fas fa-shopping-bag text-8xl text-emerald-500"></i></div>
                                <div class="w-16 h-16 bg-emerald-200 text-emerald-600 rounded-full flex justify-center items-center text-2xl font-bold z-10 shadow-inner mr-5 flex-shrink-0"><i class="fas fa-box-open"></i></div>
                                <div class="z-10 flex-grow">
                                    <p class="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">Aktivasi Produk</p>
                                    <h4 class="text-3xl font-extrabold text-emerald-800">${productAccessCount} <span class="text-sm font-medium text-emerald-600">Akses</span></h4>
                                    <div class="mt-2.5 w-full bg-emerald-200 rounded-full h-2"><div class="bg-emerald-500 h-2 rounded-full" style="width: ${prodPct}%"></div></div>
                                    <p class="text-[10px] text-emerald-600 mt-1.5 font-bold text-right">${prodPct}% dari total aktivitas</p>
                                </div>
                            </div>
                            <div class="flex items-center p-5 bg-indigo-50 rounded-xl border border-indigo-100 relative overflow-hidden transition hover:shadow-md">
                                <div class="absolute -right-4 -bottom-4 opacity-10"><i class="fas fa-graduation-cap text-8xl text-indigo-500"></i></div>
                                <div class="w-16 h-16 bg-indigo-200 text-indigo-600 rounded-full flex justify-center items-center text-2xl font-bold z-10 shadow-inner mr-5 flex-shrink-0"><i class="fas fa-play-circle"></i></div>
                                <div class="z-10 flex-grow">
                                    <p class="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">Aktivasi Kelas</p>
                                    <h4 class="text-3xl font-extrabold text-indigo-800">${courseAccessCount} <span class="text-sm font-medium text-indigo-600">Akses</span></h4>
                                    <div class="mt-2.5 w-full bg-indigo-200 rounded-full h-2"><div class="bg-indigo-500 h-2 rounded-full" style="width: ${coursePct}%"></div></div>
                                    <p class="text-[10px] text-indigo-600 mt-1.5 font-bold text-right">${coursePct}% dari total aktivitas</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            } else if (activeMenu === 'settings') {
                content = `
                    <div class="bg-gray-800 text-white rounded-2xl p-6 sm:p-8 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-lg relative overflow-hidden">
                        <div class="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4"><i class="fas fa-cog text-9xl"></i></div>
                        <div class="mb-4 sm:mb-0 relative z-10">
                            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">Pengaturan Platform</h2>
                            <p class="text-gray-400 mt-2 text-sm sm:text-base max-w-xl">Konfigurasi lisensi, nama, dan tampilan login aplikasi Anda di sini.</p>
                        </div>
                    </div>

                    <div class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 border border-gray-100 ${localStorage.getItem('sellora_app_activated') === 'true' ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-amber-500'} relative overflow-hidden">
                        <div class="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -z-10"></div>
                        <h3 class="text-xl font-bold text-gray-800 mb-4 border-b border-gray-100 pb-4 flex items-center">
                            <div class="w-8 h-8 rounded-full ${localStorage.getItem('sellora_app_activated') === 'true' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'} flex items-center justify-center mr-3"><i class="fas ${localStorage.getItem('sellora_app_activated') === 'true' ? 'fa-shield-check' : 'fa-lock'} text-sm"></i></div> Status Kunci Lisensi
                        </h3>
                        
                        ${localStorage.getItem('sellora_app_activated') === 'true' ? `
                            <div class="p-4 bg-green-50 text-green-700 rounded-xl font-bold text-sm border border-green-200 flex items-center mb-5"><i class="fas fa-check-circle mr-2 text-lg"></i> Aplikasi telah diaktivasi sepenuhnya. Semua fitur premium terbuka!</div>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Email Pembelian</label><input type="email" value="${String(currentUser.email || '')}" class="w-full bg-gray-100 border border-gray-200 p-3.5 rounded-xl text-gray-500 cursor-not-allowed font-medium" disabled></div>
                                <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">PIN Lisensi Aktif</label><input type="text" value="${localStorage.getItem('sellora_license_pin') || 'TERDAFTAR'}" class="w-full bg-gray-100 border border-gray-200 p-3.5 rounded-xl text-gray-500 cursor-not-allowed font-mono tracking-widest text-lg uppercase" disabled></div>
                            </div>
                        ` : `
                            <div class="p-4 bg-amber-50 text-amber-800 rounded-xl text-sm border border-amber-200 mb-6 leading-relaxed flex items-start">
                                <i class="fas fa-info-circle mr-3 mt-0.5 text-amber-500 text-lg"></i>
                                <div>
                                    <b>PENTING:</b> Beberapa fitur premium (Produk, E-Course, Media Library, Broadcast) masih terkunci. <br>
                                    Silakan masukkan <b>PIN Lisensi</b> yang Anda dapatkan setelah mengisi formulir klaim.
                                </div>
                            </div>
                            <form id="activationForm" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Email Pembelian</label><input type="email" id="act_email" value="${String(currentUser.email || '')}" class="w-full bg-gray-100 border border-gray-200 p-3.5 rounded-xl text-gray-500 cursor-not-allowed font-medium" readonly required></div>
                                <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">PIN Lisensi</label><input type="text" id="act_key" class="w-full bg-gray-50 border border-gray-200 p-3.5 rounded-xl focus:ring-2 focus:ring-amber-500 font-mono tracking-widest text-lg uppercase" placeholder="XXXX-XXXX" required></div>
                                <button type="submit" id="btnValidate" class="bg-amber-500 text-white py-3.5 rounded-xl md:col-span-2 font-bold hover:bg-amber-600 transition shadow-md flex justify-center items-center"><i class="fas fa-unlock-alt mr-2"></i> Sinkronisasi & Buka Fitur</button>
                            </form>
                        `}
                    </div>

                    <div class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 border border-gray-100">
                        <form id="settingsGeneralForm">
                            <h3 class="text-xl font-bold text-gray-800 mb-4 border-b border-gray-100 pb-4 flex items-center">
                                <div class="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center mr-3"><i class="fas fa-id-card text-sm"></i></div> Identitas Platform
                            </h3>
                            <div class="mb-6">
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Nama Platform</label>
                                <input type="text" id="set_platform_name" value="${platformSettings.name}" class="w-full max-w-md bg-gray-50 border border-gray-200 p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition text-gray-800 font-bold" required>
                            </div>

                            <h3 class="text-xl font-bold text-gray-800 mb-4 border-b border-gray-100 pb-4 flex items-center mt-8">
                                <div class="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center mr-3"><i class="fas fa-image text-sm"></i></div> Tampilan Login & Register
                            </h3>
                            <div class="mb-8">
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">URL Gambar Login/Hero</label>
                                <div class="flex gap-2">
                                    <input type="url" id="set_login_image" value="${platformSettings.loginImage}" class="w-full bg-gray-50 border border-gray-200 p-3.5 rounded-xl focus:ring-2 focus:ring-brand-500 text-gray-800 font-medium" required>
                                    <button type="button" onclick="openMediaPicker('set_login_image')" class="bg-brand-50 text-brand-700 px-5 py-3.5 rounded-xl hover:bg-brand-100 font-bold border border-brand-200 shadow-sm transition"><i class="fas fa-folder-open"></i></button>
                                </div>
                                <p class="text-xs text-gray-500 mt-2">Gunakan URL atau pilih gambar dari Library. (Catatan: Gambar dari beberapa website mungkin diblokir sistem keamanan mereka).</p>
                            </div>

                            <h3 class="text-xl font-bold text-gray-800 mb-4 border-b border-gray-100 pb-4 flex items-center mt-8">
                                <div class="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center mr-3"><i class="fas fa-plug text-sm"></i></div> Integrasi Sistem & API
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
                                <div class="md:col-span-2">
                                    <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">URL Web Utama (Untuk Link Login di Email)</label>
                                    <input type="url" id="set_web_login_url" value="${platformSettings.webLoginUrl || ''}" class="w-full bg-gray-50 border border-gray-200 p-3.5 rounded-xl focus:ring-2 focus:ring-brand-500 text-gray-800 font-medium" placeholder="https://domainanda.com">
                                </div>
                                <div>
                                    <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Token API Fonnte (WhatsApp)</label>
                                    <input type="text" id="set_fonnte_token" value="${platformSettings.fonnteToken || ''}" class="w-full bg-gray-50 border border-gray-200 p-3.5 rounded-xl focus:ring-2 focus:ring-brand-500 text-gray-800 font-medium" placeholder="Masukkan Token Fonnte">
                                </div>
                                <div class="flex items-center mt-6">
                                    <label class="relative inline-flex items-center cursor-pointer">
                                      <input type="checkbox" id="set_fonnte_status" class="sr-only peer" ${platformSettings.fonnteStatus === 'on' ? 'checked' : ''}>
                                      <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                      <span class="ml-3 text-sm font-bold text-gray-700">Aktifkan Pengiriman WhatsApp</span>
                                    </label>
                                </div>
                            </div>

                            <button type="submit" class="bg-brand-600 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-brand-700 transition shadow-md w-full sm:w-auto flex items-center justify-center">
                                <i class="fas fa-save mr-2"></i> Simpan Pengaturan
                            </button>
                        </form>
                    </div>

                    <div class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 border border-gray-100">
                        <h3 class="text-xl font-bold text-gray-800 mb-6 border-b border-gray-100 pb-4 flex items-center">
                            <div class="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center mr-3"><i class="fas fa-palette text-sm"></i></div> Tema Warna
                        </h3>
                        <p class="text-sm text-gray-500 mb-6">Pilih palet warna yang akan digunakan pada seluruh antarmuka (Login, Navigasi, Area Member).</p>
                        
                        <div class="grid grid-cols-2 sm:grid-cols-5 gap-4">
                            ${Object.keys(colorPalettes).map(t => `
                                <button onclick="changeTheme('${t}')" class="relative p-5 rounded-2xl border-2 transition-all ${platformSettings.theme === t ? 'border-brand-500 shadow-md ring-4 ring-brand-50 bg-white' : 'border-gray-100 hover:border-gray-300 bg-gray-50 hover:bg-white'} flex flex-col items-center gap-3 group focus:outline-none">
                                    <div class="w-14 h-14 rounded-full shadow-inner flex items-center justify-center transition-transform group-hover:scale-110" style="background-color: ${colorPalettes[t][600]};">
                                        ${platformSettings.theme === t ? '<i class="fas fa-check text-white text-xl"></i>' : ''}
                                    </div>
                                    <span class="font-bold text-gray-700 text-sm capitalize">${t}</span>
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 border border-gray-100">
                        <form id="adminProfileForm">
                            <h3 class="text-xl font-bold text-gray-800 mb-4 border-b border-gray-100 pb-4 flex items-center">
                                <div class="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center mr-3"><i class="fas fa-user-shield text-sm"></i></div> Profil Administrator
                            </h3>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                                <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Nama Lengkap</label><input type="text" id="adm_name" value="${String(currentUser.name || '')}" class="w-full bg-gray-50 border border-gray-200 p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-gray-800 font-bold" required></div>
                                <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Email (Tidak bisa diubah)</label><input type="email" value="${String(currentUser.email || '')}" class="w-full bg-gray-100 border border-gray-200 p-3.5 rounded-xl text-gray-500 cursor-not-allowed" disabled></div>
                                <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Nomor HP</label><input type="tel" id="adm_phone" value="${String(currentUser.phone || '')}" class="w-full bg-gray-50 border border-gray-200 p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-gray-800"></div>
                                <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Password Baru (Kosongkan jika tidak diubah)</label><input type="password" id="adm_password" class="w-full bg-gray-50 border border-gray-200 p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-gray-800" placeholder="••••••••"></div>
                            </div>
                            <button type="submit" class="bg-brand-600 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-brand-700 transition shadow-md w-full sm:w-auto flex items-center justify-center">
                                <i class="fas fa-save mr-2"></i> Update Profil
                            </button>
                        </form>
                    </div>
                `;
            } else if (activeMenu === 'media') {
                content = `
                    <div class="bg-teal-600 text-white rounded-2xl p-6 sm:p-8 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-lg relative overflow-hidden">
                        <div class="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4"><i class="fas fa-photo-video text-9xl"></i></div>
                        <div class="mb-4 sm:mb-0 relative z-10">
                            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">Media Library</h2>
                            <p class="text-teal-100 mt-2 text-sm sm:text-base max-w-xl">Pusat penyimpanan URL gambar dan berkas.</p>
                        </div>
                        <button onclick="document.getElementById('addMediaFormContainer').classList.toggle('hidden')" class="relative z-10 w-full sm:w-auto bg-white text-teal-600 px-6 py-3 rounded-xl font-bold hover:bg-teal-50 transition shadow-md flex items-center justify-center text-sm">
                            <i class="fas fa-plus mr-2"></i> Tambah Media
                        </button>
                    </div>

                    <div id="addMediaFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100">
                        <div class="flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold text-gray-800">Tambah Media Baru</h3>
                            <button type="button" onclick="document.getElementById('addMediaFormContainer').classList.add('hidden')" class="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 w-8 h-8 rounded-full transition flex justify-center items-center"><i class="fas fa-times"></i></button>
                        </div>

                        <div class="flex flex-wrap gap-2 mb-6 border-b border-gray-100 pb-2">
                            <button type="button" id="tab_url" class="px-5 py-2.5 bg-teal-50 text-teal-700 rounded-lg font-bold transition text-sm" onclick="switchMediaTab('url')"><i class="fas fa-link mr-2"></i> URL Publik</button>
                            <button type="button" id="tab_upload" class="px-5 py-2.5 text-gray-500 hover:bg-gray-50 rounded-lg font-bold transition flex items-center text-sm" onclick="switchMediaTab('upload')"><i class="fab fa-google-drive mr-2"></i> Upload File</button>
                        </div>

                        <form id="addMediaForm" class="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <input type="hidden" id="amed_mode" value="url">
                            <div class="md:col-span-2">
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Nama / Label Media</label>
                                <input type="text" id="amed_name" placeholder="Misal: Logo Utama" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition" required>
                            </div>
                            <div id="div_url" class="md:col-span-2">
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">URL Publik Media</label>
                                <input type="url" id="amed_url" placeholder="https://..." class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition">
                            </div>
                            <div id="div_upload" class="md:col-span-2 hidden">
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Pilih File (Maks 5MB)</label>
                                <input type="file" id="amed_file" class="w-full border border-gray-200 p-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-teal-100 file:text-teal-700 hover:file:bg-teal-200 cursor-pointer transition">
                            </div>
                            <button type="submit" class="bg-teal-600 text-white py-3.5 rounded-xl md:col-span-2 hover:bg-teal-700 transition shadow-md font-bold mt-2">Simpan ke Library</button>
                        </form>
                    </div>

                    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
                        ${db.mediaLibrary && db.mediaLibrary.length > 0 ? db.mediaLibrary.map(m => `
                            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group relative">
                                <button onclick="deleteMedia('${m.id}')" class="absolute top-2 right-2 bg-red-500 text-white w-7 h-7 rounded-full flex justify-center items-center text-xs opacity-0 group-hover:opacity-100 transition shadow-md hover:bg-red-600 z-10"><i class="fas fa-trash-alt"></i></button>
                                <div class="h-32 bg-gray-100 flex items-center justify-center overflow-hidden border-b border-gray-50">
                                    ${m.type === 'image' ? `<img src="${String(m.url || '')}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" onerror="this.src='https://via.placeholder.com/300x200?text=Invalid'">` : `<div class="text-gray-300 text-5xl transition-transform duration-500 group-hover:scale-110 group-hover:text-teal-400"><i class="fas fa-file-alt"></i></div>`}
                                </div>
                                <div class="p-4 flex-grow flex flex-col justify-between">
                                    <div class="mb-3">
                                        <p class="text-[10px] text-gray-400 mb-1 font-semibold uppercase tracking-wider">${m.date}</p>
                                        <h4 class="text-sm font-bold text-gray-800 line-clamp-2 leading-tight">${m.name}</h4>
                                    </div>
                                    <button onclick="copyToClipboard('${String(m.url || '')}')" class="w-full bg-gray-50 border border-gray-200 text-gray-700 text-xs py-2 rounded-lg hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 transition font-bold"><i class="far fa-copy mr-1.5"></i> Salin URL</button>
                                </div>
                            </div>
                        `).join('') : '<div class="col-span-full py-12 text-center text-gray-400"><p class="font-medium">Media Library masih kosong.</p></div>'}
                    </div>
                `;
            } else if (activeMenu === 'information') {
                content = `
                    <div class="bg-cyan-600 text-white rounded-2xl p-6 sm:p-8 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-lg relative overflow-hidden">
                        <div class="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4"><i class="fas fa-bullhorn text-9xl"></i></div>
                        <div class="mb-4 sm:mb-0 relative z-10">
                            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">Pusat Informasi</h2>
                            <p class="text-cyan-100 mt-2 text-sm sm:text-base max-w-xl">Kelola papan pengumuman yang akan dilihat oleh seluruh member.</p>
                        </div>
                        <button onclick="document.getElementById('addInfoFormContainer').classList.toggle('hidden')" class="relative z-10 w-full sm:w-auto bg-white text-cyan-600 px-6 py-3 rounded-xl font-bold hover:bg-cyan-50 transition shadow-md flex items-center justify-center text-sm">
                            <i class="fas fa-plus mr-2"></i> Tambah Info
                        </button>
                    </div>

                    <div id="addInfoFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100">
                        <div class="flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold text-gray-800">Tambah Informasi Baru</h3>
                            <button type="button" onclick="document.getElementById('addInfoFormContainer').classList.add('hidden')" class="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 w-8 h-8 rounded-full transition flex justify-center items-center"><i class="fas fa-times"></i></button>
                        </div>
                        <form id="addInfoForm" class="grid grid-cols-1 gap-5">
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Judul</label><input type="text" id="ai_title" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-cyan-500" required></div>
                            <div>
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">URL Gambar</label>
                                <div class="flex gap-2">
                                    <input type="url" id="ai_image" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-cyan-500 flex-grow">
                                    <button type="button" onclick="openMediaPicker('ai_image')" class="bg-gray-100 text-gray-700 px-5 py-3 rounded-xl hover:bg-gray-200 font-bold border border-gray-200"><i class="fas fa-folder-open"></i></button>
                                </div>
                            </div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Konten</label><textarea id="ai_content" rows="5" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-cyan-500" required></textarea></div>
                            <div class="flex items-center pt-2">
                                <input type="checkbox" id="ai_public" class="w-4 h-4 text-cyan-600 border-gray-300 rounded focus:ring-cyan-500 cursor-pointer">
                                <label for="ai_public" class="ml-2 block text-sm font-bold text-gray-700 cursor-pointer">Tampilkan di Landing Page (Publik)</label>
                            </div>
                            <button type="submit" class="bg-cyan-600 text-white py-3.5 rounded-xl hover:bg-cyan-700 transition font-bold mt-2">Publikasikan</button>
                        </form>
                    </div>

                    <div id="editInfoFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100 border-l-4 border-l-cyan-500">
                        <div class="flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold text-gray-800">Edit Informasi</h3>
                            <button type="button" onclick="document.getElementById('editInfoFormContainer').classList.add('hidden')" class="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 w-8 h-8 rounded-full transition flex justify-center items-center"><i class="fas fa-times"></i></button>
                        </div>
                        <form id="editInfoForm" class="grid grid-cols-1 gap-5">
                            <input type="hidden" id="ei_id">
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Judul</label><input type="text" id="ei_title" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-cyan-500" required></div>
                            <div>
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">URL Gambar</label>
                                <div class="flex gap-2">
                                    <input type="url" id="ei_image" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-cyan-500 flex-grow">
                                    <button type="button" onclick="openMediaPicker('ei_image')" class="bg-gray-100 text-gray-700 px-5 py-3 rounded-xl hover:bg-gray-200 font-bold border border-gray-200"><i class="fas fa-folder-open"></i></button>
                                </div>
                            </div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Konten</label><textarea id="ei_content" rows="5" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-cyan-500" required></textarea></div>
                            <div class="flex items-center pt-2">
                                <input type="checkbox" id="ei_public" class="w-4 h-4 text-cyan-600 border-gray-300 rounded focus:ring-cyan-500 cursor-pointer">
                                <label for="ei_public" class="ml-2 block text-sm font-bold text-gray-700 cursor-pointer">Tampilkan di Landing Page (Publik)</label>
                            </div>
                            <button type="submit" class="bg-cyan-600 text-white py-3.5 rounded-xl hover:bg-cyan-700 transition font-bold mt-2">Simpan Perubahan</button>
                        </form>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        ${(db.announcements || []).length > 0 ? db.announcements.map(a => `
                            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col group relative">
                                ${a.is_public === 'true' || a.is_public === true ? `<div class="absolute top-3 right-3 bg-white text-cyan-600 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm z-10 uppercase flex items-center border border-cyan-100"><i class="fas fa-globe-asia mr-1"></i> Publik</div>` : ''}
                                ${a.image ? `<div class="h-48 overflow-hidden"><img src="${String(a.image)}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"></div>` : `<div class="w-full h-40 bg-gray-50 flex justify-center items-center text-gray-300"><i class="fas fa-bullhorn text-5xl"></i></div>`}
                                <div class="p-6 flex-grow flex flex-col">
                                    <div class="text-[10px] text-cyan-600 mb-2 font-bold uppercase tracking-widest bg-cyan-50 w-max px-2.5 py-1 rounded"><i class="far fa-calendar-alt mr-1"></i> ${a.date}</div>
                                    <h4 class="font-bold text-xl text-gray-800 mb-3 leading-tight">${a.title}</h4>
                                    <p class="text-sm text-gray-500 line-clamp-3 mb-6 flex-grow leading-relaxed">${a.content}</p>
                                    <div class="flex space-x-3 mt-auto border-t border-gray-100 pt-4">
                                        <button onclick="editInfo('${a.id}', '${String(a.title || '').replace(/'/g, "\\'")}', '${String(a.image || '')}', '${String(a.content || '').replace(/'/g, "\\'").replace(/\n/g, '\\n')}', '${a.is_public || 'false'}')" class="flex-1 text-center bg-gray-50 text-cyan-600 py-2 rounded-xl hover:bg-cyan-50 border border-gray-200 hover:border-cyan-200 text-sm font-bold"><i class="fas fa-edit"></i> Edit</button>
                                        <button onclick="deleteInfo('${a.id}')" class="flex-1 text-center bg-gray-50 text-red-600 py-2 rounded-xl hover:bg-red-50 border border-gray-200 hover:border-red-200 text-sm font-bold"><i class="fas fa-trash-alt"></i> Hapus</button>
                                    </div>
                                </div>
                            </div>
                        `).join('') : '<div class="col-span-full py-12 text-center text-gray-400"><p class="font-medium">Belum ada informasi terbaru.</p></div>'}
                    </div>
                `;
            } else if (activeMenu === 'users') {
                content = `
                    <div class="bg-brand-600 text-white rounded-2xl p-6 sm:p-8 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-lg relative overflow-hidden">
                        <div class="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4"><i class="fas fa-users text-9xl"></i></div>
                        <div class="mb-4 sm:mb-0 relative z-10">
                            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">Kelola Member</h2>
                            <p class="text-brand-100 mt-2 text-sm sm:text-base max-w-xl">Atur data peserta dan tambah member manual.</p>
                        </div>
                        <button onclick="document.getElementById('addMemberFormContainer').classList.toggle('hidden')" class="relative z-10 w-full sm:w-auto bg-white text-brand-600 px-6 py-3 rounded-xl font-bold hover:bg-brand-50 transition shadow-md flex items-center justify-center text-sm">
                            <i class="fas fa-user-plus mr-2"></i> Tambah Member
                        </button>
                    </div>

                    <div id="addMemberFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100">
                        <div class="flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold text-gray-800">Tambah Member Baru</h3>
                            <button type="button" onclick="document.getElementById('addMemberFormContainer').classList.add('hidden')" class="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 w-8 h-8 rounded-full transition flex justify-center items-center"><i class="fas fa-times"></i></button>
                        </div>
                        <form id="addMemberForm" class="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nama Lengkap</label><input type="text" id="am_name" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-brand-500" required></div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Email</label><input type="email" id="am_email" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-brand-500" required></div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nomor HP</label><input type="tel" id="am_phone" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-brand-500" required></div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Password Awal</label><input type="password" id="am_password" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-brand-500" required></div>
                            <button type="submit" class="bg-brand-600 text-white py-3.5 rounded-xl md:col-span-2 hover:bg-brand-700 font-bold mt-2">Simpan Member</button>
                        </form>
                    </div>

                    <div id="editUserFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100 border-l-4 border-l-brand-500">
                        <div class="flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold text-gray-800">Edit Member</h3>
                            <button type="button" onclick="document.getElementById('editUserFormContainer').classList.add('hidden')" class="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 w-8 h-8 rounded-full transition flex justify-center items-center"><i class="fas fa-times"></i></button>
                        </div>
                        <form id="editUserForm" class="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <input type="hidden" id="eu_id">
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nama Lengkap</label><input type="text" id="eu_name" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-brand-500" required></div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Email</label><input type="email" id="eu_email" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-brand-500" required></div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nomor HP</label><input type="text" id="eu_phone" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-brand-500" required></div>
                            <button type="submit" class="bg-brand-600 text-white py-3.5 rounded-xl md:col-span-3 hover:bg-brand-700 font-bold mt-2">Simpan Perubahan</button>
                        </form>
                    </div>

                    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="min-w-full divide-y divide-gray-200">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Nama Peserta</th>
                                        <th class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Kontak</th>
                                        <th class="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase">Status</th>
                                        <th class="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase">Tindakan</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white divide-y divide-gray-100">
                                    ${(db.users || []).filter(u=>u.role==='member').map(u => `
                                        <tr class="hover:bg-brand-50/50 transition ${u.status === 'inactive' ? 'opacity-80' : ''}">
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="flex items-center">
                                                    <div class="h-10 w-10 flex-shrink-0 rounded-full ${u.status === 'inactive' ? 'bg-gray-200 text-gray-500' : 'bg-brand-100 text-brand-600'} flex items-center justify-center font-bold text-lg">${String(u.name || '-').charAt(0).toUpperCase()}</div>
                                                    <div class="ml-4">
                                                        <div class="text-sm font-bold ${u.status === 'inactive' ? 'text-gray-500 line-through' : 'text-gray-900'}">${u.name}</div>
                                                        <div class="text-xs text-gray-500 mt-0.5">ID: ${u.id.substring(0, 8)}...</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <div class="text-sm text-gray-700 flex items-center mb-1"><i class="fas fa-envelope text-gray-400 w-5"></i> ${u.email || '-'}</div>
                                                <div class="text-sm text-gray-700 flex items-center"><i class="fab fa-whatsapp text-gray-400 w-5"></i> ${u.phone || '-'}</div>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap">
                                                <span class="px-3 py-1 inline-flex text-[10px] uppercase font-bold rounded-lg ${u.status !== 'inactive' ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'}">
                                                    ${u.status !== 'inactive' ? 'Aktif' : 'Nonaktif'}
                                                </span>
                                            </td>
                                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <div class="flex justify-end space-x-2">
                                                    <button onclick="toggleUserStatus('${u.id}', '${u.status !== 'inactive' ? 'inactive' : 'active'}')" class="${u.status !== 'inactive' ? 'text-orange-600 bg-orange-50 border-orange-200' : 'text-green-600 bg-green-50 border-green-200'} w-8 h-8 rounded-lg border flex items-center justify-center"><i class="fas fa-${u.status !== 'inactive' ? 'ban' : 'check'} text-xs"></i></button>
                                                    <button onclick="editUser('${u.id}', '${String(u.name || '').replace(/'/g, "\\'")}', '${String(u.email || '')}', '${String(u.phone || '')}')" class="text-brand-600 bg-brand-50 border border-brand-200 w-8 h-8 rounded-lg flex items-center justify-center border"><i class="fas fa-pen text-xs"></i></button>
                                                    <button onclick="deleteUser('${u.id}', '${String(u.name || '').replace(/'/g, "\\'")}')" class="text-red-600 bg-red-50 border border-red-200 w-8 h-8 rounded-lg flex items-center justify-center border"><i class="fas fa-trash-alt text-xs"></i></button>
                                                </div>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
            } else if (activeMenu === 'products') {
                const totalProdAcc = (db.userAccess || []).filter(a => a.type === 'product').length;
                content = `
                    <div class="bg-emerald-600 text-white rounded-2xl p-6 sm:p-8 mb-6 flex flex-col md:flex-row justify-between items-start sm:items-center shadow-lg relative overflow-hidden">
                        <div class="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4"><i class="fas fa-store text-9xl"></i></div>
                        <div class="mb-5 md:mb-0 relative z-10">
                            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">Produk</h2>
                            <p class="text-emerald-100 mt-2 text-sm sm:text-base max-w-xl">Etalase untuk mempublikasikan dan menjual karya digital.</p>
                        </div>
                        <div class="flex flex-col sm:flex-row w-full sm:w-auto gap-3 relative z-10">
                            <button onclick="document.getElementById('manageCategoryContainer').classList.toggle('hidden'); document.getElementById('addProdFormContainer').classList.add('hidden'); document.getElementById('editProdFormContainer').classList.add('hidden');" class="bg-emerald-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-900 transition shadow-md flex items-center justify-center text-sm w-full sm:w-auto">
                                <i class="fas fa-tags mr-2"></i> Kategori
                            </button>
                            <button onclick="document.getElementById('addProdFormContainer').classList.toggle('hidden'); document.getElementById('manageCategoryContainer').classList.add('hidden'); document.getElementById('editProdFormContainer').classList.add('hidden');" class="bg-white text-emerald-600 px-6 py-3 rounded-xl font-bold hover:bg-emerald-50 transition shadow-md flex items-center justify-center text-sm w-full sm:w-auto">
                                <i class="fas fa-cloud-upload-alt mr-2"></i> Tambah Karya
                            </button>
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-4 mb-6">
                        <div class="bg-white border border-emerald-100 p-5 rounded-2xl shadow-sm flex items-center relative overflow-hidden">
                            <div class="absolute right-0 top-0 h-full w-2 bg-emerald-400"></div>
                            <div class="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex justify-center items-center mr-4 text-xl"><i class="fas fa-box"></i></div>
                            <div><p class="text-xs text-gray-500 font-bold uppercase tracking-wider mb-0.5">Total Karya</p><h4 class="text-2xl font-extrabold text-gray-800">${(db.products || []).length}</h4></div>
                        </div>
                        <div class="bg-white border border-emerald-100 p-5 rounded-2xl shadow-sm flex items-center relative overflow-hidden">
                            <div class="absolute right-0 top-0 h-full w-2 bg-emerald-500"></div>
                            <div class="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex justify-center items-center mr-4 text-xl"><i class="fas fa-users"></i></div>
                            <div><p class="text-xs text-gray-500 font-bold uppercase tracking-wider mb-0.5">Aktivitas Member</p><h4 class="text-2xl font-extrabold text-gray-800">${totalProdAcc} <span class="text-sm font-bold text-gray-500">Akses</span></h4></div>
                        </div>
                    </div>

                    <div id="manageCategoryContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100 border-l-4 border-l-emerald-500">
                        <div class="flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold text-gray-800">Kelola Kategori</h3>
                            <button type="button" onclick="document.getElementById('manageCategoryContainer').classList.add('hidden')" class="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 w-8 h-8 rounded-full transition flex justify-center items-center"><i class="fas fa-times"></i></button>
                        </div>
                        <form id="addCategoryForm" class="flex flex-col sm:flex-row gap-3 mb-6">
                            <input type="text" id="acat_name" placeholder="Nama Kategori Baru" class="bg-gray-50 border border-gray-200 p-3 rounded-xl flex-grow focus:ring-2 focus:ring-emerald-500" required>
                            <button type="submit" class="bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 font-bold"><i class="fas fa-plus mr-1.5"></i> Tambah</button>
                        </form>
                        <ul class="divide-y divide-gray-200 max-h-60 overflow-y-auto border rounded-xl bg-gray-50">
                            ${db.productCategories && db.productCategories.length > 0 ? db.productCategories.map(c => `
                                <li class="flex justify-between items-center p-4 bg-white hover:bg-gray-50">
                                    <span class="font-bold text-gray-700">${c.name}</span>
                                    <div class="flex space-x-2">
                                        <button onclick="editCategoryPrompt('${c.id}', '${String(c.name || '').replace(/'/g, "\\'")}')" class="text-blue-500 bg-blue-50 px-3 py-1.5 rounded-lg text-xs font-bold border border-blue-100">Edit</button>
                                        <button onclick="deleteCategory('${c.id}', '${String(c.name || '').replace(/'/g, "\\'")}')" class="text-red-500 bg-red-50 px-3 py-1.5 rounded-lg text-xs font-bold border border-red-100">Hapus</button>
                                    </div>
                                </li>
                            `).join('') : '<li class="p-6 text-center text-gray-400">Belum ada kategori</li>'}
                        </ul>
                    </div>

                    <div id="addProdFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100">
                        <div class="flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold text-gray-800">Tambah Produk Baru</h3>
                            <button type="button" onclick="document.getElementById('addProdFormContainer').classList.add('hidden')" class="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 w-8 h-8 rounded-full transition flex justify-center items-center"><i class="fas fa-times"></i></button>
                        </div>
                        <form id="addProdForm" class="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nama Produk</label><input type="text" id="ap_title" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500" required></div>
                            <div>
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Kategori</label>
                                <select id="ap_category" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500" required>
                                    <option value="" disabled selected>-- Pilih Kategori --</option>
                                    ${db.productCategories ? db.productCategories.map(c => `<option value="${c.name}">${c.name}</option>`).join('') : ''}
                                </select>
                            </div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Harga</label><input type="text" id="ap_price" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500" required></div>
                            <div>
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Thumbnail</label>
                                <div class="flex gap-2"><input type="url" id="ap_thumb" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl flex-grow focus:ring-2 focus:ring-emerald-500" required><button type="button" onclick="openMediaPicker('ap_thumb')" class="bg-gray-100 px-4 py-3 rounded-xl font-bold border border-gray-200"><i class="fas fa-folder-open"></i></button></div>
                            </div>
                            
                            <!-- INPUT GRUP WA -->
                            <div class="md:col-span-2">
                                <label class="block text-xs font-bold text-green-600 mb-1.5 uppercase"><i class="fab fa-whatsapp mr-1"></i> Link Grup WhatsApp (Opsional)</label>
                                <input type="url" id="ap_wa_group" class="w-full bg-green-50 border border-green-200 p-3 rounded-xl focus:ring-2 focus:ring-green-500 text-green-800" placeholder="https://chat.whatsapp.com/...">
                            </div>

                            <!-- CUSTOM BUTTONS SECTION -->
                            <div class="md:col-span-2 bg-gray-50 border border-gray-200 rounded-xl p-5 mt-2">
                                <h4 class="font-bold text-gray-700 text-sm mb-4 border-b border-gray-200 pb-2"><i class="fas fa-link text-emerald-500 mr-2"></i> Pengaturan Tombol & Link (Custom)</h4>
                                
                                <div class="space-y-4">
                                    <!-- Tombol Utama -->
                                    <div>
                                        <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">1. Tombol Utama (Wajib)</label>
                                        <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
                                            <input type="url" id="ap_url" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="URL Target" required>
                                            <input type="text" id="ap_btn1_label" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="Label (Ex: Beli / Download)">
                                            <select id="ap_btn1_color" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm">
                                                <option value="emerald">Warna: Hijau (Default)</option>
                                                <option value="blue">Warna: Biru</option>
                                                <option value="purple">Warna: Ungu</option>
                                                <option value="orange">Warna: Oranye</option>
                                                <option value="gray">Warna: Hitam/Gelap</option>
                                                <option value="outline">Warna: Transparan/Putih</option>
                                            </select>
                                        </div>
                                    </div>

                                    <!-- Tombol Demo -->
                                    <div>
                                        <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">2. Tombol Demo / Preview (Opsional)</label>
                                        <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
                                            <input type="url" id="ap_demo" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="URL Demo">
                                            <input type="text" id="ap_btn2_label" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="Label (Ex: Live Demo)">
                                            <select id="ap_btn2_color" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm">
                                                <option value="outline">Warna: Transparan (Default)</option>
                                                <option value="emerald">Warna: Hijau</option>
                                                <option value="blue">Warna: Biru</option>
                                                <option value="purple">Warna: Ungu</option>
                                                <option value="orange">Warna: Oranye</option>
                                                <option value="gray">Warna: Hitam/Gelap</option>
                                            </select>
                                        </div>
                                    </div>

                                    <!-- Tombol Ekstra -->
                                    <div class="pt-2 border-t border-gray-200">
                                        <div class="flex items-center mb-1.5">
                                            <input type="checkbox" id="ap_btn3_show" class="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500 cursor-pointer">
                                            <label for="ap_btn3_show" class="ml-2 block text-xs font-bold text-gray-500 uppercase cursor-pointer">3. Aktifkan Tombol Tambahan (Opsional)</label>
                                        </div>
                                        <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
                                            <input type="url" id="ap_btn3_url" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="URL Tambahan">
                                            <input type="text" id="ap_btn3_label" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="Label (Ex: Gabung Grup)">
                                            <select id="ap_btn3_color" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm">
                                                <option value="blue">Warna: Biru (Default)</option>
                                                <option value="emerald">Warna: Hijau</option>
                                                <option value="purple">Warna: Ungu</option>
                                                <option value="orange">Warna: Oranye</option>
                                                <option value="gray">Warna: Hitam/Gelap</option>
                                                <option value="outline">Warna: Transparan/Putih</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="md:col-span-2"><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Deskripsi Singkat</label><textarea id="ap_desc" rows="3" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500" required></textarea></div>
                            <button type="submit" class="bg-emerald-600 text-white py-3.5 rounded-xl md:col-span-2 hover:bg-emerald-700 font-bold mt-2 transition shadow-md">Publikasikan Karya</button>
                        </form>
                    </div>

                    <div id="editProdFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100 border-l-4 border-l-emerald-500">
                        <div class="flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold text-gray-800">Edit Produk</h3>
                            <button type="button" onclick="document.getElementById('editProdFormContainer').classList.add('hidden')" class="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 w-8 h-8 rounded-full transition flex justify-center items-center"><i class="fas fa-times"></i></button>
                        </div>
                        <form id="editProdForm" class="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <input type="hidden" id="ep_id">
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nama Produk</label><input type="text" id="ep_title" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500" required></div>
                            <div>
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Kategori</label>
                                <select id="ep_category" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500" required>
                                    <option value="" disabled>-- Pilih Kategori --</option>
                                    ${db.productCategories ? db.productCategories.map(c => `<option value="${c.name}">${c.name}</option>`).join('') : ''}
                                </select>
                            </div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Harga</label><input type="text" id="ep_price" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500" required></div>
                            <div>
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Thumbnail</label>
                                <div class="flex gap-2"><input type="url" id="ep_thumb" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl flex-grow focus:ring-2 focus:ring-emerald-500" required><button type="button" onclick="openMediaPicker('ep_thumb')" class="bg-gray-100 px-4 py-3 rounded-xl font-bold border border-gray-200"><i class="fas fa-folder-open"></i></button></div>
                            </div>
                            
                            <!-- INPUT GRUP WA (EDIT) -->
                            <div class="md:col-span-2">
                                <label class="block text-xs font-bold text-green-600 mb-1.5 uppercase"><i class="fab fa-whatsapp mr-1"></i> Link Grup WhatsApp (Opsional)</label>
                                <input type="url" id="ep_wa_group" class="w-full bg-green-50 border border-green-200 p-3 rounded-xl focus:ring-2 focus:ring-green-500 text-green-800" placeholder="https://chat.whatsapp.com/...">
                            </div>

                            <!-- CUSTOM BUTTONS SECTION (EDIT) -->
                            <div class="md:col-span-2 bg-gray-50 border border-gray-200 rounded-xl p-5 mt-2">
                                <h4 class="font-bold text-gray-700 text-sm mb-4 border-b border-gray-200 pb-2"><i class="fas fa-link text-emerald-500 mr-2"></i> Pengaturan Tombol & Link (Custom)</h4>
                                
                                <div class="space-y-4">
                                    <!-- Tombol Utama -->
                                    <div>
                                        <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">1. Tombol Utama (Wajib)</label>
                                        <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
                                            <input type="url" id="ep_url" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="URL Target" required>
                                            <input type="text" id="ep_btn1_label" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="Label (Ex: Beli / Download)">
                                            <select id="ep_btn1_color" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm">
                                                <option value="emerald">Warna: Hijau (Default)</option>
                                                <option value="blue">Warna: Biru</option>
                                                <option value="purple">Warna: Ungu</option>
                                                <option value="orange">Warna: Oranye</option>
                                                <option value="gray">Warna: Hitam/Gelap</option>
                                                <option value="outline">Warna: Transparan/Putih</option>
                                            </select>
                                        </div>
                                    </div>

                                    <!-- Tombol Demo -->
                                    <div>
                                        <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">2. Tombol Demo / Preview (Opsional)</label>
                                        <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
                                            <input type="url" id="ep_demo" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="URL Demo">
                                            <input type="text" id="ep_btn2_label" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="Label (Ex: Live Demo)">
                                            <select id="ep_btn2_color" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm">
                                                <option value="outline">Warna: Transparan (Default)</option>
                                                <option value="emerald">Warna: Hijau</option>
                                                <option value="blue">Warna: Biru</option>
                                                <option value="purple">Warna: Ungu</option>
                                                <option value="orange">Warna: Oranye</option>
                                                <option value="gray">Warna: Hitam/Gelap</option>
                                            </select>
                                        </div>
                                    </div>

                                    <!-- Tombol Ekstra -->
                                    <div class="pt-2 border-t border-gray-200">
                                        <div class="flex items-center mb-1.5">
                                            <input type="checkbox" id="ep_btn3_show" class="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500 cursor-pointer">
                                            <label for="ep_btn3_show" class="ml-2 block text-xs font-bold text-gray-500 uppercase cursor-pointer">3. Aktifkan Tombol Tambahan (Opsional)</label>
                                        </div>
                                        <div class="grid grid-cols-1 md:grid-cols-3 gap-2">
                                            <input type="url" id="ep_btn3_url" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="URL Tambahan">
                                            <input type="text" id="ep_btn3_label" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm" placeholder="Label (Ex: Gabung Grup)">
                                            <select id="ep_btn3_color" class="w-full bg-white border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm">
                                                <option value="blue">Warna: Biru (Default)</option>
                                                <option value="emerald">Warna: Hijau</option>
                                                <option value="purple">Warna: Ungu</option>
                                                <option value="orange">Warna: Oranye</option>
                                                <option value="gray">Warna: Hitam/Gelap</option>
                                                <option value="outline">Warna: Transparan/Putih</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="md:col-span-2"><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Deskripsi Singkat</label><textarea id="ep_desc" rows="3" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500" required></textarea></div>
                            <button type="submit" class="bg-emerald-600 text-white py-3.5 rounded-xl md:col-span-2 hover:bg-emerald-700 font-bold mt-2 transition shadow-md">Simpan Perubahan</button>
                        </form>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mt-6">
                        ${(db.products || []).map(p => {
                            let btnConfig = {};
                            try { btnConfig = JSON.parse(p.btn_config || '{}'); } catch(e){}
                            let btn1Label = btnConfig.btn1_label || 'Akses Produk';
                            let btn1Color = window.getBtnColorClasses(btnConfig.btn1_color || 'emerald');
                            let btn2Label = btnConfig.btn2_label || 'Demo';
                            let btn2Color = window.getBtnColorClasses(btnConfig.btn2_color || 'outline');
                            let btn3Show = btnConfig.btn3_show || false;
                            let btn3Label = btnConfig.btn3_label || 'Tombol Ekstra';
                            let btn3Url = btnConfig.btn3_url || '#';
                            let btn3Color = window.getBtnColorClasses(btnConfig.btn3_color || 'blue');
                            
                            return `
                            <div class="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden border border-gray-100 flex flex-col relative">
                                <div class="relative aspect-square w-full bg-gray-100 group overflow-hidden">
                                    <img src="${p.thumbnail || 'https://via.placeholder.com/500x300?text=No+Image'}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                                    <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 pointer-events-none"></div>
                                    <div class="absolute top-2 right-2 flex space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <button onclick="editProduct('${p.id}', '${String(p.title || '').replace(/'/g, "\\'").replace(/"/g, '&quot;')}', '${String(p.category || '')}', '${String(p.price || '')}', '${String(p.thumbnail || '')}', '${String(p.url || '')}', '${String(p.demo_url || '')}', '${String(p.desc || '').replace(/'/g, "\\'").replace(/\n/g, '\\n').replace(/"/g, '&quot;')}', '${String(p.wa_group || '')}', '${String(p.btn_config || '{}').replace(/'/g, "\\'").replace(/"/g, '&quot;')}')" class="w-8 h-8 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 flex items-center justify-center transform hover:scale-110"><i class="fas fa-edit text-xs"></i></button>
                                        <button onclick="deleteProduct('${p.id}', '${String(p.title || '').replace(/'/g, "\\'").replace(/"/g, '&quot;')}')" class="w-8 h-8 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 flex items-center justify-center transform hover:scale-110"><i class="fas fa-trash text-xs"></i></button>
                                    </div>
                                    <div class="absolute top-3 left-3 bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-1 rounded shadow-sm z-10 pointer-events-none uppercase">${p.category || 'Uncategorized'}</div>
                                    <div class="absolute bottom-3 right-3 bg-white text-gray-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm z-10 pointer-events-none">${p.price || 'Rp -'}</div>
                                </div>
                                <div class="p-5 flex-grow flex flex-col">
                                    <h4 class="font-bold text-gray-800 text-base mb-2 line-clamp-2">${p.title}</h4>
                                    <p class="text-xs text-gray-500 mb-5 flex-grow line-clamp-3">${p.desc}</p>
                                    <div class="flex flex-col mt-auto gap-y-2">
                                        <div class="flex space-x-2 w-full">
                                            ${p.demo_url ? `<a href="${p.demo_url}" target="_blank" class="flex-1 text-center border ${btn2Color} text-xs py-2.5 rounded-lg font-bold transition">${btn2Label}</a>` : ''}
                                            <a href="${p.order_url || p.url || '#'}" target="_blank" class="flex-1 text-center border ${btn1Color} text-xs py-2.5 rounded-lg font-bold transition">${btn1Label}</a>
                                        </div>
                                        ${btn3Show && btn3Url ? `<a href="${btn3Url}" target="_blank" class="w-full text-center border ${btn3Color} text-xs py-2.5 rounded-lg font-bold transition">${btn3Label}</a>` : ''}
                                    </div>
                                </div>
                            </div>
                            `;
                        }).join('')}
                    </div>
                `;
            } else if (activeMenu === 'courses') {
                const totalCourseAcc = (db.userAccess || []).filter(a => a.type === 'course').length;
                
                content = `
                    <div class="bg-indigo-600 text-white rounded-2xl p-6 sm:p-8 mb-6 flex flex-col md:flex-row justify-between items-start sm:items-center shadow-lg relative overflow-hidden">
                        <div class="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4"><i class="fas fa-graduation-cap text-9xl"></i></div>
                        <div class="mb-5 md:mb-0 relative z-10">
                            <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">Kelola E-Courses</h2>
                        </div>
                        <div class="flex flex-col sm:flex-row w-full sm:w-auto gap-3 relative z-10">
                            <button onclick="document.getElementById('manageCourseCategoryContainer').classList.toggle('hidden');" class="bg-indigo-800 text-white px-6 py-3 rounded-xl font-bold w-full sm:w-auto"><i class="fas fa-tags mr-2"></i> Kategori</button>
                            <button onclick="document.getElementById('addCourseFormContainer').classList.toggle('hidden');" class="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold w-full sm:w-auto"><i class="fas fa-plus mr-2"></i> Tambah Course</button>
                        </div>
                    </div>

                    <!-- INFOGRAPHIC ANALYTICS COURSES -->
                    <div class="grid grid-cols-2 gap-4 mb-6">
                        <div class="bg-white border border-indigo-100 p-5 rounded-2xl shadow-sm flex items-center relative overflow-hidden">
                            <div class="absolute right-0 top-0 h-full w-2 bg-indigo-400"></div>
                            <div class="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex justify-center items-center mr-4 text-xl"><i class="fas fa-video"></i></div>
                            <div><p class="text-xs text-gray-500 font-bold uppercase tracking-wider mb-0.5">Total Kelas</p><h4 class="text-2xl font-extrabold text-gray-800">${(db.courses || []).length}</h4></div>
                        </div>
                        <div class="bg-white border border-indigo-100 p-5 rounded-2xl shadow-sm flex items-center relative overflow-hidden">
                            <div class="absolute right-0 top-0 h-full w-2 bg-indigo-500"></div>
                            <div class="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex justify-center items-center mr-4 text-xl"><i class="fas fa-users"></i></div>
                            <div><p class="text-xs text-gray-500 font-bold uppercase tracking-wider mb-0.5">Aktivitas Member</p><h4 class="text-2xl font-extrabold text-gray-800">${totalCourseAcc} <span class="text-sm font-bold text-gray-500">Akses</span></h4></div>
                        </div>
                    </div>

                    <div id="manageCourseCategoryContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100 border-l-4 border-l-indigo-500">
                        <div class="flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold text-gray-800">Kelola Kategori Kelas</h3>
                            <button type="button" onclick="document.getElementById('manageCourseCategoryContainer').classList.add('hidden')" class="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 w-8 h-8 rounded-full transition flex justify-center items-center"><i class="fas fa-times"></i></button>
                        </div>
                        <form id="addCourseCategoryForm" class="flex flex-col sm:flex-row gap-3 mb-6">
                            <input type="text" id="accat_name" placeholder="Nama Kategori Baru" class="bg-gray-50 border border-gray-200 p-3 rounded-xl flex-grow focus:ring-2 focus:ring-indigo-500" required>
                            <button type="submit" class="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold">Tambah</button>
                        </form>
                        <ul class="divide-y divide-gray-200 max-h-60 overflow-y-auto border rounded-xl bg-gray-50">
                            ${db.courseCategories && db.courseCategories.length > 0 ? db.courseCategories.map(c => `
                                <li class="flex justify-between items-center p-4 bg-white hover:bg-gray-50">
                                    <span class="font-bold text-gray-700">${c.name}</span>
                                    <div class="flex space-x-2">
                                        <button onclick="editCourseCategoryPrompt('${c.id}', '${String(c.name || '').replace(/'/g, "\\'")}')" class="text-blue-500 bg-blue-50 px-3 py-1.5 rounded-lg text-xs font-bold border border-blue-100">Edit</button>
                                        <button onclick="deleteCourseCategory('${c.id}', '${String(c.name || '').replace(/'/g, "\\'")}')" class="text-red-500 bg-red-50 px-3 py-1.5 rounded-lg text-xs font-bold border border-red-100">Hapus</button>
                                    </div>
                                </li>
                            `).join('') : '<li class="p-6 text-center text-gray-400">Belum ada kategori course</li>'}
                        </ul>
                    </div>

                    <div id="addCourseFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100">
                        <div class="flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold text-gray-800">Tambah Kelas Baru</h3>
                            <button type="button" onclick="document.getElementById('addCourseFormContainer').classList.add('hidden')" class="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 w-8 h-8 rounded-full transition flex justify-center items-center"><i class="fas fa-times"></i></button>
                        </div>
                        <form id="addCourseForm" class="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Judul Course</label><input type="text" id="ac_title" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500" required></div>
                            <div>
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Kategori</label>
                                <select id="ac_category" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500" required>
                                    <option value="" disabled selected>-- Pilih Kategori --</option>
                                    ${db.courseCategories ? db.courseCategories.map(c => `<option value="${c.name}">${c.name}</option>`).join('') : ''}
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">URL Thumbnail Gambar</label>
                                <div class="flex gap-2"><input type="url" id="ac_thumb" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl flex-grow focus:ring-2 focus:ring-indigo-500" required><button type="button" onclick="openMediaPicker('ac_thumb')" class="bg-gray-100 px-4 py-3 rounded-xl font-bold border border-gray-200"><i class="fas fa-folder-open"></i></button></div>
                            </div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">URL Materi (Video/Web)</label><input type="url" id="ac_video" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500" placeholder="https://..." required></div>
                            <div class="md:col-span-2"><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Deskripsi</label><textarea id="ac_desc" rows="3" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500" required></textarea></div>
                            
                            <div class="md:col-span-2 flex items-center pt-2">
                                <input type="checkbox" id="ac_public" class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer">
                                <label for="ac_public" class="ml-2 block text-sm font-bold text-gray-700 cursor-pointer">Tampilkan di Landing Page (Publik)</label>
                            </div>

                            <button type="submit" class="bg-indigo-600 text-white py-3.5 rounded-xl md:col-span-2 font-bold mt-2 transition shadow-md hover:bg-indigo-700">Simpan Course</button>
                        </form>
                    </div>

                    <div id="editCourseFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100 border-l-4 border-l-indigo-500">
                        <div class="flex justify-between items-center mb-6">
                            <h3 class="text-xl font-bold text-gray-800">Edit Kelas</h3>
                            <button type="button" onclick="document.getElementById('editCourseFormContainer').classList.add('hidden')" class="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 w-8 h-8 rounded-full transition flex justify-center items-center"><i class="fas fa-times"></i></button>
                        </div>
                        <form id="editCourseForm" class="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <input type="hidden" id="ec_id">
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Judul Course</label><input type="text" id="ec_title" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500" required></div>
                            <div>
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Kategori</label>
                                <select id="ec_category" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500" required>
                                    ${db.courseCategories ? db.courseCategories.map(c => `<option value="${c.name}">${c.name}</option>`).join('') : ''}
                                </select>
                            </div>
                            <div>
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">URL Thumbnail</label>
                                <div class="flex gap-2"><input type="url" id="ec_thumb" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl flex-grow focus:ring-2 focus:ring-indigo-500" required><button type="button" onclick="openMediaPicker('ec_thumb')" class="bg-gray-100 px-4 py-3 rounded-xl font-bold border border-gray-200"><i class="fas fa-folder-open"></i></button></div>
                            </div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">URL Materi (Video/Web)</label><input type="url" id="ec_video" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500" placeholder="https://..." required></div>
                            <div class="md:col-span-2"><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Deskripsi</label><textarea id="ec_desc" rows="3" class="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-indigo-500" required></textarea></div>
                            
                            <div class="md:col-span-2 flex items-center pt-2">
                                <input type="checkbox" id="ec_public" class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer">
                                <label for="ec_public" class="ml-2 block text-sm font-bold text-gray-700 cursor-pointer">Tampilkan di Landing Page (Publik)</label>
                            </div>

                            <button type="submit" class="bg-indigo-600 text-white py-3.5 rounded-xl md:col-span-2 font-bold mt-2 transition shadow-md hover:bg-indigo-700">Simpan Perubahan</button>
                        </form>
                    </div>

                    <div class="flex flex-wrap gap-2.5 mb-8">
                        <button onclick="filterAdminCourses('all', this)" class="cat-filter-btn px-5 py-2 rounded-xl bg-indigo-600 text-white border border-indigo-600 text-sm font-bold shadow-sm">Semua</button>
                        ${db.courseCategories && db.courseCategories.length > 0 ? db.courseCategories.map(c => `
                            <button onclick="filterAdminCourses('${String(c.name || '').replace(/'/g, "\\'")}', this)" class="cat-filter-btn px-5 py-2 rounded-xl bg-white text-gray-600 border border-gray-200 text-sm font-bold">${c.name}</button>
                        `).join('') : ''}
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                        ${(db.courses || []).map(c => `
                            <div class="course-card bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full relative" data-category="${c.category || 'UMUM'}">
                                ${c.is_public === 'true' || c.is_public === true ? `<div class="absolute top-3 left-3 bg-white text-indigo-600 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm z-20 uppercase flex items-center border border-indigo-100"><i class="fas fa-globe-asia mr-1"></i> Kelas Publik</div>` : ''}
                                <div class="relative aspect-square w-full bg-gray-200 group overflow-hidden flex-shrink-0">
                                    <img src="${c.thumbnail || 'https://via.placeholder.com/500x300?text=No+Thumbnail'}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                                    <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                                    <div class="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                                        <button onclick="editCourse('${c.id}', '${String(c.title || '').replace(/'/g, "\\'")}', '${String(c.category || '')}', '${String(c.thumbnail || '')}', '${String(c.video || '')}', '${String(c.desc || '').replace(/'/g, "\\'").replace(/\n/g, '\\n')}', '${c.is_public || 'false'}')" class="w-9 h-9 bg-blue-500 text-white rounded-full"><i class="fas fa-edit text-sm"></i></button>
                                        <button onclick="deleteCourse('${c.id}', '${String(c.title || '').replace(/'/g, "\\'")}')" class="w-9 h-9 bg-red-500 text-white rounded-full"><i class="fas fa-trash text-sm"></i></button>
                                    </div>
                                </div>
                                <div class="p-5 flex-grow flex flex-col bg-white z-10 relative">
                                    <div class="absolute -top-4 left-5 bg-indigo-100 text-indigo-800 text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase"><i class="fas fa-folder-open mr-1.5"></i> ${c.category || 'UMUM'}</div>
                                    <h4 class="font-bold text-gray-800 text-lg mb-2 mt-2 line-clamp-2">${c.title}</h4>
                                    <p class="text-xs text-gray-500 mb-5 flex-grow line-clamp-3">${c.desc}</p>
                                    <a href="${c.video}" target="_blank" class="w-full bg-indigo-50 text-indigo-700 py-2.5 rounded-xl font-bold text-sm text-center mt-auto"><i class="fas fa-external-link-alt mr-2"></i> Buka Materi</a>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;
            } else if (activeMenu === 'wablast') {
                const targetMembers = (db.users || []).filter(u => u.role === 'member' && u.phone && String(u.phone).trim() !== '');
                content = `
                    <div class="bg-green-600 text-white rounded-2xl p-6 sm:p-8 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-lg relative overflow-hidden">
                        <div class="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4"><i class="fab fa-whatsapp text-9xl"></i></div>
                        <div class="mb-2 md:mb-0 relative z-10"><h2 class="text-2xl sm:text-3xl font-bold tracking-tight">WhatsApp Blast</h2></div>
                    </div>
                    <div class="bg-blue-50 border border-blue-200 p-5 rounded-2xl mb-6 text-sm text-blue-800 shadow-sm">
                        <h4 class="font-bold text-base mb-2 flex items-center"><i class="fas fa-info-circle mr-2 text-blue-600"></i> Cara Penggunaan</h4>
                        <ul class="list-disc pl-5 space-y-1.5 opacity-90">
                            <li>Daftar kontak otomatis terisi dari member yang memiliki nomor HP.</li>
                            <li>Gunakan variabel <code class="bg-white px-1.5 py-0.5 rounded font-bold text-blue-600 border">[NAMA]</code> di pesan untuk memanggil nama penerima secara otomatis.</li>
                        </ul>
                    </div>

                    <div id="pullMemberFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100 border-l-4 border-l-green-500">
                        <div class="flex justify-between items-center mb-6"><h3 class="text-xl font-bold text-gray-800">Ambil Data Member</h3><button type="button" onclick="document.getElementById('pullMemberFormContainer').classList.add('hidden')" class="bg-gray-100 hover:bg-red-50 text-gray-400 hover:text-red-500 w-8 h-8 rounded-full"><i class="fas fa-times"></i></button></div>
                        <form id="pullWAForm" class="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <input type="hidden" id="pw_id">
                            <div class="md:col-span-3">
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Pilih Member</label>
                                <select id="pw_select" class="w-full bg-gray-50 border p-3 rounded-xl" onchange="selectMemberForWA(this)">
                                    <option value="">-- Pilih Member --</option>
                                    ${db.users.filter(u=>u.role==='member').map(u => `<option value="${u.id}" data-name="${String(u.name || '')}" data-phone="${u.phone || ''}">${u.name}</option>`).join('')}
                                </select>
                            </div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nama Lengkap</label><input type="text" id="pw_name" class="w-full bg-gray-100 border p-3 rounded-xl text-gray-600" required readonly></div>
                            <div class="md:col-span-2"><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nomor HP</label><input type="tel" id="pw_phone" class="w-full bg-gray-50 border p-3 rounded-xl" required></div>
                            <button type="submit" class="bg-green-600 text-white py-3.5 rounded-xl md:col-span-3 font-bold mt-2 hover:bg-green-700">Simpan ke Daftar Target</button>
                        </form>
                    </div>

                    <div id="editWAFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100 border-l-4 border-l-blue-500">
                        <div class="flex justify-between items-center mb-6"><h3 class="text-xl font-bold text-gray-800">Edit Nomor Kontak</h3><button type="button" onclick="document.getElementById('editWAFormContainer').classList.add('hidden')" class="bg-gray-100 hover:bg-red-50 text-gray-400 hover:text-red-500 w-8 h-8 rounded-full"><i class="fas fa-times"></i></button></div>
                        <form id="editWAForm" class="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <input type="hidden" id="ew_id">
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nama Lengkap</label><input type="text" id="ew_name" class="w-full bg-gray-50 border p-3 rounded-xl" required></div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nomor HP</label><input type="text" id="ew_phone" class="w-full bg-gray-50 border p-3 rounded-xl" required></div>
                            <button type="submit" class="bg-blue-600 text-white py-3.5 rounded-xl md:col-span-2 font-bold mt-2 hover:bg-blue-700">Simpan Perubahan Kontak</button>
                        </form>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                        <div class="lg:col-span-2 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                            <form id="waBlastForm" class="flex-grow flex flex-col">
                                <div class="mb-4 flex-grow">
                                    <label class="block text-sm font-bold text-gray-700 mb-2">Isi Pesan WhatsApp</label>
                                    <textarea id="wb_message" rows="8" class="w-full border border-gray-200 bg-gray-50 p-4 rounded-xl focus:ring-2 focus:ring-green-500 text-gray-800" required></textarea>
                                </div>
                                <button type="submit" class="bg-green-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-green-700"><i class="fas fa-paper-plane mr-2"></i> Kirim Pesan Blast</button>
                            </form>
                        </div>
                        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full max-h-[500px] overflow-hidden">
                            <div class="flex justify-between items-center p-5 border-b border-gray-100 bg-gray-50"><h3 class="text-lg font-bold text-gray-800 flex items-center"><i class="fas fa-address-book text-green-500 mr-2 text-xl"></i> Daftar Kontak</h3><button type="button" onclick="document.getElementById('pullMemberFormContainer').classList.toggle('hidden')" class="bg-white text-green-700 hover:bg-green-50 px-3.5 py-1.5 rounded-lg text-xs font-bold border"><i class="fas fa-plus mr-1"></i> Ambil Data</button></div>
                            <div class="flex-grow overflow-y-auto p-0">
                                <table class="min-w-full divide-y divide-gray-100 text-sm">
                                    <thead class="bg-white sticky top-0 z-10 shadow-sm"><tr><th class="px-4 py-3 text-center w-12"><input type="checkbox" checked onchange="toggleAllCheckboxes('wa-target-cb', this.checked)" class="w-4 h-4 text-green-600 rounded cursor-pointer"></th><th class="px-2 py-3 text-left font-bold text-gray-500 uppercase tracking-wider text-xs">Nama & Kontak</th><th class="px-4 py-3 text-right font-bold text-gray-500 uppercase tracking-wider text-xs">Aksi</th></tr></thead>
                                    <tbody class="divide-y divide-gray-50">
                                        ${targetMembers.length > 0 ? targetMembers.map(u => `<tr class="hover:bg-green-50/40"><td class="px-4 py-3 text-center"><input type="checkbox" class="wa-target-cb w-4 h-4 text-green-600 rounded cursor-pointer" value="${u.id}" checked></td><td class="px-2 py-3"><div class="font-bold text-gray-800">${u.name}</div><div class="text-xs text-gray-500 font-mono mt-0.5"><i class="fab fa-whatsapp text-green-500"></i> ${u.phone}</div></td><td class="px-4 py-3 text-right"><button type="button" onclick="editWAContact('${u.id}', '${String(u.name || '').replace(/'/g, "\\'")}', '${String(u.phone || '')}')" class="text-blue-500 bg-blue-50 hover:bg-blue-500 hover:text-white border border-blue-100 w-7 h-7 rounded inline-flex justify-center items-center mr-1"><i class="fas fa-pen text-[10px]"></i></button><button type="button" onclick="removeWAContact('${u.id}', '${String(u.name || '').replace(/'/g, "\\'")}')" class="text-red-500 bg-red-50 hover:bg-red-500 hover:text-white border border-red-100 w-7 h-7 rounded inline-flex justify-center items-center"><i class="fas fa-trash text-[10px]"></i></button></td></tr>`).join('') : '<tr><td colspan="3" class="text-center py-8 text-gray-400 text-xs">Tidak ada kontak yang valid.</td></tr>'}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                `;
            } else if (activeMenu === 'emailmarketing') {
                const targetMembers = (db.users || []).filter(u => u.role === 'member' && u.email && String(u.email).trim() !== '');
                content = `
                    <div class="bg-orange-600 text-white rounded-2xl p-6 sm:p-8 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-lg relative overflow-hidden">
                        <div class="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4"><i class="fas fa-envelope-open-text text-9xl"></i></div>
                        <div class="mb-2 md:mb-0 relative z-10"><h2 class="text-2xl sm:text-3xl font-bold tracking-tight">Email Marketing</h2></div>
                    </div>

                    <div id="pullMemberFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100 border-l-4 border-l-orange-500">
                        <div class="flex justify-between items-center mb-6"><h3 class="text-xl font-bold text-gray-800">Ambil Data Member</h3><button type="button" onclick="document.getElementById('pullMemberFormContainer').classList.add('hidden')" class="bg-gray-100 hover:bg-red-50 text-gray-400 hover:text-red-500 w-8 h-8 rounded-full"><i class="fas fa-times"></i></button></div>
                        <form id="pullEmailForm" class="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <input type="hidden" id="pe_id">
                            <div class="md:col-span-3">
                                <label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Pilih Member</label>
                                <select id="pe_select" class="w-full bg-gray-50 border p-3 rounded-xl" onchange="selectMemberForEmail(this)">
                                    <option value="">-- Pilih Member --</option>
                                    ${db.users.filter(u=>u.role==='member').map(u => `<option value="${u.id}" data-name="${String(u.name || '')}" data-email="${u.email || ''}">${u.name}</option>`).join('')}
                                </select>
                            </div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nama Lengkap</label><input type="text" id="pe_name" class="w-full bg-gray-100 border p-3 rounded-xl text-gray-600" required readonly></div>
                            <div class="md:col-span-2"><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Email Tujuan</label><input type="email" id="pe_email" class="w-full bg-gray-50 border p-3 rounded-xl" required></div>
                            <button type="submit" class="bg-orange-600 text-white py-3.5 rounded-xl md:col-span-3 font-bold mt-2 hover:bg-orange-700">Simpan ke Daftar Target</button>
                        </form>
                    </div>

                    <div id="editEmailFormContainer" class="bg-white p-6 sm:p-8 rounded-2xl shadow-sm mb-6 hidden border border-gray-100 border-l-4 border-l-blue-500">
                        <div class="flex justify-between items-center mb-6"><h3 class="text-xl font-bold text-gray-800">Edit Alamat Email</h3><button type="button" onclick="document.getElementById('editEmailFormContainer').classList.add('hidden')" class="bg-gray-100 hover:bg-red-50 text-gray-400 hover:text-red-500 w-8 h-8 rounded-full"><i class="fas fa-times"></i></button></div>
                        <form id="editEmailForm" class="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <input type="hidden" id="ee_id">
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Nama Lengkap</label><input type="text" id="ee_name" class="w-full bg-gray-50 border p-3 rounded-xl" required></div>
                            <div><label class="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Email Tujuan</label><input type="email" id="ee_email" class="w-full bg-gray-50 border p-3 rounded-xl" required></div>
                            <button type="submit" class="bg-blue-600 text-white py-3.5 rounded-xl md:col-span-2 font-bold mt-2 hover:bg-blue-700">Simpan Perubahan Kontak</button>
                        </form>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                        <div class="lg:col-span-2 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                            <form id="emailBlastForm" class="flex-grow flex flex-col">
                                <div class="mb-5"><label class="block text-sm font-bold text-gray-700 mb-2">Subjek Email</label><input type="text" id="eb_subject" class="w-full border bg-gray-50 p-3.5 rounded-xl" required></div>
                                <div class="mb-5">
                                    <label class="block text-sm font-bold text-gray-700 mb-2">URL Gambar Lampiran (Opsional)</label>
                                    <div class="flex gap-2"><input type="url" id="eb_attachment" class="w-full border bg-gray-50 p-3.5 rounded-xl flex-grow"><button type="button" onclick="openMediaPicker('eb_attachment')" class="bg-gray-100 px-5 py-3 rounded-xl font-bold border"><i class="fas fa-folder-open"></i></button></div>
                                </div>
                                <div class="mb-5 flex-grow"><label class="block text-sm font-bold text-gray-700 mb-2">Isi Pesan Email</label><textarea id="eb_message" rows="7" class="w-full border bg-gray-50 p-4 rounded-xl" required></textarea></div>
                                <button type="submit" class="bg-orange-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-orange-700"><i class="fas fa-paper-plane mr-2"></i> Kirim Email Massal</button>
                            </form>
                        </div>
                        <div class="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full max-h-[500px] overflow-hidden">
                            <div class="flex justify-between items-center p-5 border-b border-gray-100 bg-gray-50"><h3 class="text-lg font-bold text-gray-800 flex items-center"><i class="fas fa-address-book text-orange-500 mr-2 text-xl"></i> Daftar Kontak</h3><button type="button" onclick="document.getElementById('pullMemberFormContainer').classList.toggle('hidden')" class="bg-white text-orange-700 hover:bg-orange-50 px-3.5 py-1.5 rounded-lg text-xs font-bold border"><i class="fas fa-plus mr-1"></i> Ambil Data</button></div>
                            <div class="flex-grow overflow-y-auto p-0">
                                <table class="min-w-full divide-y divide-gray-100 text-sm">
                                    <thead class="bg-white sticky top-0 z-10 shadow-sm"><tr><th class="px-4 py-3 text-center w-12"><input type="checkbox" checked onchange="toggleAllCheckboxes('email-target-cb', this.checked)" class="w-4 h-4 text-orange-600 rounded cursor-pointer"></th><th class="px-2 py-3 text-left font-bold text-gray-500 uppercase tracking-wider text-xs">Nama & Email</th><th class="px-4 py-3 text-right font-bold text-gray-500 uppercase tracking-wider text-xs">Aksi</th></tr></thead>
                                    <tbody class="divide-y divide-gray-50">
                                        ${targetMembers.length > 0 ? targetMembers.map(u => `<tr class="hover:bg-orange-50/40"><td class="px-4 py-3 text-center"><input type="checkbox" class="email-target-cb w-4 h-4 text-orange-600 rounded cursor-pointer" value="${u.id}" checked></td><td class="px-2 py-3"><div class="font-bold text-gray-800">${u.name}</div><div class="text-[11px] text-gray-500 mt-0.5 truncate max-w-[120px]"><i class="fas fa-envelope text-orange-400"></i> ${u.email}</div></td><td class="px-4 py-3 text-right"><button type="button" onclick="editEmailContact('${u.id}', '${String(u.name || '').replace(/'/g, "\\'")}', '${String(u.email || '')}')" class="text-blue-500 bg-blue-50 hover:bg-blue-500 hover:text-white border border-blue-100 w-7 h-7 rounded inline-flex justify-center items-center mr-1"><i class="fas fa-pen text-[10px]"></i></button><button type="button" onclick="removeEmailContact('${u.id}', '${String(u.name || '').replace(/'/g, "\\'")}')" class="text-red-500 bg-red-50 hover:bg-red-500 hover:text-white border border-red-100 w-7 h-7 rounded inline-flex justify-center items-center"><i class="fas fa-trash text-[10px]"></i></button></td></tr>`).join('') : '<tr><td colspan="3" class="text-center py-8 text-gray-400 text-xs">Tidak ada kontak yang valid.</td></tr>'}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                `;
            }

            container.innerHTML = `
                <div class="flex h-screen w-full bg-gray-50 overflow-hidden">
                    ${sidebarHtml}
                    <div class="flex-1 flex flex-col h-full relative overflow-hidden">
                        <div class="lg:hidden bg-white shadow-sm border-b border-gray-200 px-5 py-3.5 flex items-center justify-between z-30 flex-shrink-0">
                            <div class="flex items-center text-xl font-extrabold text-brand-600 tracking-tight">
                                <i class="fas fa-layer-group mr-2.5"></i> ${platformSettings.name}
                            </div>
                            <button onclick="toggleSidebar()" class="w-10 h-10 bg-gray-50 border border-gray-200 rounded-xl text-gray-600 hover:bg-brand-50 hover:text-brand-600 hover:border-brand-200 focus:outline-none transition-colors flex justify-center items-center shadow-sm">
                                <i class="fas fa-bars"></i>
                            </button>
                        </div>
                        <div class="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-10">
                            ${content}
                            ${window.generateMediaPickerHTML ? window.generateMediaPickerHTML(db) : ''}
                        </div>
                    </div>
                </div>
            `;

            // Attach Form Events
            if (activeMenu === 'settings') {
                const actForm = document.getElementById('activationForm');
                if (actForm) {
                    actForm.addEventListener('submit', async (e) => {
                        e.preventDefault();
                        showLoading();
                        try {
                            if(IS_PREVIEW || LICENSE_API_URL === "URL_DEPLOY_GAS_LISENSI_ANDA_DISINI") {
                                setTimeout(() => { hideLoading(); if(document.getElementById('act_key').value === '12345') { localStorage.setItem('sellora_app_activated', 'true'); localStorage.setItem('sellora_license_pin', document.getElementById('act_key').value); showToast('Aktivasi Tes Berhasil!'); navigate('admin_settings'); } else { showToast('PIN Lisensi salah!', 'error'); } }, 1000);
                                return;
                            }
                            const actPayload = { action: 'validate', email: document.getElementById('act_email').value, key: document.getElementById('act_key').value };
                            const response = await fetch(LICENSE_API_URL, { method: 'POST', body: JSON.stringify(actPayload) });
                            const result = await response.json();
                            hideLoading();
                            if (result.status === 'success') { localStorage.setItem('sellora_app_activated', 'true'); localStorage.setItem('sellora_license_pin', document.getElementById('act_key').value); showToast(result.message); navigate('admin_settings'); } 
                            else { showToast(result.message, 'error'); }
                        } catch(err) { hideLoading(); showToast('Gagal terhubung ke Server Lisensi', 'error'); }
                    });
                }

                document.getElementById('settingsGeneralForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const newName = document.getElementById('set_platform_name').value;
                    const newLoginImg = document.getElementById('set_login_image').value;
                    const newWebUrl = document.getElementById('set_web_login_url').value;
                    const newFonnteToken = document.getElementById('set_fonnte_token').value;
                    const newFonnteStatus = document.getElementById('set_fonnte_status').checked ? 'on' : 'off';

                    const res = await fetchAPI('updateSettings', { 
                        platformName: newName, 
                        theme: platformSettings.theme, 
                        loginImage: newLoginImg, 
                        loginEffect: platformSettings.loginEffect,
                        webLoginUrl: newWebUrl,
                        fonnteToken: newFonnteToken,
                        fonnteStatus: newFonnteStatus
                    });
                    
                    if(res.status === 'success') { 
                        platformSettings.name = newName; 
                        platformSettings.loginImage = newLoginImg; 
                        platformSettings.webLoginUrl = newWebUrl;
                        platformSettings.fonnteToken = newFonnteToken;
                        platformSettings.fonnteStatus = newFonnteStatus;
                        applyTheme(platformSettings.theme); 
                        showToast(res.message); 
                        navigate('admin_settings'); 
                    }
                });

                document.getElementById('adminProfileForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const res = await fetchAPI('updateMemberProfile', { id: currentUser.id, name: document.getElementById('adm_name').value, phone: document.getElementById('adm_phone').value, password: document.getElementById('adm_password').value });
                    if (res.status === 'success') { 
                        currentUser.name = document.getElementById('adm_name').value; currentUser.phone = document.getElementById('adm_phone').value;
                        if(localStorage.getItem('sellora_user')) localStorage.setItem('sellora_user', JSON.stringify(currentUser));
                        if(sessionStorage.getItem('sellora_user')) sessionStorage.setItem('sellora_user', JSON.stringify(currentUser));
                        showToast('Profil Admin diperbarui!'); 
                    }
                });
            } else if (activeMenu === 'media') {
                document.getElementById('addMediaForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const mode = document.getElementById('amed_mode').value;
                    const name = document.getElementById('amed_name').value;
                    if (mode === 'url') {
                        const url = document.getElementById('amed_url').value;
                        if (!url) { showToast('URL kosong!', 'error'); return; }
                        const res = await fetchAPI('addMedia', { name: name, url: url });
                        if(res.status === 'success') { showToast(res.message); navigate('admin_media'); }
                    } else {
                        const fileInput = document.getElementById('amed_file');
                        if (fileInput.files.length === 0) { showToast('Pilih file!', 'error'); return; }
                        if (fileInput.files[0].size > 5242880) { showToast('Maksimal 5MB.', 'error'); return; }
                        showLoading();
                        const reader = new FileReader();
                        reader.onload = async function(event) {
                            try { const res = await fetchAPI('uploadMedia', { name: name, fileName: fileInput.files[0].name, mimeType: fileInput.files[0].type, base64: event.target.result.split(',')[1] }); if(res.status === 'success') { showToast(res.message); navigate('admin_media'); } } catch (err) {}
                        };
                        reader.onerror = function() { hideLoading(); showToast('Gagal upload', 'error'); }
                        reader.readAsDataURL(fileInput.files[0]);
                    }
                });
            } else if (activeMenu === 'information') {
                document.getElementById('addInfoForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const isPublic = document.getElementById('ai_public').checked;
                    const res = await fetchAPI('addAnnouncement', { title: document.getElementById('ai_title').value, image: document.getElementById('ai_image').value, content: document.getElementById('ai_content').value, is_public: isPublic });
                    if(res.status === 'success') { showToast(res.message); navigate('admin_information'); }
                });
                document.getElementById('editInfoForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const isPublic = document.getElementById('ei_public').checked;
                    const res = await fetchAPI('editAnnouncement', { id: document.getElementById('ei_id').value, title: document.getElementById('ei_title').value, image: document.getElementById('ei_image').value, content: document.getElementById('ei_content').value, is_public: isPublic });
                    if(res.status === 'success') { showToast(res.message); navigate('admin_information'); }
                });
            } else if (activeMenu === 'users') {
                document.getElementById('addMemberForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const res = await fetchAPI('addMember', { name: document.getElementById('am_name').value, email: document.getElementById('am_email').value, phone: document.getElementById('am_phone').value, password: document.getElementById('am_password').value });
                    if(res.status === 'success') { showToast(res.message); navigate('admin_users'); }
                });
                document.getElementById('editUserForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const res = await fetchAPI('editUser', { id: document.getElementById('eu_id').value, name: document.getElementById('eu_name').value, email: document.getElementById('eu_email').value, phone: document.getElementById('eu_phone').value });
                    if(res.status === 'success') { showToast(res.message); navigate('admin_users'); }
                });
            } else if (activeMenu === 'products') {
                document.getElementById('addCategoryForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const res = await fetchAPI('addCategory', { name: document.getElementById('acat_name').value });
                    if(res.status === 'success') { showToast(res.message); navigate('admin_products'); }
                });
                document.getElementById('addProdForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const btnConfigObj = { btn1_label: document.getElementById('ap_btn1_label').value, btn1_color: document.getElementById('ap_btn1_color').value, btn2_label: document.getElementById('ap_btn2_label').value, btn2_color: document.getElementById('ap_btn2_color').value, btn3_show: document.getElementById('ap_btn3_show').checked, btn3_label: document.getElementById('ap_btn3_label').value, btn3_url: document.getElementById('ap_btn3_url').value, btn3_color: document.getElementById('ap_btn3_color').value };
                    const res = await fetchAPI('addProduct', { title: document.getElementById('ap_title').value, category: document.getElementById('ap_category').value, price: document.getElementById('ap_price').value, thumbnail: document.getElementById('ap_thumb').value, demo_url: document.getElementById('ap_demo').value, desc: document.getElementById('ap_desc').value, url: document.getElementById('ap_url').value, wa_group: document.getElementById('ap_wa_group').value, btn_config: JSON.stringify(btnConfigObj) });
                    if(res.status === 'success') { showToast(res.message); navigate('admin_products'); }
                });
                document.getElementById('editProdForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const btnConfigObj = { btn1_label: document.getElementById('ep_btn1_label').value, btn1_color: document.getElementById('ep_btn1_color').value, btn2_label: document.getElementById('ep_btn2_label').value, btn2_color: document.getElementById('ep_btn2_color').value, btn3_show: document.getElementById('ep_btn3_show').checked, btn3_label: document.getElementById('ep_btn3_label').value, btn3_url: document.getElementById('ep_btn3_url').value, btn3_color: document.getElementById('ep_btn3_color').value };
                    const res = await fetchAPI('editProduct', { id: document.getElementById('ep_id').value, title: document.getElementById('ep_title').value, category: document.getElementById('ep_category').value, price: document.getElementById('ep_price').value, thumbnail: document.getElementById('ep_thumb').value, demo_url: document.getElementById('ep_demo').value, desc: document.getElementById('ep_desc').value, url: document.getElementById('ep_url').value, wa_group: document.getElementById('ep_wa_group').value, btn_config: JSON.stringify(btnConfigObj) });
                    if(res.status === 'success') { showToast(res.message); navigate('admin_products'); }
                });
            } else if (activeMenu === 'courses') {
                document.getElementById('addCourseCategoryForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const res = await fetchAPI('addCourseCategory', { name: document.getElementById('accat_name').value });
                    if(res.status === 'success') { showToast(res.message); navigate('admin_courses'); }
                });
                document.getElementById('addCourseForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const isPublic = document.getElementById('ac_public').checked;
                    const res = await fetchAPI('addCourse', { title: document.getElementById('ac_title').value, category: document.getElementById('ac_category').value, thumbnail: document.getElementById('ac_thumb').value, video: document.getElementById('ac_video').value, desc: document.getElementById('ac_desc').value, is_public: isPublic });
                    if(res.status === 'success') { showToast(res.message); navigate('admin_courses'); }
                });
                document.getElementById('editCourseForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const isPublic = document.getElementById('ec_public').checked;
                    const res = await fetchAPI('editCourse', { id: document.getElementById('ec_id').value, title: document.getElementById('ec_title').value, category: document.getElementById('ec_category').value, thumbnail: document.getElementById('ec_thumb').value, video: document.getElementById('ec_video').value, desc: document.getElementById('ec_desc').value, is_public: isPublic });
                    if(res.status === 'success') { showToast(res.message); navigate('admin_courses'); }
                });
            } else if (activeMenu === 'wablast') {
                document.getElementById('pullWAForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const id = document.getElementById('pw_id').value;
                    if(!id) { showToast('Pilih member!', 'error'); return; }
                    const res = await fetchAPI('editUser', { id: id, name: document.getElementById('pw_name').value, phone: document.getElementById('pw_phone').value });
                    if(res.status === 'success') { showToast('Kontak WA ditambahkan.'); navigate('admin_wablast'); }
                });
                document.getElementById('editWAForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const res = await fetchAPI('editUser', { id: document.getElementById('ew_id').value, name: document.getElementById('ew_name').value, phone: document.getElementById('ew_phone').value });
                    if(res.status === 'success') { showToast('Kontak WA diperbarui.'); navigate('admin_wablast'); }
                });
                document.getElementById('waBlastForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const msg = document.getElementById('wb_message').value;
                    const checkedBoxes = document.querySelectorAll('.wa-target-cb:checked');
                    if(checkedBoxes.length === 0) { showToast('Pilih setidaknya satu kontak.', 'error'); return; }
                    const targetIds = Array.from(checkedBoxes).map(cb => cb.value);
                    showConfirm('Kirim WA Blast', `Kirim pesan ke ${checkedBoxes.length} kontak terpilih?`, async () => {
                        const res = await fetchAPI('sendWABlast', { message: msg, targetIds: targetIds });
                        if(res.status === 'success') { showToast(res.message); document.getElementById('wb_message').value = ''; }
                    });
                });
            } else if (activeMenu === 'emailmarketing') {
                document.getElementById('pullEmailForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const id = document.getElementById('pe_id').value;
                    if(!id) { showToast('Pilih member!', 'error'); return; }
                    const res = await fetchAPI('editUser', { id: id, name: document.getElementById('pe_name').value, email: document.getElementById('pe_email').value });
                    if(res.status === 'success') { showToast('Kontak Email ditambahkan.'); navigate('admin_emailmarketing'); }
                });
                document.getElementById('editEmailForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const res = await fetchAPI('editUser', { id: document.getElementById('ee_id').value, name: document.getElementById('ee_name').value, email: document.getElementById('ee_email').value });
                    if(res.status === 'success') { showToast('Kontak Email diperbarui.'); navigate('admin_emailmarketing'); }
                });
                document.getElementById('emailBlastForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const subject = document.getElementById('eb_subject').value;
                    const attachment = document.getElementById('eb_attachment').value;
                    const msg = document.getElementById('eb_message').value;
                    const checkedBoxes = document.querySelectorAll('.email-target-cb:checked');
                    if(checkedBoxes.length === 0) { showToast('Pilih setidaknya satu kontak.', 'error'); return; }
                    const targetIds = Array.from(checkedBoxes).map(cb => cb.value);
                    showConfirm('Kirim Email Blast', `Kirim email ke ${checkedBoxes.length} kontak terpilih?`, async () => {
                        const res = await fetchAPI('sendEmailBlast', { subject: subject, attachment: attachment, message: msg, targetIds: targetIds });
                        if(res.status === 'success') { showToast(res.message); document.getElementById('eb_subject').value = ''; document.getElementById('eb_attachment').value = ''; document.getElementById('eb_message').value = ''; }
                    });
                });
            }
        }

        // --- GLOBAL ACTION METHODS ---
        window.changeTheme = async function(themeColor) {
            const res = await fetchAPI('updateSettings', { platformName: platformSettings.name, theme: themeColor, loginImage: platformSettings.loginImage, loginEffect: platformSettings.loginEffect });
            if (res.status === 'success') { platformSettings.theme = themeColor; applyTheme(themeColor); showToast('Tema warna diperbarui!'); navigate('admin_settings'); }
        }

        window.filterAdminCourses = function(category, btnElement) {
            const allBtns = document.querySelectorAll('.cat-filter-btn');
            allBtns.forEach(btn => { btn.classList.remove('bg-indigo-600', 'text-white', 'border-indigo-600'); btn.classList.add('bg-white', 'text-gray-600', 'border-gray-200'); });
            btnElement.classList.remove('bg-white', 'text-gray-600', 'border-gray-200'); btnElement.classList.add('bg-indigo-600', 'text-white', 'border-indigo-600');
            document.querySelectorAll('.course-card').forEach(card => card.style.display = (category === 'all' || card.getAttribute('data-category') === category) ? 'flex' : 'none');
        }

        window.filterMemberCourses = function(category, btnElement) {
            const allBtns = document.querySelectorAll('.mem-cat-filter-btn');
            allBtns.forEach(btn => { btn.classList.remove('bg-brand-600', 'text-white', 'border-brand-600'); btn.classList.add('bg-white', 'text-gray-600', 'border-gray-200'); });
            btnElement.classList.remove('bg-white', 'text-gray-600', 'border-gray-200'); btnElement.classList.add('bg-brand-600', 'text-white', 'border-brand-600');
            document.querySelectorAll('.member-course-card').forEach(card => card.style.display = (category === 'all' || card.getAttribute('data-category') === category) ? 'flex' : 'none');
        }

        window.selectMemberForWA = function(sel) { const opt = sel.options[sel.selectedIndex]; if(opt.value) { document.getElementById('pw_id').value = opt.value; document.getElementById('pw_name').value = opt.getAttribute('data-name'); document.getElementById('pw_phone').value = opt.getAttribute('data-phone'); } else { document.getElementById('pw_id').value = ''; document.getElementById('pw_name').value = ''; document.getElementById('pw_phone').value = ''; } }
        window.selectMemberForEmail = function(sel) { const opt = sel.options[sel.selectedIndex]; if(opt.value) { document.getElementById('pe_id').value = opt.value; document.getElementById('pe_name').value = opt.getAttribute('data-name'); document.getElementById('pe_email').value = opt.getAttribute('data-email'); } else { document.getElementById('pe_id').value = ''; document.getElementById('pe_name').value = ''; document.getElementById('pe_email').value = ''; } }
        window.editWAContact = function(id, name, phone) { document.getElementById('editWAFormContainer').classList.remove('hidden'); document.getElementById('ew_id').value = id; document.getElementById('ew_name').value = name; document.getElementById('ew_phone').value = phone; window.scrollTo({ top: 0, behavior: 'smooth' }); }
        window.editEmailContact = function(id, name, email) { document.getElementById('editEmailFormContainer').classList.remove('hidden'); document.getElementById('ee_id').value = id; document.getElementById('ee_name').value = name; document.getElementById('ee_email').value = email; window.scrollTo({ top: 0, behavior: 'smooth' }); }
        
        window.removeWAContact = async function(id, name) { showConfirm('Hapus Target WA', `Hapus kontak "${name}" dari target WA?`, async () => { const res = await fetchAPI('editUser', { id: id, phone: '' }); if(res.status === 'success') { showToast('Kontak dihapus.'); navigate('admin_wablast'); } }); }
        window.removeEmailContact = async function(id, name) { showConfirm('Hapus Target Email', `Hapus email "${name}" dari target Email?`, async () => { const res = await fetchAPI('editUser', { id: id, email: '' }); if(res.status === 'success') { showToast('Kontak dihapus.'); navigate('admin_emailmarketing'); } }); }
        
        window.toggleAllCheckboxes = function(className, isChecked) { document.querySelectorAll('.' + className).forEach(cb => cb.checked = isChecked); }

        window.generateMediaPickerHTML = function(db) {
            return `<div id="mediaPickerModal" class="fixed inset-0 bg-black/60 z-[60] hidden flex justify-center items-center p-4 backdrop-blur-sm"><div class="bg-white rounded-2xl shadow-2xl w-full max-w-5xl flex flex-col h-[85vh] overflow-hidden"><div class="p-5 border-b flex justify-between items-center"><h3 class="font-bold text-lg"><i class="fas fa-photo-video text-teal-500 mr-2"></i> Pilih Media</h3><button onclick="closeMediaPicker()" class="text-gray-400 hover:text-red-500 w-8 h-8 rounded-full border"><i class="fas fa-times"></i></button></div><div class="p-6 overflow-y-auto flex-grow grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">${db.mediaLibrary && db.mediaLibrary.length > 0 ? db.mediaLibrary.map(m => `<div class="border rounded-xl overflow-hidden cursor-pointer hover:border-teal-500 hover:shadow-lg transition-all group relative flex flex-col" onclick="selectMedia('${String(m.url || '')}')"><div class="h-28 bg-gray-100 relative overflow-hidden">${m.type === 'image' ? `<img src="${String(m.url || '')}" class="w-full h-full object-cover group-hover:scale-110 transition">` : `<div class="w-full h-full flex justify-center items-center text-gray-300 text-4xl"><i class="fas fa-file-alt"></i></div>`}<div class="absolute inset-0 bg-teal-600 bg-opacity-0 group-hover:bg-opacity-20 transition flex justify-center items-center"><i class="fas fa-check-circle text-white opacity-0 group-hover:opacity-100 text-3xl transform scale-50 group-hover:scale-100 transition"></i></div></div><div class="p-3 text-[11px] font-bold text-gray-600 truncate text-center bg-white">${String(m.name || '')}</div></div>`).join('') : '<div class="col-span-full text-center text-gray-400 py-12"><p class="font-medium text-sm">Library kosong.</p></div>'}</div></div></div>`;
        }

        let currentMediaTargetId = null;
        window.openMediaPicker = function(targetId) { currentMediaTargetId = targetId; document.getElementById('mediaPickerModal').classList.remove('hidden'); }
        window.closeMediaPicker = function() { document.getElementById('mediaPickerModal').classList.add('hidden'); currentMediaTargetId = null; }
        window.selectMedia = function(url) { if(currentMediaTargetId) document.getElementById(currentMediaTargetId).value = url; closeMediaPicker(); }

        window.switchMediaTab = function(mode) {
            document.getElementById('amed_mode').value = mode;
            if(mode === 'url') {
                document.getElementById('tab_url').className = "px-5 py-2.5 bg-teal-50 text-teal-700 rounded-lg font-bold transition text-sm";
                document.getElementById('tab_upload').className = "px-5 py-2.5 text-gray-500 hover:bg-gray-50 rounded-lg font-bold transition flex items-center text-sm";
                document.getElementById('div_url').classList.remove('hidden'); document.getElementById('div_upload').classList.add('hidden');
            } else {
                document.getElementById('tab_upload').className = "px-5 py-2.5 bg-teal-50 text-teal-700 rounded-lg font-bold transition flex items-center text-sm";
                document.getElementById('tab_url').className = "px-5 py-2.5 text-gray-500 hover:bg-gray-50 rounded-lg font-bold transition text-sm";
                document.getElementById('div_upload').classList.remove('hidden'); document.getElementById('div_url').classList.add('hidden');
            }
        }

        window.deleteMedia = async function(id) { showConfirm('Hapus Media', 'Hapus media ini dari Library?', async () => { const res = await fetchAPI('deleteMedia', { id: id }); if(res.status === 'success') { showToast(res.message); navigate('admin_media'); } }); }
        window.copyToClipboard = function(text) { navigator.clipboard.writeText(text).then(() => showToast('URL berhasil disalin!')).catch(() => showToast('Gagal menyalin URL', 'error')); }

        window.editUser = function(id, name, email, phone) { document.getElementById('editUserFormContainer').classList.remove('hidden'); document.getElementById('eu_id').value = id; document.getElementById('eu_name').value = name; document.getElementById('eu_email').value = email; document.getElementById('eu_phone').value = phone; window.scrollTo({ top: 0, behavior: 'smooth' }); }
        window.deleteUser = async function(id, name) { showConfirm('Hapus Member', `Hapus member "${name}"?`, async () => { const res = await fetchAPI('deleteUser', { userId: id }); if(res.status === 'success') { showToast(res.message); const currentMenu = document.getElementById('waBlastForm') ? 'admin_wablast' : (document.getElementById('emailBlastForm') ? 'admin_emailmarketing' : 'admin_users'); navigate(currentMenu); } }); }
        window.toggleUserStatus = async function(id, newStatus) { const msg = newStatus === 'active' ? 'Aktifkan member ini kembali?' : 'Nonaktifkan member ini?'; const title = newStatus === 'active' ? 'Aktifkan Akun' : 'Nonaktifkan Akun'; showConfirm(title, msg, async () => { const res = await fetchAPI('toggleUserStatus', { id: id, status: newStatus }); if(res.status === 'success') { showToast(res.message); navigate('admin_users'); } }); }

        window.editProduct = function(id, title, category, price, thumbnail, url, demo_url, desc, wa_group, btn_config_str) {
            document.getElementById('editProdFormContainer').classList.remove('hidden'); document.getElementById('addProdFormContainer').classList.add('hidden'); document.getElementById('manageCategoryContainer').classList.add('hidden');
            document.getElementById('ep_id').value = id; document.getElementById('ep_title').value = title; document.getElementById('ep_category').value = category; document.getElementById('ep_price').value = price; document.getElementById('ep_thumb').value = thumbnail; document.getElementById('ep_url').value = url; document.getElementById('ep_demo').value = demo_url; document.getElementById('ep_desc').value = desc; document.getElementById('ep_wa_group').value = wa_group || '';
            let config = {}; try { config = JSON.parse(btn_config_str); } catch(e){}
            document.getElementById('ep_btn1_label').value = config.btn1_label || ''; document.getElementById('ep_btn1_color').value = config.btn1_color || 'emerald'; document.getElementById('ep_btn2_label').value = config.btn2_label || ''; document.getElementById('ep_btn2_color').value = config.btn2_color || 'outline'; document.getElementById('ep_btn3_show').checked = config.btn3_show || false; document.getElementById('ep_btn3_label').value = config.btn3_label || ''; document.getElementById('ep_btn3_url').value = config.btn3_url || ''; document.getElementById('ep_btn3_color').value = config.btn3_color || 'blue';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        window.deleteProduct = async function(id, title) { showConfirm('Hapus Karya', `Hapus karya "${title}"?`, async () => { const res = await fetchAPI('deleteProduct', { id: id }); if(res.status === 'success') { showToast(res.message); navigate('admin_products'); } }); }

        window.editCourse = function(id, title, category, thumbnail, video, desc, is_public) {
            document.getElementById('editCourseFormContainer').classList.remove('hidden'); document.getElementById('addCourseFormContainer').classList.add('hidden'); document.getElementById('manageCourseCategoryContainer').classList.add('hidden');
            document.getElementById('ec_id').value = id; document.getElementById('ec_title').value = title; document.getElementById('ec_category').value = category; document.getElementById('ec_thumb').value = thumbnail; document.getElementById('ec_video').value = video; document.getElementById('ec_desc').value = desc; 
            document.getElementById('ec_public').checked = (is_public === 'true' || is_public === true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        window.deleteCourse = async function(id, title) { showConfirm('Hapus Course', `Apakah Anda yakin ingin menghapus course "${title}"?`, async () => { const res = await fetchAPI('deleteCourse', { id: id }); if(res.status === 'success') { showToast(res.message); navigate('admin_courses'); } }); }

        window.editCategoryPrompt = async function(id, oldName) { showPrompt("Edit Nama Kategori:", oldName, async (newName) => { if (newName && newName.trim() !== "" && newName !== oldName) { const res = await fetchAPI('editCategory', { id: id, name: newName }); if(res.status === 'success') { showToast(res.message); navigate('admin_products'); } } }); }
        window.deleteCategory = async function(id, name) { showConfirm('Hapus Kategori', `Apakah Anda yakin ingin menghapus kategori "${name}"?`, async () => { const res = await fetchAPI('deleteCategory', { id: id }); if(res.status === 'success') { showToast(res.message); navigate('admin_products'); } }); }

        window.editCourseCategoryPrompt = async function(id, oldName) { showPrompt("Edit Nama Kategori Course:", oldName, async (newName) => { if (newName && newName.trim() !== "" && newName !== oldName) { const res = await fetchAPI('editCourseCategory', { id: id, name: newName }); if(res.status === 'success') { showToast(res.message); navigate('admin_courses'); } } }); }
        window.deleteCourseCategory = async function(id, name) { showConfirm('Hapus Kategori Course', `Apakah Anda yakin ingin menghapus kategori course "${name}"?`, async () => { const res = await fetchAPI('deleteCourseCategory', { id: id }); if(res.status === 'success') { showToast(res.message); navigate('admin_courses'); } }); }

        window.editInfo = function(id, title, image, content, is_public) { 
            document.getElementById('editInfoFormContainer').classList.remove('hidden'); document.getElementById('ei_id').value = id; document.getElementById('ei_title').value = title; document.getElementById('ei_image').value = image; document.getElementById('ei_content').value = content; 
            document.getElementById('ei_public').checked = (is_public === 'true' || is_public === true);
            window.scrollTo({ top: 0, behavior: 'smooth' }); 
        }
        window.deleteInfo = async function(id) { showConfirm('Hapus Informasi', `Apakah Anda yakin ingin menghapus informasi ini?`, async () => { const res = await fetchAPI('deleteAnnouncement', { id: id }); if(res.status === 'success') { showToast(res.message); navigate('admin_information'); } }); }

        // ==========================================
        // INITIALIZATION
        // ==========================================
        async function initApp() {
            const savedUser = localStorage.getItem('sellora_user') || sessionStorage.getItem('sellora_user');
            if (savedUser) { try { currentUser = JSON.parse(savedUser); } catch(e) { currentUser = null; } }

            try {
                const res = await fetchAPI('getSettings');
                if (res && res.status === 'success') {
                    platformSettings.name = res.data.platformName || 'Sellora';
                    platformSettings.theme = res.data.theme || 'purple';
                    platformSettings.loginImage = res.data.loginImage || 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800';
                    platformSettings.loginEffect = res.data.loginEffect !== undefined ? res.data.loginEffect : 'animate-bounce';
                    platformSettings.webLoginUrl = res.data.webLoginUrl || '';
                    platformSettings.fonnteToken = res.data.fonnteToken || '';
                    platformSettings.fonnteStatus = res.data.fonnteStatus || 'off';
                }
            } catch(e) { console.warn("Failed loading settings", e); }

            applyTheme(platformSettings.theme);
            
            // Arahkan ke dashboard jika sudah login, atau ke landing page jika belum.
            if (currentUser) { 
                navigate(currentUser.role === 'admin' ? 'admin_dashboard' : 'member_dashboard'); 
            } else { 
                navigate('landing'); 
            }
        }

        initApp();
    </script>
