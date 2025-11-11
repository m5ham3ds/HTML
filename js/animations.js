// ملف التأثيرات المحسن والمحدث
class AdvancedAnimations {
    constructor() {
        this.observers = [];
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupInteractiveElements();
        this.addAnimationStyles();
    }

    setupScrollAnimations() {
        // مراقب للعناصر المتحركة عند التمرير
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                    // إلغاء المراقبة بعد التنشيط لتحسين الأداء
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // العناصر المراد مراقبتها
        const animatedElements = document.querySelectorAll(
            '.fade-in, .slide-in-left, .slide-in-right, .zoom-in, .stagger-item'
        );

        animatedElements.forEach(el => {
            scrollObserver.observe(el);
        });

        // تأثير parallax متقدم
        this.setupParallaxEffects();
    }

    animateElement(element) {
        const animationType = this.getAnimationType(element);
        
        switch (animationType) {
            case 'fade-in':
                element.classList.add('fade-in-visible');
                break;
            case 'slide-in-left':
                element.classList.add('slide-in-left-visible');
                break;
            case 'slide-in-right':
                element.classList.add('slide-in-right-visible');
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
        if (element.classList.contains('slide-in-left')) return 'slide-in-left';
        if (element.classList.contains('slide-in-right')) return 'slide-in-right';
        if (element.classList.contains('zoom-in')) return 'zoom-in';
        return 'fade-in';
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
        const handleScroll = () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('[data-parallax]');
            
            parallaxElements.forEach(el => {
                const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0.5;
                const yPos = -(scrolled * speed);
                el.style.transform = `translateY(${yPos}px)`;
            });
        };

        // استخدام throttle لتحسين الأداء
        window.addEventListener('scroll', window.throttle(handleScroll, 16));
    }

    setupHoverEffects() {
        // تأثيرات التمرير على البطاقات
        const cards = document.querySelectorAll('.card, .project-card, .blog-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                this.animateCardHover(e.currentTarget, true);
            });
            
            card.addEventListener('mouseleave', (e) => {
                this.animateCardHover(e.currentTarget, false);
            });
        });

        // تأثيرات الأزرار
        const buttons = document.querySelectorAll('.btn, .nav-link');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                this.createRippleEffect(e);
            });
        });

        // تأثيرات الروابط
        const links = document.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                link.style.transform = 'translateY(-2px)';
            });
            link.addEventListener('mouseleave', () => {
                link.style.transform = 'translateY(0)';
            });
        });
    }

    animateCardHover(card, isHovering) {
        if (isHovering) {
            card.style.transform = 'translateY(-10px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '';
        }
    }

    createRippleEffect(event) {
        const button = event.currentTarget;
        if (button.classList.contains('no-ripple')) return;
        
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            width: ${size}px;
            height: ${size}px;
            top: ${y}px;
            left: ${x}px;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    setupInteractiveElements() {
        // تأثيرات FAQ
        this.setupFAQAccordion();
        
        // تأثيرات النماذج
        this.setupFormAnimations();
        
        // تأثيرات التنقل
        this.setupNavigationAnimations();
    }

    setupFAQAccordion() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            
            if (question && answer) {
                question.addEventListener('click', () => {
                    const isActive = item.classList.contains('active');
                    
                    // إغلاق جميع العناصر النشطة
                    faqItems.forEach(faqItem => {
                        faqItem.classList.remove('active');
                        const faqAnswer = faqItem.querySelector('.faq-answer');
                        if (faqAnswer) {
                            faqAnswer.style.maxHeight = null;
                        }
                    });
                    
                    // فتح العنصر الحالي إذا لم يكن نشطاً
                    if (!isActive) {
                        item.classList.add('active');
                        answer.style.maxHeight = answer.scrollHeight + 'px';
                    }
                });
            }
        });
    }

    setupFormAnimations() {
        const formInputs = document.querySelectorAll('.form-control');
        
        formInputs.forEach(input => {
            // تأثير التركيز
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('focused');
                }
            });
            
            // تأثير الكتابة
            input.addEventListener('input', () => {
                if (input.value) {
                    input.parentElement.classList.add('has-value');
                } else {
                    input.parentElement.classList.remove('has-value');
                }
            });
        });
    }

    setupNavigationAnimations() {
        const navLinks = document.querySelectorAll('.nav-link');
        const currentPath = window.location.pathname;
        
        navLinks.forEach(link => {
            const linkPath = link.getAttribute('href');
            
            // تمييز الرابط النشط
            if (currentPath.endsWith(linkPath) || (currentPath.endsWith('/') && linkPath === 'index.html')) {
                link.classList.add('active');
            }
            
            // تأثير التمرير السلس
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                if (href.startsWith('#') && href.length > 1) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });
    }

    addAnimationStyles() {
        if (document.querySelector('#animation-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'animation-styles';
        styles.textContent = `
            /* تأثيرات التمرير */
            .fade-in {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.8s ease, transform 0.8s ease;
            }
            
            .fade-in-visible {
                opacity: 1;
                transform: translateY(0);
            }
            
            .slide-in-left {
                opacity: 0;
                transform: translateX(-50px);
                transition: opacity 0.8s ease, transform 0.8s ease;
            }
            
            .slide-in-left-visible {
                opacity: 1;
                transform: translateX(0);
            }
            
            .slide-in-right {
                opacity: 0;
                transform: translateX(50px);
                transition: opacity 0.8s ease, transform 0.8s ease;
            }
            
            .slide-in-right-visible {
                opacity: 1;
                transform: translateX(0);
            }
            
            .zoom-in {
                opacity: 0;
                transform: scale(0.8);
                transition: opacity 0.8s ease, transform 0.8s ease;
            }
            
            .zoom-in-visible {
                opacity: 1;
                transform: scale(1);
            }
            
            .stagger-item {
                opacity: 0;
                transform: translateY(20px);
                transition: opacity 0.5s ease, transform 0.5s ease;
            }
            
            .stagger-visible {
                opacity: 1;
                transform: translateY(0);
            }
            
            /* تأثيرات التمرير */
            .card, .project-card, .blog-card {
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            
            /* تأثيرات ripple */
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            
            /* تأثيرات FAQ */
            .faq-item .faq-answer {
                max-height: 0;
                overflow: hidden;
                transition: max-height 0.3s ease;
            }
            
            .faq-item.active .faq-answer {
                max-height: 500px;
            }
            
            .faq-item.active .faq-question i {
                transform: rotate(180deg);
            }
            
            .faq-question i {
                transition: transform 0.3s ease;
            }
            
            /* تأثيرات النماذج */
            .form-group {
                position: relative;
            }
            
            .form-group.focused label {
                transform: translateY(-25px) scale(0.8);
                color: var(--primary-color);
            }
            
            .form-control {
                transition: border-color 0.3s ease, box-shadow 0.3s ease;
            }
            
            .form-control:focus {
                border-color: var(--primary-color);
                box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.1);
            }
            
            /* تأثيرات إضافية */
            .pulse {
                animation: pulse 2s infinite;
            }
            
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
            
            .bounce {
                animation: bounce 2s infinite;
            }
            
            @keyframes bounce {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
            }
            
            .spin {
                animation: spin 3s linear infinite;
            }
            
            @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
            }
            
            /* تأثيرات التنقل */
            .nav-link {
                transition: color 0.3s ease, transform 0.3s ease;
            }
            
            .nav-link:hover {
                transform: translateY(-2px);
            }
        `;
        
        document.head.appendChild(styles);
    }

    // وظائف مساعدة للرسوم المتحركة
    fadeIn(element, duration = 500) {
        return new Promise((resolve) => {
            element.style.opacity = '0';
            element.style.display = 'block';
            
            let start = null;
            const animate = (timestamp) => {
                if (!start) start = timestamp;
                const progress = timestamp - start;
                const opacity = Math.min(progress / duration, 1);
                
                element.style.opacity = opacity.toString();
                
                if (progress < duration) {
                    requestAnimationFrame(animate);
                } else {
                    resolve();
                }
            };
            
            requestAnimationFrame(animate);
        });
    }

    fadeOut(element, duration = 500) {
        return new Promise((resolve) => {
            let start = null;
            const animate = (timestamp) => {
                if (!start) start = timestamp;
                const progress = timestamp - start;
                const opacity = Math.max(1 - progress / duration, 0);
                
                element.style.opacity = opacity.toString();
                
                if (progress < duration) {
                    requestAnimationFrame(animate);
                } else {
                    element.style.display = 'none';
                    resolve();
                }
            };
            
            requestAnimationFrame(animate);
        });
    }
}

// تهيئة التأثيرات عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    window.animations = new AdvancedAnimations();
});