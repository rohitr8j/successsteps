document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // Hero Slideshow with Manual Controls, Counter & Est Badge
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
            slideInterval = setInterval(nextSlide, 4000); // Rotate every 4 seconds
        };

        // Click handlers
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

        // Initialize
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
            const isOpen = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            mobileMenuToggle.setAttribute('aria-expanded', !isOpen);
            mobileNavDrawer.classList.toggle('active');
            mobileNavDrawer.setAttribute('aria-hidden', isOpen);
            
            // Adjust bars transform
            const bars = mobileMenuToggle.querySelectorAll('.bar');
            if (!isOpen) {
                bars[0].style.transform = 'translateY(8px) rotate(45deg)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'translateY(-8px) rotate(-45deg)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        };

        mobileMenuToggle.addEventListener('click', toggleMenu);

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (mobileNavDrawer.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });
    }

    // ==========================================================================
    // Academic Programs Tab Switcher
    // ==========================================================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active state from all tab buttons
            tabButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });

            // Set active state on clicked button
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            // Hide all tab panels
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
                panel.setAttribute('hidden', '');
            });

            // Show corresponding tab panel
            const panelId = btn.getAttribute('aria-controls');
            const targetPanel = document.getElementById(panelId);
            if (targetPanel) {
                targetPanel.classList.add('active');
                targetPanel.removeAttribute('hidden');
            }
        });
    });

    // ==========================================================================
    // Admissions Form Validation & Success Toast
    // ==========================================================================
    const form = document.getElementById('admission-form');
    const nameInput = document.getElementById('student-name');
    const phoneInput = document.getElementById('student-phone');
    const emailInput = document.getElementById('student-email');
    const programSelect = document.getElementById('selected-program');
    const toast = document.getElementById('success-toast');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Validate Name
            if (!nameInput.value.trim()) {
                nameInput.closest('.form-group').classList.add('invalid');
                isValid = false;
            } else {
                nameInput.closest('.form-group').classList.remove('invalid');
            }

            // Validate Phone (10 digits minimum)
            const phonePattern = /^[6-9]\d{9}$/;
            if (!phoneInput.value.trim() || !phonePattern.test(phoneInput.value.replace(/\s+/g, '').replace('+91', ''))) {
                phoneInput.closest('.form-group').classList.add('invalid');
                isValid = false;
            } else {
                phoneInput.closest('.form-group').classList.remove('invalid');
            }

            // Validate Email (If provided)
            if (emailInput.value.trim()) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(emailInput.value.trim())) {
                    emailInput.closest('.form-group').classList.add('invalid');
                    isValid = false;
                } else {
                    emailInput.closest('.form-group').classList.remove('invalid');
                }
            } else {
                emailInput.closest('.form-group').classList.remove('invalid');
            }

            // Validate Selected Program
            if (!programSelect.value) {
                programSelect.closest('.form-group').classList.add('invalid');
                isValid = false;
            } else {
                programSelect.closest('.form-group').classList.remove('invalid');
            }

            // Trigger success behavior if valid
            if (isValid) {
                if (toast) {
                    toast.classList.add('active');
                    toast.setAttribute('aria-hidden', 'false');
                    
                    // Automatically hide toast after 5 seconds
                    setTimeout(() => {
                        toast.classList.remove('active');
                        toast.setAttribute('aria-hidden', 'true');
                    }, 5000);
                }
                form.reset();
            }
        });

        // Real-time input error dismissal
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

    if (toast) {
        toast.addEventListener('click', () => {
            toast.classList.remove('active');
            toast.setAttribute('aria-hidden', 'true');
        });
    }

    // ==========================================================================
    // Intersection Observer for Dynamic Stat Count-up Animations
    // ==========================================================================
    const statsValues = document.querySelectorAll('.trust-value');
    
    const animateStatNumber = (element) => {
        const text = element.innerText;
        // Parse the target integer value
        const targetValue = parseInt(text.replace(/[^0-9]/g, ''), 10);
        const suffix = text.replace(/[0-9]/g, '');
        
        let startValue = 0;
        const duration = 1200; // 1.2 seconds animation
        const frameRate = 1000 / 60; // 60 FPS
        const totalFrames = Math.round(duration / frameRate);
        let currentFrame = 0;
        
        const countInterval = setInterval(() => {
            currentFrame++;
            const progress = currentFrame / totalFrames;
            // EaseOutQuad progression curve
            const easeProgress = progress * (2 - progress);
            const currentValue = Math.floor(easeProgress * targetValue);
            
            element.innerText = `${currentValue}${suffix}`;
            
            if (currentFrame >= totalFrames) {
                element.innerText = text; // Set precisely to final value
                clearInterval(countInterval);
            }
        }, frameRate);
    };

    const statsObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStatNumber(entry.target);
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, statsObserverOptions);

    statsValues.forEach(val => {
        statsObserver.observe(val);
    });

    // ==========================================================================
    // Intersection Observer for Scroll Reveal Animations
    // ==========================================================================
    const styleSheet = document.createElement('style');
    styleSheet.type = 'text/css';
    styleSheet.innerText = `
        .reveal-element {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), 
                        transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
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
        '.review-card',
        '.reviews-stats-card',
        '.contact-card',
        '.map-container',
        '.inquiry-form-container'
    ];

    const revealObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.05
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealItems.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('reveal-element');
            revealObserver.observe(el);
        });
    });
});
