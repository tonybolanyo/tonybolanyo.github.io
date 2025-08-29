// Theme toggle functionality
(function() {
    'use strict';

    // Theme management
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

    function getTheme() {
        return localStorage.getItem('theme') || (prefersDark.matches ? 'dark' : 'light');
    }

    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }

    function toggleTheme() {
        const currentTheme = getTheme();
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    }

    // Initialize theme
    setTheme(getTheme());

    // Theme toggle event listener
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Listen for system theme changes
    prefersDark.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });

    // Mobile menu functionality
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    function toggleMobileMenu() {
        const isOpen = mobileMenu.getAttribute('aria-hidden') === 'false';

        mobileMenu.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
        menuToggle.setAttribute('aria-expanded', isOpen ? 'false' : 'true');

        // Toggle menu animation classes
        if (isOpen) {
            mobileMenu.style.display = 'none';
        } else {
            mobileMenu.style.display = 'block';
        }
    }

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', toggleMobileMenu);

        // Close mobile menu when clicking on links
        const mobileMenuLinks = mobileMenu.querySelectorAll('a');
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.setAttribute('aria-hidden', 'true');
                menuToggle.setAttribute('aria-expanded', 'false');
                mobileMenu.style.display = 'none';
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.setAttribute('aria-hidden', 'true');
                menuToggle.setAttribute('aria-expanded', 'false');
                mobileMenu.style.display = 'none';
            }
        });
    }

    // Smooth animations for skill bars (CV page)
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-item__progress');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const width = bar.style.width;
                    bar.style.width = '0%';

                    // Animate to target width
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 100);

                    observer.unobserve(bar);
                }
            });
        }, { threshold: 0.5 });

        skillBars.forEach(bar => observer.observe(bar));
    }

    // Initialize skill bar animations when DOM is loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', animateSkillBars);
    } else {
        animateSkillBars();
    }

    // Enhanced accessibility - keyboard navigation
    function enhanceKeyboardNavigation() {
        // Add keyboard support for theme toggle
        if (themeToggle) {
            themeToggle.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleTheme();
                }
            });
        }

        // Add keyboard support for mobile menu toggle
        if (menuToggle) {
            menuToggle.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleMobileMenu();
                }
            });
        }

        // Trap focus in mobile menu when open
        if (mobileMenu) {
            const focusableElements = mobileMenu.querySelectorAll(
                'a[href], button, textarea, input, select'
            );

            if (focusableElements.length > 0) {
                const firstFocusable = focusableElements[0];
                const lastFocusable = focusableElements[focusableElements.length - 1];

                mobileMenu.addEventListener('keydown', (e) => {
                    if (mobileMenu.getAttribute('aria-hidden') === 'false') {
                        if (e.key === 'Tab') {
                            if (e.shiftKey) {
                                if (document.activeElement === firstFocusable) {
                                    e.preventDefault();
                                    lastFocusable.focus();
                                }
                            } else {
                                if (document.activeElement === lastFocusable) {
                                    e.preventDefault();
                                    firstFocusable.focus();
                                }
                            }
                        } else if (e.key === 'Escape') {
                            toggleMobileMenu();
                            menuToggle.focus();
                        }
                    }
                });
            }
        }
    }

    // Initialize keyboard navigation enhancements
    enhanceKeyboardNavigation();

    // Add loading states and micro-interactions
    function addMicroInteractions() {
        // Add loading state to buttons
        const buttons = document.querySelectorAll('.btn');

        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Don't add loading state to theme toggle or menu toggle
                if (this.id === 'theme-toggle' || this.id === 'menu-toggle') {
                    return;
                }

                // Add subtle scale animation
                this.style.transform = 'scale(0.98)';

                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            });
        });

        // Add hover effects to cards
        const cards = document.querySelectorAll('.experience-card, .cv, .project-card');

        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
            });

            card.addEventListener('mouseleave', function() {
                this.style.transform = '';
            });
        });
    }

    // Initialize micro-interactions
    addMicroInteractions();

    // Performance optimization - lazy load images
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');

        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // Initialize lazy loading
    lazyLoadImages();

    // Add scroll-based animations
    function addScrollAnimations() {
        const animatedElements = document.querySelectorAll(
            '.hero__text, .about__content, .experience-card, .cv-section, .project-card'
        );

        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            scrollObserver.observe(element);
        });
    }

    // Initialize scroll animations (respecting prefers-reduced-motion)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        addScrollAnimations();
    }

    // Console message for developers
    console.log(
        '%c👨‍💻 Tony Bolaño - Personal Website',
        'background: #2563eb; color: white; padding: 10px; border-radius: 5px; font-weight: bold;'
    );
    console.log(
        '%cBuilt with Eleventy, accessible design, and modern web standards.',
        'color: #64748b; font-style: italic;'
    );
    console.log('🔗 Source: https://github.com/tonybolanyo/tonybolanyo.github.io');

})();