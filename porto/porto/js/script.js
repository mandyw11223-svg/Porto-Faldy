/* ==========================================================================
   SCRIPT.JS - Logika Interaktif Portofolio
   ========================================================================== */

// 1. DATA PORTOFOLIO PROYEK
        const projectsData = [
    {
        id: 0,
        category: 'modul',
        categoryLabel: 'Modul Ajar',
        title: 'Modul Ajar',
        description: 'Panduan penggunaan permainan interaktif berbasis Google AI Studio untuk guru Sekolah Dasar.',
        tags: ['PDF', 'Google AI Studio', 'Pembelajaran Interaktif'],
        ctaText: 'Buka Modul',
        gradient: 'from-amber-500 to-orange-600',
        icon: '📘',
        url: 'assets/modul-ajar.pdf'
    },
    {
        id: 2,
        category: 'web',
        categoryLabel: 'Website',
        title: 'Petualangan Arena Juara',
        description: 'Permainan interaktif edukatif yang dapat digunakan sebagai pendamping modul ajar.',
        tags: ['Google AI Studio', 'Permainan Interaktif'],
        ctaText: 'Mainkan Demo',
        gradient: 'from-amber-500 to-orange-600',
        icon: '🏆',
        url: 'https://petualangan-arena-juara.ai.studio/?utm_source=chatgpt.com'
    },
    {
        id: 3,
        category: 'web',
        categoryLabel: 'Website',
        title: 'Petualangan Pulau Pecahan',
        description: 'Permainan interaktif untuk membantu peserta didik kelas III memahami materi pecahan.',
        tags: ['Matematika', 'Google AI Studio'],
        ctaText: 'Mainkan Demo',
        gradient: 'from-sky-500 to-blue-700',
        icon: '🏝️',
        url: 'https://petualangan-pulau-pecahan.ai.studio/?utm_source=chatgpt.com'
    },
    {
        id: 4,
        category: 'web',
        categoryLabel: 'Website',
        title: 'Petualangan Mengenal Alam',
        description: 'Permainan interaktif untuk membantu peserta didik kelas III mengenal materi IPA tentang alam.',
        tags: ['IPA Kelas III', 'Google AI Studio'],
        ctaText: 'Mainkan Demo',
        gradient: 'from-emerald-500 to-teal-700',
        icon: '🌿',
        url: 'https://petualangan-mengenal-alam.ai.studio/?utm_source=chatgpt.com'
    },
    {
        id: 5,
        category: '3d',
        categoryLabel: '3D Desainer',
        title: '3D Desainer',
        description: 'Karya desain 3D dalam video portofolio.',
        tags: ['Desain 3D', 'YouTube'],
        ctaText: 'Tonton Video',
        gradient: 'from-violet-600 to-indigo-800',
        icon: '🧊',
        url: 'https://youtu.be/9IzNBCxyAHQ?si=VlDC1kx8KeEZlx1U'
    },
    {
        id: 6,
        category: 'modul',
        categoryLabel: 'Modul Ajar',
        title: 'Menjaga Lingkungan',
        description: 'Karya pembelajaran interaktif bertema menjaga lingkungan.',
        tags: ['Pembelajaran Interaktif', 'Teknologi Pendidikan'],
        ctaText: 'Lihat Karya',
        gradient: 'from-emerald-500 to-teal-700',
        icon: '🌱',
        url: 'https://pamerankarya.teknologipendidikan.or.id/work/menjaga-lingkungan-7c7c8?utm_source=copy_link&utm_medium=social&utm_campaign=work_share&utm_content=menjaga_lingkungan'
    },
            {
                id: 1,
                category: 'web',
                categoryLabel: 'Website',
                title: 'Faldy Project',
                description: 'Proyek web Faldy yang dipublikasikan melalui GitHub Pages.',
                tags: ['Website', 'GitHub Pages'],
                ctaText: 'Kunjungi Proyek',
                gradient: 'from-indigo-600 to-sky-700',
                icon: '🌐',
                url: 'https://mandyw11223-svg.github.io/Faldy-Project/'
            }
        ];

        // 2. RENDER KARTU PROYEK KE GRID
        function renderProjects(filter = 'all') {
            const grid = document.getElementById('projects-grid');
            grid.innerHTML = '';

            const filtered = filter === 'all' 
                ? projectsData 
                : projectsData.filter(p => p.category === filter);

            filtered.forEach(project => {
                const tagsHtml = project.tags.map(tag => 
                    `<span class="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60">${tag}</span>`
                ).join('');

                const card = document.createElement('article');
                card.className = 'project-card group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 flex flex-col cursor-pointer';
                card.onclick = () => window.open(project.url, '_blank', 'noopener,noreferrer');

                card.innerHTML = `
                    <!-- Thumbnail Rasio 16:9 -->
                    <div class="relative aspect-video bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between overflow-hidden">
                        <div class="flex items-center justify-between relative z-10">
                            <span class="px-2.5 py-1 rounded-lg bg-black/30 backdrop-blur-md text-white text-[11px] font-bold tracking-wide">
                                ${project.categoryLabel}
                            </span>
                            <span class="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white text-xs group-hover:bg-white group-hover:text-slate-900 transition-colors">
                                <i class="fas fa-arrow-up-right-from-square"></i>
                            </span>
                        </div>
                        <div class="my-auto text-center relative z-10 transform group-hover:scale-110 transition-transform duration-300">
                            <span class="text-5xl drop-shadow-md">${project.icon}</span>
                        </div>
                        <!-- Pola Dekoratif -->
                        <div class="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/10 pointer-events-none"></div>
                    </div>

                    <!-- Konten Kartu -->
                    <div class="p-5 sm:p-6 flex-1 flex flex-col">
                        <!-- Tag/Badge Alat -->
                        <div class="flex flex-wrap gap-1.5 mb-3">
                            ${tagsHtml}
                        </div>

                        <!-- Judul Proyek -->
                        <h3 class="font-heading text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mb-2">
                            ${project.title}
                        </h3>

                        <!-- Deskripsi Singkat 2 Baris -->
                        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-5 flex-1">
                            ${project.description}
                        </p>

                        <!-- Tombol Aksi -->
                        <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                            <span class="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary-600 dark:text-primary-400 group-hover:translate-x-1 transition-transform">
                                <i class="fas fa-arrow-up-right-from-square"></i>
                                <span>${project.ctaText}</span>
                            </span>
                            <span class="text-[11px] text-slate-400">Buka situs</span>
                        </div>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        // 3. FILTER KATEGORI PROYEK
        function filterProjects(category) {
            const buttons = document.querySelectorAll('.filter-btn');
            buttons.forEach(btn => {
                if (btn.dataset.filter === category) {
                    btn.className = 'filter-btn active px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-primary-600 text-white shadow-sm transition-all';
                } else {
                    btn.className = 'filter-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all';
                }
            });
            renderProjects(category);
        }

        // 4. PENGALIH DARK / LIGHT MODE
        function toggleTheme() {
            const html = document.documentElement;
            html.classList.toggle('dark');
            const isDark = html.classList.contains('dark');
            localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
        }

        // Terapkan tema tersimpan saat halaman dimuat
        if (localStorage.getItem('portfolio-theme') === 'dark' || 
            (!localStorage.getItem('portfolio-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            document.documentElement.classList.add('dark');
        }

        document.getElementById('theme-toggle-desktop').addEventListener('click', toggleTheme);
        document.getElementById('theme-toggle-mobile').addEventListener('click', toggleTheme);

        // 5. HAMBURGER MENU MOBILE & NAVIGASI HALAMAN (SPA)
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const mobileMenuIcon = document.getElementById('mobile-menu-icon');
        const navbarPill = document.querySelector('.navbar-pill');

        function closeMobileMenu() {
            mobileMenu.classList.add('hidden');
            mobileMenuIcon.classList.replace('fa-xmark', 'fa-bars');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mobileMenuBtn.setAttribute('aria-label', 'Buka Menu Navigasi');
        }

        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden', !isHidden);
            mobileMenuIcon.classList.replace(isHidden ? 'fa-bars' : 'fa-xmark', isHidden ? 'fa-xmark' : 'fa-bars');
            mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
            mobileMenuBtn.setAttribute('aria-label', isHidden ? 'Tutup Menu Navigasi' : 'Buka Menu Navigasi');
        });

        document.addEventListener('click', event => {
            if (!(event.target instanceof Element) || !navbarPill.contains(event.target)) {
                closeMobileMenu();
            }
        });

        function updateDesktopNavIndicator(sectionId) {
            const nav = document.querySelector('.navbar-desktop');
            const activeLink = nav && nav.querySelector(`[data-nav="${sectionId}"]`);
            const indicator = nav && nav.querySelector('.nav-active-indicator');
            if (!activeLink || !indicator) return;

            indicator.style.width = `${activeLink.offsetWidth}px`;
            indicator.style.transform = `translate3d(${activeLink.offsetLeft}px, -50%, 0)`;
        }

        function syncNavbarScrollState() {
            const isScrolled = window.scrollY > 40;
            navbarPill.classList.toggle('is-scrolled', isScrolled);
            if (isScrolled) closeMobileMenu();
        }

        window.addEventListener('scroll', syncNavbarScrollState, { passive: true });
        window.addEventListener('resize', () => {
            const activeLink = document.querySelector('.navbar-desktop .nav-link.font-semibold');
            if (activeLink) updateDesktopNavIndicator(activeLink.dataset.nav);
            if (window.innerWidth >= 768) closeMobileMenu();
        });
        window.addEventListener('load', () => {
            const activeLink = document.querySelector('.navbar-desktop .nav-link.font-semibold');
            if (activeLink) updateDesktopNavIndicator(activeLink.dataset.nav);
        });
        syncNavbarScrollState();

        const hero = document.getElementById('beranda');
        const heroParallaxLayers = hero.querySelectorAll('.hero-parallax-layer');
        const heroScrollIndicator = hero.querySelector('.hero-scroll-indicator');
        // Sesuaikan angka ini untuk mengatur kecepatan gerak vertikal tiap layer.
        const heroParallaxSpeeds = { background: 0.15, photo: 0.25, text: 0.45 };
        const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const mouseParallaxEnabled = !coarsePointer && !reducedMotion;
        let targetPointerX = 0;
        let targetPointerY = 0;
        let pointerX = 0;
        let pointerY = 0;
        let heroParallaxFrame = 0;

        function renderHeroParallax() {
            heroParallaxFrame = 0;
            const heroVisible = !hero.classList.contains('hidden');
            const scrollOffset = heroVisible && !reducedMotion ? Math.max(0, window.scrollY) : 0;
            const entranceOpacity = document.body.classList.contains('is-visible') ? 1 : 0;

            if (!heroVisible || !mouseParallaxEnabled) {
                targetPointerX = 0;
                targetPointerY = 0;
            }

            if (mouseParallaxEnabled) {
                pointerX += (targetPointerX - pointerX) * 0.14;
                pointerY += (targetPointerY - pointerY) * 0.14;
            } else {
                pointerX = 0;
                pointerY = 0;
            }

            const desktopScale = window.innerWidth >= 1024 && !reducedMotion ? 1.03 : 1;
            heroParallaxLayers.forEach(layer => {
                const layerName = layer.dataset.parallaxLayer;
                const speed = heroParallaxSpeeds[layerName] || 0;
                const mouseStrength = layerName === 'background' ? 12 : layerName === 'photo' ? -18 : 0;
                const x = pointerX * mouseStrength;
                const y = -scrollOffset * speed + pointerY * mouseStrength;
                const scale = layerName === 'photo' ? desktopScale : 1;

                layer.style.transform =
                    `translate3d(var(--hero-entry-x, 0px), 0, 0) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) ` +
                    'translate(var(--tw-translate-x), var(--tw-translate-y)) ' +
                    'rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) ' +
                    `scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y)) scale(${scale})`;

                if (layer.classList.contains('hero-parallax-text')) {
                    layer.style.opacity = String(entranceOpacity * Math.max(0, 1 - scrollOffset / 260));
                }
            });

            if (heroScrollIndicator) {
                heroScrollIndicator.style.opacity = String(entranceOpacity * Math.max(0, 1 - scrollOffset / 180));
            }

            if (mouseParallaxEnabled &&
                (Math.abs(targetPointerX - pointerX) > 0.001 || Math.abs(targetPointerY - pointerY) > 0.001)) {
                requestHeroParallax();
            }
        }

        function requestHeroParallax() {
            if (!heroParallaxFrame) {
                heroParallaxFrame = window.requestAnimationFrame(renderHeroParallax);
            }
        }

        if (mouseParallaxEnabled) {
            hero.addEventListener('pointermove', event => {
                const bounds = hero.getBoundingClientRect();
                targetPointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
                targetPointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
                requestHeroParallax();
            });

            hero.addEventListener('pointerleave', () => {
                targetPointerX = 0;
                targetPointerY = 0;
                requestHeroParallax();
            });
        }

        window.addEventListener('scroll', requestHeroParallax, { passive: true });
        window.addEventListener('resize', requestHeroParallax);
        requestHeroParallax();

        function navigateTo(sectionId) {
            // Sembunyikan semua halaman
            document.querySelectorAll('.page-section').forEach(sec => {
                sec.classList.add('hidden');
            });

            // Tampilkan halaman yang dipilih
            const target = document.getElementById(sectionId);
            if (target) {
                target.classList.remove('hidden');
            }

            // Perbarui status aktif menu Desktop
            document.querySelectorAll('.nav-link').forEach(link => {
                if (link.dataset.nav === sectionId) {
                    link.className = 'nav-link px-3.5 py-2 rounded-lg text-sm font-semibold text-primary-600 dark:text-white transition-colors';
                } else {
                    link.className = 'nav-link px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-primary-600 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/80 transition-colors';
                }
            });
            updateDesktopNavIndicator(sectionId);

            // Perbarui status aktif menu Mobile
            document.querySelectorAll('.mobile-nav-link').forEach(link => {
                if (link.dataset.nav === sectionId) {
                    link.className = 'mobile-nav-link block px-4 py-3 rounded-xl text-base font-semibold bg-primary-50 dark:bg-slate-800 text-primary-600 dark:text-white';
                } else {
                    link.className = 'mobile-nav-link block px-4 py-3 rounded-xl text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-600';
                }
            });

            // Tutup menu mobile otomatis setelah klik & gulir ke atas halaman
            closeMobileMenu();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // 6. FITUR SALIN EMAIL SATU KLIK (MENGGUNAKAN EXEC COMMAND UNTUK KOMPATIBILITAS IFRAME)
        function copyEmail() {
            const emailText = document.getElementById('email-text').innerText.trim();
            const tempInput = document.createElement('textarea');
            tempInput.value = emailText;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);

            const copyBtn = document.getElementById('copy-email-btn');
            const copyIcon = document.getElementById('copy-icon');
            const copyLabel = document.getElementById('copy-label');

            copyBtn.classList.remove('bg-white', 'text-primary-700');
            copyBtn.classList.add('bg-emerald-400', 'text-slate-950');
            copyIcon.className = 'fas fa-check';
            copyLabel.textContent = 'Tersalin!';

            setTimeout(() => {
                copyBtn.classList.add('bg-white', 'text-primary-700');
                copyBtn.classList.remove('bg-emerald-400', 'text-slate-950');
                copyIcon.className = 'fas fa-copy';
                copyLabel.textContent = 'Salin Email';
            }, 2500);
        }

        // 7. UNDUH ZIP PROYEK & TOAST NOTIFICATION
        async function downloadProjectZip() {
            try {
                if (typeof JSZip === 'undefined') {
                    showToast('Memuat modul ZIP, silakan coba sesaat lagi...');
                    return;
                }

                showToast('Menyiapkan paket struktur HTML, CSS & JS (.zip)...');

                const zip = new JSZip();

                // 1. Ekstrak konten CSS kustom & buat file css/style.css
                const styleTag = document.querySelector('head style');
                const cssContent = `/* ==========================================================================\n` +
                    `   STYLE.CSS - Portofolio 2D Game Developer & Instructional Designer\n` +
                    `   ========================================================================== */\n\n` +
                    (styleTag ? styleTag.textContent.trim() : '');

                // 2. Ekstrak konten JavaScript utama & buat file js/script.js
                const bodyScripts = Array.from(document.querySelectorAll('body script'));
                const mainScriptTag = bodyScripts[bodyScripts.length - 1];
                const jsContent = `/* ==========================================================================\n` +
                    `   SCRIPT.JS - Logika Interaktif Portofolio\n` +
                    `   ========================================================================== */\n\n` +
                    (mainScriptTag ? mainScriptTag.textContent.trim() : '');

                // 3. Susun ulang index.html bersih yang memanggil css/style.css dan js/script.js
                const clonedDoc = document.documentElement.cloneNode(true);
                const clonedStyle = clonedDoc.querySelector('head style');
                if (clonedStyle) {
                    const linkCss = document.createElement('link');
                    linkCss.setAttribute('rel', 'stylesheet');
                    linkCss.setAttribute('href', 'css/style.css');
                    clonedStyle.replaceWith(linkCss);
                }

                const clonedBodyScripts = Array.from(clonedDoc.querySelectorAll('body script'));
                const clonedMainScript = clonedBodyScripts[clonedBodyScripts.length - 1];
                if (clonedMainScript) {
                    const scriptSrc = document.createElement('script');
                    scriptSrc.setAttribute('src', 'js/script.js');
                    clonedMainScript.replaceWith(scriptSrc);
                }

                // Bersihkan elemen dinamis hasil render awal agar dirender segar oleh js/script.js
                const clonedGrid = clonedDoc.querySelector('#projects-grid');
                if (clonedGrid) clonedGrid.innerHTML = '';

                const cleanHtmlContent = '<!DOCTYPE html>\n' + clonedDoc.outerHTML;

                // 4. File dokumentasi README.md
                const readmeContent = `# Portofolio Web - Arya Pratama\n\n` +
                    `Paket situs web portofolio responsif (Mobile & Desktop) yang telah dipisahkan ke dalam struktur HTML, CSS, dan JavaScript.\n\n` +
                    `## Struktur Folder\n` +
                    `- \`index.html\` : Struktur utama halaman web (Beranda, Proyek, Keahlian, Tentang, Kontak).\n` +
                    `- \`css/style.css\` : Gaya kustom, animasi kartu, dan efek masking foto profil.\n` +
                    `- \`js/script.js\` : Logika navigasi halaman, daftar proyek, dan pengalih Dark/Light mode.\n` +
                    `- \`assets/modul-ajar.pdf\` : Modul ajar permainan interaktif berbasis Google AI Studio.\n` +
                    `- \`assets/cv-muchammad-refaldy-firdaus-sofan.pdf\` : CV Muchammad Refaldy Firdaus Sofan.\n\n` +
                    `## Cara Menjalankan\n` +
                    `1. Ekstrak seluruh isi file \`portofolio-web.zip\` ke dalam satu folder.\n` +
                    `2. Buka \`index.html\` menggunakan browser (Chrome, Edge, Safari, atau Firefox).\n`;

                // Masukkan semua file ke dalam arsip ZIP
                zip.file('index.html', cleanHtmlContent);
                zip.file('css/style.css', cssContent);
                zip.file('js/script.js', jsContent);
                const moduleResponse = await fetch('assets/modul-ajar.pdf');
                if (!moduleResponse.ok) {
                    throw new Error(`Gagal memuat PDF modul: ${moduleResponse.status}`);
                }
                zip.file('assets/modul-ajar.pdf', await moduleResponse.blob());
                const cvResponse = await fetch('assets/cv-muchammad-refaldy-firdaus-sofan.pdf');
                if (!cvResponse.ok) {
                    throw new Error(`Gagal memuat CV PDF: ${cvResponse.status}`);
                }
                zip.file('assets/cv-muchammad-refaldy-firdaus-sofan.pdf', await cvResponse.blob());
                zip.file('README.md', readmeContent);

                const blob = await zip.generateAsync({ type: 'blob' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'portofolio-web.zip';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);

                showToast('Berhasil! ZIP proyek dan file PDF terunduh.');
            } catch (err) {
                console.error(err);
                showToast('Gagal membuat file ZIP. Silakan coba lagi.');
            }
        }

        function showToast(message) {
            const toast = document.getElementById('toast-notification');
            const toastMsg = document.getElementById('toast-message');
            if (!toast || !toastMsg) return;
            toastMsg.textContent = message;

            toast.classList.remove('translate-y-24', 'opacity-0');
            toast.classList.add('translate-y-0', 'opacity-100');

            setTimeout(() => {
                toast.classList.add('translate-y-24', 'opacity-0');
                toast.classList.remove('translate-y-0', 'opacity-100');
            }, 3000);
        }

        // Render awal proyek saat halaman dimuat
        document.addEventListener('DOMContentLoaded', () => {
            renderProjects('all');
        });

        const preloader = document.getElementById('preloader');
        if (preloader) {
            const preloaderName = 'Muchammad Refaldy Firdaus Sofan';
            const typedName = document.getElementById('preloader-typed');
            const progressTrack = document.getElementById('preloader-progress-track');
            const progressFill = document.getElementById('preloader-progress-fill');
            const progressPercent = document.getElementById('preloader-percent');
            const root = document.documentElement;
            const savedScrollY = window.scrollY;
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const progressDuration = prefersReducedMotion ? 0 : 2400;
            const typingDuration = prefersReducedMotion ? 0 : 2100;
            const startTime = performance.now();

            root.classList.add('preloader-active');

            function removePreloader() {
                preloader.classList.add('is-leaving');
                window.setTimeout(() => {
                    preloader.remove();
                    root.classList.remove('preloader-active');

                    const previousScrollBehavior = root.style.scrollBehavior;
                    root.style.scrollBehavior = 'auto';
                    window.scrollTo(0, savedScrollY);
                    root.style.scrollBehavior = previousScrollBehavior;
                }, prefersReducedMotion ? 0 : 700);
            }

            function startHeroReveal() {
                document.body.classList.add('is-visible');
                window.setTimeout(() => {
                    document.body.classList.add('hero-entrance-settled');
                }, prefersReducedMotion ? 0 : 1600);
                renderHeroParallax();
                removePreloader();
            }

            function animatePreloader(timestamp) {
                const elapsed = timestamp - startTime;
                const progress = progressDuration === 0 ? 1 : Math.min(elapsed / progressDuration, 1);
                const typedCharacters = typingDuration === 0
                    ? preloaderName.length
                    : Math.min(Math.floor((elapsed / typingDuration) * preloaderName.length), preloaderName.length);
                const percentage = Math.round(progress * 100);

                typedName.textContent = preloaderName.slice(0, typedCharacters);
                progressFill.style.width = `${percentage}%`;
                progressPercent.textContent = `${percentage}%`;
                progressTrack.setAttribute('aria-valuenow', String(percentage));

                if (progress === 1 && typedCharacters === preloaderName.length) {
                    window.setTimeout(startHeroReveal, prefersReducedMotion ? 0 : 300);
                    return;
                }

                window.requestAnimationFrame(animatePreloader);
            }

            window.requestAnimationFrame(animatePreloader);
        }

        const cursorCanvas = document.getElementById('cursor-canvas');
        const cursorCanvasEnabled = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

        if (cursorCanvas && cursorCanvasEnabled) {
            const cursorContext = cursorCanvas.getContext('2d');
            if (!cursorContext) {
                throw new Error('Canvas 2D context is unavailable');
            }

            const trail = [];
            const sparkles = [];
            const maxTrailPoints = 20;
            const maxSparkles = 80;
            let canvasWidth = 0;
            let canvasHeight = 0;
            let pixelRatio = 1;
            let cursorAnimationFrame = 0;
            let lastFrameTime = 0;

            function resizeCursorCanvas() {
                pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
                canvasWidth = window.innerWidth;
                canvasHeight = window.innerHeight;
                cursorCanvas.width = Math.round(canvasWidth * pixelRatio);
                cursorCanvas.height = Math.round(canvasHeight * pixelRatio);
                cursorContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
            }

            function requestCursorFrame() {
                if (!cursorAnimationFrame) {
                    cursorAnimationFrame = window.requestAnimationFrame(renderCursorEffects);
                }
            }

            function addSparkle(x, y, now) {
                sparkles.push({
                    x: x + (Math.random() - 0.5) * 18,
                    y: y + (Math.random() - 0.5) * 18,
                    velocityX: (Math.random() - 0.5) * 34,
                    velocityY: (Math.random() - 0.5) * 34 - 8,
                    size: 1.2 + Math.random() * 2,
                    rotation: Math.random() * Math.PI,
                    rotationSpeed: (Math.random() - 0.5) * 3,
                    born: now,
                    duration: 600 + Math.random() * 400,
                    phase: Math.random() * Math.PI * 2
                });

                if (sparkles.length > maxSparkles) {
                    sparkles.shift();
                }
            }

            function drawSparkle(sparkle, opacity, scale) {
                cursorContext.save();
                cursorContext.translate(sparkle.x, sparkle.y);
                cursorContext.rotate(sparkle.rotation);
                cursorContext.scale(scale, scale);
                cursorContext.globalAlpha = opacity;
                cursorContext.fillStyle = '#e0e7ff';
                cursorContext.shadowColor = '#a5b4fc';
                cursorContext.shadowBlur = 9;
                cursorContext.beginPath();
                cursorContext.moveTo(0, -sparkle.size);
                cursorContext.lineTo(sparkle.size * 0.22, -sparkle.size * 0.22);
                cursorContext.lineTo(sparkle.size, 0);
                cursorContext.lineTo(sparkle.size * 0.22, sparkle.size * 0.22);
                cursorContext.lineTo(0, sparkle.size);
                cursorContext.lineTo(-sparkle.size * 0.22, sparkle.size * 0.22);
                cursorContext.lineTo(-sparkle.size, 0);
                cursorContext.lineTo(-sparkle.size * 0.22, -sparkle.size * 0.22);
                cursorContext.closePath();
                cursorContext.fill();
                cursorContext.restore();
            }

            function renderCursorEffects(timestamp) {
                cursorAnimationFrame = 0;
                const deltaTime = lastFrameTime
                    ? Math.min((timestamp - lastFrameTime) / 1000, 0.05)
                    : 0;
                lastFrameTime = timestamp;
                cursorContext.clearRect(0, 0, canvasWidth, canvasHeight);

                while (trail.length && timestamp - trail[0].time > 380) {
                    trail.shift();
                }

                cursorContext.lineCap = 'round';
                cursorContext.shadowColor = 'rgba(129, 140, 248, .9)';
                cursorContext.shadowBlur = 9;
                for (let i = 1; i < trail.length; i++) {
                    const start = trail[i - 1];
                    const end = trail[i];
                    const progress = i / (trail.length - 1);
                    const fade = Math.max(0, 1 - (timestamp - start.time) / 380);
                    const gradient = cursorContext.createLinearGradient(start.x, start.y, end.x, end.y);
                    gradient.addColorStop(0, 'rgba(99, 102, 241, 0)');
                    gradient.addColorStop(1, 'rgba(186, 230, 253, .95)');
                    cursorContext.globalAlpha = fade * progress;
                    cursorContext.strokeStyle = gradient;
                    cursorContext.lineWidth = 1.5 + progress;
                    cursorContext.beginPath();
                    cursorContext.moveTo(start.x, start.y);
                    cursorContext.lineTo(end.x, end.y);
                    cursorContext.stroke();
                }
                cursorContext.globalAlpha = 1;
                cursorContext.shadowBlur = 0;

                for (let i = sparkles.length - 1; i >= 0; i--) {
                    const sparkle = sparkles[i];
                    const age = timestamp - sparkle.born;
                    if (age >= sparkle.duration) {
                        sparkles.splice(i, 1);
                        continue;
                    }

                    sparkle.x += sparkle.velocityX * deltaTime;
                    sparkle.y += sparkle.velocityY * deltaTime;
                    sparkle.rotation += sparkle.rotationSpeed * deltaTime;
                    const progress = age / sparkle.duration;
                    const flicker = 0.72 + Math.sin(age * 0.025 + sparkle.phase) * 0.28;
                    drawSparkle(sparkle, (1 - progress) * flicker, 1 - progress * 0.55);
                }

                if (trail.length || sparkles.length) {
                    requestCursorFrame();
                } else {
                    lastFrameTime = 0;
                }
            }

            resizeCursorCanvas();
            window.addEventListener('resize', resizeCursorCanvas, { passive: true });
            window.addEventListener('mousemove', event => {
                const now = performance.now();
                trail.push({ x: event.clientX, y: event.clientY, time: now });
                if (trail.length > maxTrailPoints) {
                    trail.shift();
                }

                addSparkle(event.clientX, event.clientY, now);
                if (Math.random() < 0.3) {
                    addSparkle(event.clientX, event.clientY, now);
                }
                requestCursorFrame();
            });
            window.addEventListener('mouseleave', () => {
                trail.length = 0;
                requestCursorFrame();
            });
        }