// تأثيرات التمرير المتقدمة
class ScrollEffects {
    constructor() {
        this.sections = [];
        this.currentSection = '';
        this.scrollDirection = 'down';
        this.lastScrollY = window.scrollY;
        this.init();
    }

    init() {
        this.setupSmoothScrolling();
        this.setupScrollAnimations();
        this.setupParallaxEffects();
        this.setupScrollProgress();
        this.setupSectionTracking();
        this.setupScrollReveal();
        
        window.addEventListener('scroll', window.throttle(() => {
            this.handleScroll();
        }, 16));
    }

    setupSmoothScrolling() {
        // التمرير السلس للروابط الداخلية
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    this.scrollToElement(target, 1000);
                }
            });
        });
    }

    scrollToElement(element, duration = 1000) {
        const targetPosition = element.offsetTop - 100;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = this.easeInOutQuad(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        requestAnimationFrame(animation);
    }

    easeInOutQuad(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    setupScrollAnimations() {
        // مراقب للعناصر المتحركة
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateOnScroll(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // مراقبة جميع العناصر المتحركة
        const animatedElements = document.querySelectorAll(
            '.fade-in-up, .fade-in-down, .fade-in-left, .fade-in-right, .zoom-in, .stagger-item'
        );
        
        animatedElements.forEach(el => observer.observe(el));
    }

    animateOnScroll(element) {
        const animationType = this.getAnimationType(element);
        
        switch (animationType) {
            case 'fade-in-up':
                element.classList.add('fade-in-up-visible');
                break;
            case 'fade-in-down':
                element.classList.add('fade-in-down-visible');
                break;
            case 'fade-in-left':
                element.classList.add('fade-in-left-visible');
                break;
            case 'fade-in-right':
                element.classList.add('fade-in-right-visible');
                break;
            case 'zoom-in':
                element.classList.add('zoom-in-visible');
                break;
            case 'stagger':
                this.animateStaggerItems(element);
                break;
        }
    }

    getAnimationType(element) {
        if (element.classList.contains('stagger-item')) return 'stagger';
        if (element.classList.contains('fade-in-up')) return 'fade-in-up';
        if (element.classList.contains('fade-in-down')) return 'fade-in-down';
        if (element.classList.contains('fade-in-left')) return 'fade-in-left';
        if (element.classList.contains('fade-in-right')) return 'fade-in-right';
        if (element.classList.contains('zoom-in')) return 'zoom-in';
        return 'fade-in-up';
    }

    animateStaggerItems(container) {
        const items = container.querySelectorAll('.stagger-item');
        items.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('stagger-visible');
            }, index * 100);
        });
    }

    setupParallaxEffects() {
        this.parallaxElements = document.querySelectorAll('[data-parallax]');
    }

    setupScrollProgress() {
        // شريط تقدم التمرير
        this.scrollProgress = document.querySelector('.scroll-progress');
        if (this.scrollProgress) {
            window.addEventListener('scroll', () => {
                const windowHeight = window.innerHeight;
                const documentHeight = document.documentElement.scrollHeight;
                const scrollTop = window.pageYOffset;
                const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
                this.scrollProgress.style.width = `${progress}%`;
            });
        }
    }

    setupSectionTracking() {
        // تتبع الأقسام النشطة
        this.sections = document.querySelectorAll('section[id]');
        
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        
        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPosition = window.scrollY + 200;

            this.sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            if (current !== this.currentSection) {
                this.currentSection = current;
                this.updateActiveNavLink(current);
            }
        });
    }

    updateActiveNavLink(currentSection) {
        const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    setupScrollReveal() {
        // تأثيرات الكشف عند التمرير
        this.revealElements = document.querySelectorAll('[data-scroll-reveal]');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-scroll-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, delay);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        this.revealElements.forEach(el => revealObserver.observe(el));
    }

    handleScroll() {
        const currentScrollY = window.scrollY;
        
        // تحديد اتجاه التمرير
        this.scrollDirection = currentScrollY > this.lastScrollY ? 'down' : 'up';
        this.lastScrollY = currentScrollY;
        
        // تطبيق تأثيرات parallax
        this.applyParallaxEffects(currentScrollY);
        
        // تحديث عناصر التمرير
        this.updateScrollElements(currentScrollY);
        
        // إرسال حدث التمرير المخصص
        window.dispatchEvent(new CustomEvent('scrollUpdate', {
            detail: {
                direction: this.scrollDirection,
                position: currentScrollY
            }
        }));
    }

    applyParallaxEffects(scrollY) {
        this.parallaxElements.forEach(el => {
            const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0.5;
            const yPos = -(scrollY * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    }

    updateScrollElements(scrollY) {
        // تحديث العناصر بناءً على موضع التمرير
        const header = document.querySelector('.header');
        const scrollToTop = document.querySelector('.scroll-to-top');
        
        if (scrollY > 100) {
            header?.classList.add('scrolled');
            scrollToTop?.classList.add('visible');
        } else {
            header?.classList.remove('scrolled');
            scrollToTop?.classList.remove('visible');
        }
    }

    // وظائف مساعدة للتحكم في التمرير
    scrollToTop(duration = 1000) {
        this.scrollToElement(document.body, duration);
    }

    scrollToSection(sectionId, duration = 1000) {
        const section = document.getElementById(sectionId);
        if (section) {
            this.scrollToElement(section, duration);
        }
    }

    isElementInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    getScrollPercentage() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset;
        return (scrollTop / (documentHeight - windowHeight)) * 100;
    }

    destroy() {
        window.removeEventListener('scroll', this.handleScroll);
    }
}

// تهيئة تأثيرات التمرير
document.addEventListener('DOMContentLoaded', () => {
    window.scrollEffects = new ScrollEffects();
});