document.addEventListener('DOMContentLoaded', () => {

        const navbar = document.querySelector('.navbar');
        const backToTop = document.querySelector('.back-to-top');
        const contactForm = document.querySelector('#contact-form');

        // =========================
        // Smooth Scrolling
        // =========================
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (event) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });

        // =========================
        // Scroll Animations
        // =========================
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
            });
        }, { threshold: 0.12 });

        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });

        // =========================
        // Navbar + Back-to-top behavior
        // =========================
        const updateScrollState = () => {
            const scrolled = window.scrollY > 60;

            if (navbar) {
            navbar.classList.toggle('scrolled', scrolled);
            }

            if (backToTop) {
            backToTop.classList.toggle('show', window.scrollY > 300);
            }
        };

        window.addEventListener('scroll', updateScrollState);
        updateScrollState();

        const themeToggle = document.querySelector('#theme-toggle');

        // Back-to-top click
        if (backToTop) {
            backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        const applyTheme = (theme) => {
            document.body.classList.toggle('dark-theme', theme === 'dark');
            if (!themeToggle) return;

            if (theme === 'dark') {
                themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
                themeToggle.setAttribute('aria-label', 'Switch to light mode');
            } else {
                themeToggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
                themeToggle.setAttribute('aria-label', 'Switch to dark mode');
            }
        };

        const loadTheme = () => {
            const storedTheme = localStorage.getItem('proint-theme');
            if (storedTheme) {
                applyTheme(storedTheme);
                return;
            }

            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            applyTheme(prefersDark ? 'dark' : 'light');
        };

        const toggleTheme = () => {
            const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
            applyTheme(nextTheme);
            localStorage.setItem('proint-theme', nextTheme);
        };

        if (themeToggle) {
            themeToggle.addEventListener('click', toggleTheme);
        }

        loadTheme();

        // =========================
        // Form Validation
        // =========================
        if (contactForm) {
            contactForm.addEventListener('submit', (event) => {
            const name = document.querySelector('#name');
            const email = document.querySelector('#email');
            const message = document.querySelector('#message');

            let isValid = true;

            // Name
            if (!name.value.trim()) {
                showError(name, 'Name is required');
                isValid = false;
            } else {
                clearError(name);
            }

            // Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
                showError(email, 'Enter a valid email');
                isValid = false;
            } else {
                clearError(email);
            }

            // Message
            if (!message.value.trim()) {
                showError(message, 'Message is required');
                isValid = false;
            } else {
                clearError(message);
            }

            if (!isValid) {
                event.preventDefault();
                return;
            }

            // Fake submission (until backend added)
            const action = contactForm.getAttribute('action') || '';
            if (!action.includes('formspree.io')) {
                event.preventDefault();
                alert('Form submitted successfully! (Connect backend later)');
                contactForm.reset();
            }
            });
        }

        });

        // =========================
        // Error Helpers
        // =========================
        function showError(input, message) {
        input.classList.add('is-invalid');

        let error = input.parentElement.querySelector('.error-msg');
        if (!error) {
            error = document.createElement('small');
            error.className = 'error-msg';
            input.parentElement.appendChild(error);
        }

        error.textContent = message;
        }

        function clearError(input) {
        input.classList.remove('is-invalid');

        const error = input.parentElement.querySelector('.error-msg');
        if (error) {
            error.remove();
        }
        }