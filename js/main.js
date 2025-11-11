// ملف JavaScript الرئيسي المحسن والمحدث
class PortfolioApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initAnimations();
        this.initTypingEffect();
        this.initParticles();
        this.checkScrollPosition();
        this.setupFormHandlers();
        this.setupNavigation();
        this.setupPageTransitions();
    }

    setupEventListeners() {
        // القائمة المتنقلة المحسنة
        const mobileMenuBtn = document.getElementById('mobileMenu');
        const navMenu = document.querySelector('.nav-menu');
        const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');

        if (mobileMenuBtn && navMenu) {
            mobileMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                navMenu.classList.toggle('active');
                mobileMenuBtn.classList.toggle('active');
                
                if (mobileNavOverlay) {
                    mobileNavOverlay.classList.toggle('active');
                }
            });

            // إغلاق القائمة عند النقر خارجها
            document.addEventListener('click', (e) => {
                if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                    navMenu.classList.remove('active');
                    mobileMenuBtn.classList.remove('active');
                    
                    if (mobileNavOverlay) {
                        mobileNavOverlay.classList.remove('active');
                    }
                }
            });

            // إغلاق القائمة عند النقر على رابط
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    mobileMenuBtn.classList.remove('active');
                    
                    if (mobileNavOverlay) {
                        mobileNavOverlay.classList.remove('active');
                    }
                });
            });
        }

        // زر العودة للأعلى المحسن
        const scrollToTop = document.getElementById('scrollToTop');
        if (scrollToTop) {
            scrollToTop.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }

        // تحديث شريط التحميل المحسن
        window.addEventListener('load', () => {
            this.updateLoadingBar(100);
            setTimeout(() => {
                const loadingBar = document.querySelector('.loading-bar');
                if (loadingBar) {
                    loadingBar.style.opacity = '0';
                    setTimeout(() => {
                        if (loadingBar.parentElement) {
                            loadingBar.remove();
                        }
                    }, 500);
                }
            }, 500);
        });

        window.addEventListener('beforeunload', () => {
            this.updateLoadingBar(0);
        });

        // تحديث شريط التقدم أثناء التحميل
        document.addEventListener('DOMContentLoaded', () => {
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 10;
                if (progress >= 90) {
                    clearInterval(interval);
                }
                this.updateLoadingBar(progress);
            }, 100);
        });

        // إغلاق القائمة المنسدلة للغة عند النقر خارجها
        document.addEventListener('click', (e) => {
            const langSwitcher = document.querySelector('.language-switcher');
            if (langSwitcher && !langSwitcher.contains(e.target)) {
                const dropdown = langSwitcher.querySelector('.lang-dropdown');
                if (dropdown) {
                    dropdown.style.opacity = '0';
                    dropdown.style.visibility = 'hidden';
                    dropdown.style.transform = 'translateY(-10px)';
                }
            }
        });

        // تأثيرات التمرير السلس للروابط الداخلية
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupNavigation() {
        // تحديث التنقل النشط أثناء التمرير
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });

        // تأثيرات التنقل التفاعلية
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                link.style.transform = 'translateY(-2px)';
            });
            
            link.addEventListener('mouseleave', () => {
                link.style.transform = 'translateY(0)';
            });
        });
    }

    updateLoadingBar(progress) {
        const loadingBar = document.querySelector('.loading-bar');
        if (loadingBar) {
            loadingBar.style.width = `${progress}%`;
            
            // تغيير اللون بناءً على التقدم
            if (progress < 30) {
                loadingBar.style.background = 'linear-gradient(90deg, var(--primary-color), var(--error-color))';
            } else if (progress < 70) {
                loadingBar.style.background = 'linear-gradient(90deg, var(--primary-color), var(--warning-color))';
            } else {
                loadingBar.style.background = 'linear-gradient(90deg, var(--primary-color), var(--success-color))';
            }
        }
    }

    initTypingEffect() {
        const typedText = document.getElementById('typedText');
        if (!typedText) return;

        const texts = [
            "مطور ويب متكامل",
            "مصمم واجهات مستخدم",
            "مبرمج تطبيقات ويب",
            "خبير تجربة مستخدم",
            "مطور تطبيقات متقدمة"
        ];
        
        const speed = 100;
        const delay = 2000;

        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let timeout = null;

        const type = () => {
            const currentText = texts[textIndex];

            if (isDeleting) {
                typedText.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typedText.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            if (!isDeleting && charIndex === currentText.length) {
                clearTimeout(timeout);
                timeout = setTimeout(() => {
                    isDeleting = true;
                    type();
                }, delay);
                return;
            }

            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                clearTimeout(timeout);
                timeout = setTimeout(type, 500);
                return;
            }

            const typeSpeed = isDeleting ? speed / 2 : speed;
            clearTimeout(timeout);
            timeout = setTimeout(type, typeSpeed);
        };

        // بدء التأثير بعد تحميل الصفحة
        setTimeout(type, 1000);
    }

    initParticles() {
        const particlesContainer = document.getElementById('heroParticles');
        if (!particlesContainer) return;

        const particleCount = 30;
        const colors = ['#ffffff', '#4361ee', '#4cc9f0', '#f72585'];
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // تحديد عشوائي للحجم والموضع واللون
            const size = Math.random() * 6 + 2;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const delay = Math.random() * 5;
            const duration = Math.random() * 10 + 10;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const opacity = Math.random() * 0.5 + 0.2;
            
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: 50%;
                top: ${posY}%;
                right: ${posX}%;
                opacity: ${opacity};
                animation: floatParticle ${duration}s linear infinite;
                animation-delay: ${delay}s;
                filter: blur(${size / 2}px);
            `;
            
            particlesContainer.appendChild(particle);
        }

        // إضافة أنماط الحركة للجسيمات
        if (!document.querySelector('#particle-styles')) {
            const style = document.createElement('style');
            style.id = 'particle-styles';
            style.textContent = `
                @keyframes floatParticle {
                    0% {
                        transform: translateY(0) translateX(0) rotate(0deg);
                        opacity: 0;
                    }
                    10% {
                        opacity: 1;
                    }
                    90% {
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(-100vh) translateX(-20px) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    initAnimations() {
        // تهيئة المراقب للعناصر المتحركة
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // تأثيرات خاصة للعدادات
                    if (entry.target.classList.contains('counter')) {
                        this.animateCounter(entry.target);
                    }
                    
                    // تأثيرات خاصة لأشرطة التقدم
                    if (entry.target.classList.contains('skill-progress')) {
                        this.animateProgressBar(entry.target);
                    }
                    
                    // تأثيرات خاصة للعناصر المتتالية
                    if (entry.target.classList.contains('stagger-item')) {
                        this.animateStaggerItems(entry.target);
                    }
                }
            });
        }, observerOptions);

        // مراقبة جميع العناصر المتحركة
        const animatedElements = document.querySelectorAll(
            '.fade-in, .slide-in-left, .slide-in-right, .fade-in-up, .fade-in-down, .fade-in-left, .fade-in-right, .counter, .skill-progress, .stagger-item'
        );
        animatedElements.forEach(el => {
            observer.observe(el);
        });

        // تأثير التمرير على الرأس
        window.addEventListener('scroll', () => {
            this.checkScrollPosition();
            this.animateOnScroll();
            this.updateNavProgress();
        });
    }

    checkScrollPosition() {
        const header = document.querySelector('.header');
        const scrollToTop = document.getElementById('scrollToTop');
        
        if (window.scrollY > 100) {
            header?.classList.add('scrolled');
            scrollToTop?.classList.add('visible');
        } else {
            header?.classList.remove('scrolled');
            scrollToTop?.classList.remove('visible');
        }
    }

    animateOnScroll() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(el => {
            const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0.5;
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    }

    updateNavProgress() {
        const navProgress = document.querySelector('.nav-progress');
        if (navProgress) {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.pageYOffset;
            const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
            navProgress.style.width = `${progress}%`;
        }
    }

    animateCounter(counter) {
        const target = +counter.getAttribute('data-target');
        const duration = 2000;
        const step = target / (duration / 16);
        
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    }

    animateProgressBar(progressBar) {
        const width = progressBar.getAttribute('data-width');
        progressBar.style.width = '0%';
        
        setTimeout(() => {
            progressBar.style.transition = 'width 1.5s ease-in-out';
            progressBar.style.width = width + '%';
        }, 100);
    }

    animateStaggerItems(container) {
        const items = container.querySelectorAll('.stagger-item');
        items.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('visible');
            }, index * 100);
        });
    }

    setupFormHandlers() {
        // نموذج النشرة البريدية
        const newsletterForm = document.querySelector('.newsletter-form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = newsletterForm.querySelector('input[type="email"]').value;
                this.showNotification('شكراً لك على الاشتراك في النشرة البريدية!', 'success');
                newsletterForm.reset();
            });
        }

        // نماذج الاتصال
        const contactForms = document.querySelectorAll('form[id*="contact"]');
        contactForms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.showNotification('تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.', 'success');
                form.reset();
            });
        });

        // تأثيرات الحقول التفاعلية
        const formInputs = document.querySelectorAll('.form-control');
        formInputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('focused');
                }
            });
            
            input.addEventListener('input', () => {
                if (input.value) {
                    input.parentElement.classList.add('has-value');
                } else {
                    input.parentElement.classList.remove('has-value');
                }
            });
        });
    }

    setupPageTransitions() {
        // تأثيرات الانتقال بين الصفحات
        const links = document.querySelectorAll('a[href]:not([href^="#"]):not([href^="javascript"]):not([target="_blank"])');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                if (link.getAttribute('href') && !link.getAttribute('href').startsWith('#')) {
                    e.preventDefault();
                    const href = link.getAttribute('href');
                    
                    // تأثير الانتقال
                    this.pageTransition(() => {
                        window.location.href = href;
                    });
                }
            });
        });
    }

    pageTransition(callback) {
        const transition = document.createElement('div');
        transition.className = 'page-transition';
        document.body.appendChild(transition);
        
        setTimeout(() => {
            transition.classList.add('active');
        }, 50);
        
        setTimeout(() => {
            callback();
        }, 600);
    }

    showNotification(message, type = 'info') {
        // إنشاء عنصر الإشعار
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${icons[type] || icons.info}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // إضافة أنماط الإشعار إذا لم تكن موجودة
        if (!document.querySelector('.notification-styles')) {
            const styles = document.createElement('style');
            styles.className = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 100px;
                    left: 2rem;
                    background: white;
                    color: #333;
                    padding: 1rem 1.5rem;
                    border-radius: 8px;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    z-index: 10000;
                    transform: translateX(-100%);
                    transition: transform 0.3s ease;
                    max-width: 400px;
                }
                .notification.success {
                    border-right: 4px solid #10b981;
                }
                .notification.error {
                    border-right: 4px solid #ef4444;
                }
                .notification.warning {
                    border-right: 4px solid #f59e0b;
                }
                .notification.info {
                    border-right: 4px solid #3b82f6;
                }
                .notification.show {
                    transform: translateX(0);
                }
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    flex: 1;
                }
                .notification-close {
                    background: none;
                    border: none;
                    cursor: pointer;
                    color: #6b7280;
                    padding: 0.25rem;
                }
                .dark-theme .notification {
                    background: #1f2937;
                    color: white;
                }
                @media (max-width: 768px) {
                    .notification {
                        left: 1rem;
                        right: 1rem;
                        max-width: none;
                    }
                }
            `;
            document.head.appendChild(styles);
        }
        
        document.body.appendChild(notification);
        
        // إضافة مستمعي الأحداث
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        });
        
        // إظهار الإشعار
        setTimeout(() => notification.classList.add('show'), 100);
        
        // إزالة الإشعار تلقائياً بعد 5 ثوانٍ
        setTimeout(() => {
            if (notification.parentElement) {
                notification.classList.remove('show');
                setTimeout(() => {
                    if (notification.parentElement) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 5000);
    }
}

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    window.portfolioApp = new PortfolioApp();
});

// وظائف مساعدة عالمية
window.debounce = function(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
};

window.throttle = function(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// تهيئة تأثيرات إضافية عند التمرير
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.fade-in-up, .fade-in-down, .fade-in-left, .fade-in-right');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
});