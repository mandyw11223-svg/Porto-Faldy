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

        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                mobileMenuIcon.classList.replace('fa-bars', 'fa-xmark');
            } else {
                mobileMenu.classList.add('hidden');
                mobileMenuIcon.classList.replace('fa-xmark', 'fa-bars');
            }
        });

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
                    link.className = 'nav-link px-3.5 py-2 rounded-lg text-sm font-semibold text-primary-600 bg-primary-50/80 dark:text-white dark:bg-slate-800 transition-colors';
                } else {
                    link.className = 'nav-link px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-primary-600 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/80 transition-colors';
                }
            });

            // Perbarui status aktif menu Mobile
            document.querySelectorAll('.mobile-nav-link').forEach(link => {
                if (link.dataset.nav === sectionId) {
                    link.className = 'mobile-nav-link block px-4 py-3 rounded-xl text-base font-semibold bg-primary-50 dark:bg-slate-800 text-primary-600 dark:text-white';
                } else {
                    link.className = 'mobile-nav-link block px-4 py-3 rounded-xl text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-primary-50 dark:hover:bg-slate-800 hover:text-primary-600';
                }
            });

            // Tutup menu mobile otomatis setelah klik & gulir ke atas halaman
            mobileMenu.classList.add('hidden');
            mobileMenuIcon.classList.replace('fa-xmark', 'fa-bars');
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