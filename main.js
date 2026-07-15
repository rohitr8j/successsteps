document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // Hero Slideshow with Manual Controls & Counter
    // ==========================================================================
    const slideshowContainer = document.getElementById('hero-slideshow-container');
    if (slideshowContainer) {
        const images = slideshowContainer.querySelectorAll('.slideshow-img');
        const prevBtn = document.getElementById('slideshow-prev-btn');
        const nextBtn = document.getElementById('slideshow-next-btn');
        const counterDisplay = document.getElementById('slideshow-counter-display');
        let currentIndex = 0;
        let slideInterval = null;

        const updateSlideshow = (newIndex) => {
            images[currentIndex].classList.remove('active');
            currentIndex = newIndex;
            images[currentIndex].classList.add('active');
            if (counterDisplay) {
                counterDisplay.textContent = `${currentIndex + 1} / ${images.length}`;
            }
        };

        const nextSlide = () => {
            const nextIndex = (currentIndex + 1) % images.length;
            updateSlideshow(nextIndex);
        };

        const prevSlide = () => {
            const prevIndex = (currentIndex - 1 + images.length) % images.length;
            updateSlideshow(prevIndex);
        };

        const startAutoPlay = () => {
            if (slideInterval) clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 4000); // Shift every 4 seconds
        };

        // Manual controls event handlers
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                startAutoPlay(); // Reset timer
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                startAutoPlay(); // Reset timer
            });
        }

        // Initialize slideshow
        if (images.length > 0) {
            if (counterDisplay) {
                counterDisplay.textContent = `1 / ${images.length}`;
            }
            if (images.length > 1) {
                startAutoPlay();
            }
        }
    }

    // ==========================================================================
    // Mobile Navigation Toggle
    // ==========================================================================
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (mobileMenuToggle && mobileNavDrawer) {
        const toggleMenu = () => {
            const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
            mobileNavDrawer.classList.toggle('active');
            mobileNavDrawer.setAttribute('aria-hidden', isExpanded);
            document.body.style.overflow = isExpanded ? 'auto' : 'hidden';
        };

        mobileMenuToggle.addEventListener('click', toggleMenu);

        // Close mobile drawer when link is clicked
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                mobileNavDrawer.classList.remove('active');
                mobileNavDrawer.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // ==========================================================================
    // Course Selection Tab Panels
    // ==========================================================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetPanelId = btn.getAttribute('aria-controls');
            
            // Remove active classes
            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
                panel.setAttribute('hidden', 'true');
            });

            // Set current active
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            
            const targetPanel = document.getElementById(targetPanelId);
            if (targetPanel) {
                targetPanel.removeAttribute('hidden');
                targetPanel.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // Form Validation & Submission Handling
    // ==========================================================================
    const form = document.getElementById('admission-form');
    const submitBtn = document.getElementById('submit-btn');
    const toast = document.getElementById('success-toast');

    // Validation patterns
    const phoneRegex = /^[6-9]\d{9}$/; // Standard Indian mobile pattern (10 digits starting with 6-9)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validateField = (input, errorId, validationFn) => {
        const parent = input.closest('.form-group');
        const isValid = validationFn(input.value.trim());

        if (parent) {
            if (isValid) {
                parent.classList.remove('invalid');
            } else {
                parent.classList.add('invalid');
            }
        }
        return isValid;
    };

    if (form) {
        // Individual field input validators
        const nameInput = document.getElementById('student-name');
        const phoneInput = document.getElementById('student-phone');
        const emailInput = document.getElementById('student-email');
        const programSelect = document.getElementById('selected-program');

        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Run validations
            const isNameValid = validateField(nameInput, 'name-error', val => val.length > 0);
            const isPhoneValid = validateField(phoneInput, 'phone-error', val => phoneRegex.test(val.replace(/\s+/g, '').replace('+91', '')));
            const isEmailValid = validateField(emailInput, 'email-error', val => val === '' || emailRegex.test(val));
            const isProgramValid = validateField(programSelect, 'program-error', val => val !== '');

            if (isNameValid && isPhoneValid && isEmailValid && isProgramValid) {
                // Mock Submission State
                const originalBtnText = submitBtn.textContent;
                submitBtn.disabled = true;
                submitBtn.textContent = 'Processing...';

                // Simulate Network Pacing
                setTimeout(() => {
                    // Reset Button & Form
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                    form.reset();

                    // Show Toast Notification
                    if (toast) {
                        toast.classList.add('active');
                        toast.setAttribute('aria-hidden', 'false');

                        // Auto-hide toast after 4 seconds
                        setTimeout(() => {
                            toast.classList.remove('active');
                            toast.setAttribute('aria-hidden', 'true');
                        }, 4000);
                    }
                }, 800);
            }
        });

        // Real-time input clearing of errors
        const inputs = [nameInput, phoneInput, emailInput, programSelect];
        inputs.forEach(input => {
            if (input) {
                input.addEventListener('input', () => {
                    const parent = input.closest('.form-group');
                    if (parent && parent.classList.contains('invalid')) {
                        parent.classList.remove('invalid');
                    }
                });
            }
        });
    }

    // Dismiss toast on click
    if (toast) {
        toast.addEventListener('click', () => {
            toast.classList.remove('active');
            toast.setAttribute('aria-hidden', 'true');
        });
    }

    // ==========================================================================
    // Intersection Observer for Scroll Reveals
    // ==========================================================================
    // Apply styling transition properties
    const styleSheet = document.createElement('style');
    styleSheet.type = 'text/css';
    styleSheet.innerText = `
        .reveal-element {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), 
                        transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            will-change: opacity, transform;
        }
        .reveal-element.reveal-visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(styleSheet);

    const revealItems = [
        '.section-header-grid',
        '.hero-content',
        '.hero-graphic',
        '.overview-lead-box',
        '.feature-card',
        '.course-tabs',
        '.course-card',
        '.ops-column',
        '.gallery-item',
        '.reviews-stats-card',
        '.review-card',
        '.contact-card',
        '.map-container',
        '.inquiry-form-container'
    ];

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, observerOptions);

    revealItems.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('reveal-element');
            observer.observe(el);
        });
    });
});
