      let currentLang = 'ar';

        function updateDocumentSeo() {
            document.documentElement.lang = currentLang;
            document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

            const title = document.querySelector('title');
            if (title) {
                title.textContent = title.getAttribute(`data-${currentLang}`);
            }

            const description = document.querySelector('meta[name="description"]');
            if (description) {
                description.setAttribute('content', description.getAttribute(`data-${currentLang}`));
            }

            const seoContent = [
                ['meta[property="og:title"]', 'title'],
                ['meta[property="og:description"]', 'description']
            ];
            seoContent.forEach(([selector]) => {
                const element = document.querySelector(selector);
                if (!element) return;
                const dataKey = selector.includes('description') ? 'description' : 'title';
                const localizedTitle = document.querySelector('title')?.textContent;
                const localizedDescription = description?.getAttribute('content');
                element.setAttribute('content', dataKey === 'title' ? localizedTitle : localizedDescription);
            });

            const twitterTitle = document.querySelector('meta[name="twitter:title"]');
            if (twitterTitle) {
                twitterTitle.setAttribute('content', document.querySelector('title')?.textContent);
            }

            const twitterDescription = document.querySelector('meta[name="twitter:description"]');
            if (twitterDescription) {
                twitterDescription.setAttribute('content', description?.getAttribute('content'));
            }

            const ogLocale = document.querySelector('meta[property="og:locale"]');
            if (ogLocale) {
                ogLocale.setAttribute('content', currentLang === 'ar' ? 'ar_LY' : 'en_US');
            }
        }

        function switchLanguage() {
            const body = document.body;
            const langToggle = document.getElementById('langToggle');
            const langText = document.getElementById('langText');
            const mainTitle = document.getElementById('mainTitle');
            
            if (currentLang === 'ar') {
                body.lang = 'en';
                body.dir = 'ltr';
                body.classList.add('en');
                currentLang = 'en';
                langText.textContent = 'AR';
                
                if (mainTitle) {
                    mainTitle.innerHTML = 'Libyan <span>Saffron</span>';
                }
            } else {
                body.lang = 'ar';
                body.dir = 'rtl';
                body.classList.remove('en');
                currentLang = 'ar';
                langText.textContent = 'EN';
                
                if (mainTitle) {
                    mainTitle.innerHTML = 'الزعفران <span>الليبي</span>';
                }
            }

            document.querySelectorAll('[data-ar][data-en]').forEach(el => {
                if (el.id === 'mainTitle') return;
                
                if (currentLang === 'ar') {
                    if (el.tagName === 'A' || el.tagName === 'BUTTON' || el.tagName === 'SPAN' || el.tagName === 'P' || el.tagName === 'H4') {
                        el.textContent = el.getAttribute('data-ar');
                    } else {
                        el.textContent = el.getAttribute('data-ar');
                    }
                } else {
                    if (el.tagName === 'A' || el.tagName === 'BUTTON' || el.tagName === 'SPAN' || el.tagName === 'P' || el.tagName === 'H4') {
                        el.textContent = el.getAttribute('data-en');
                    } else {
                        el.textContent = el.getAttribute('data-en');
                    }
                }
            });

            updateDocumentSeo();

            const backToTop = document.getElementById('backToTop');
            if (backToTop) {
                const label = currentLang === 'ar' ? 'العودة إلى أعلى الصفحة' : 'Back to top';
                backToTop.setAttribute('aria-label', label);
                backToTop.setAttribute('title', label);
            }
        }

        const navLinks = document.getElementById('navLinks');
        const menuToggle = document.getElementById('menuToggle');
        const backToTop = document.getElementById('backToTop');

        if (backToTop) {
            const updateBackToTopVisibility = () => {
                backToTop.classList.toggle('visible', window.scrollY > 300);
            };

            window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
            updateBackToTopVisibility();
        }

        function closeMenu() {
            if (!navLinks || !menuToggle) return;
            navLinks.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('menu-open');
        }

        function toggleMenu() {
            if (!navLinks || !menuToggle) return;
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            document.body.classList.toggle('menu-open', isOpen);
        }

        if (menuToggle) {
            menuToggle.addEventListener('click', toggleMenu);
        }

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                closeMenu();
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) closeMenu();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeMenu();
        });

        const contactForm = document.getElementById('contactForm');

        if (contactForm) {
            const productSelect = contactForm.elements.namedItem('product');
            const requestedProduct = new URLSearchParams(window.location.search).get('product');

            if (requestedProduct === 'threads' || requestedProduct === 'bulbs') {
                productSelect.value = requestedProduct;
            }

            contactForm.addEventListener('submit', (event) => {
                event.preventDefault();

                const formData = new FormData(contactForm);
                const english = document.body.lang === 'en';
                const product = productSelect.options[productSelect.selectedIndex].text;
                const name = formData.get('name').trim();
                const phone = formData.get('phone').trim();
                const email = formData.get('email').trim();
                const location = formData.get('location').trim();
                const details = formData.get('details').trim();
                const subject = english
                    ? `Saffron order inquiry: ${product}`
                    : `استفسار عن طلب الزعفران: ${product}`;
                const body = english
                    ? `Hello, I'd like to place an order.\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nDelivery location: ${location}\nProduct: ${product}${details ? `\nDetails: ${details}` : ''}`
                    : `مرحباً، أود تقديم طلب.\nالاسم: ${name}\nالهاتف: ${phone}\nالبريد الإلكتروني: ${email}\nموقع التوصيل: ${location}\nالمنتج: ${product}${details ? `\nالتفاصيل: ${details}` : ''}`;

                window.location.href = `mailto:The.libyan.saffron@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            });
        }