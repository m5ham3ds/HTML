// تأثيرات العدادات المتقدمة
class AnimatedCounters {
    constructor() {
        this.counters = [];
        this.observer = null;
        this.init();
    }

    init() {
        this.setupCounters();
        this.setupIntersectionObserver();
    }

    setupCounters() {
        const counterElements = document.querySelectorAll('.counter');
        
        counterElements.forEach(element => {
            const target = parseInt(element.getAttribute('data-target')) || 0;
            const suffix = element.getAttribute('data-suffix') || '';
            const prefix = element.getAttribute('data-prefix') || '';
            const duration = parseInt(element.getAttribute('data-duration')) || 2000;
            
            this.counters.push({
                element,
                target,
                current: 0,
                suffix,
                prefix,
                duration,
                animated: false
            });
        });
    }

    setupIntersectionObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = this.counters.find(c => c.element === entry.target);
                    if (counter && !counter.animated) {
                        this.animateCounter(counter);
                        counter.animated = true;
                    }
                }
            });
        }, {
            threshold: 0.5,
            rootMargin: '0px 0px -50px 0px'
        });

        this.counters.forEach(counter => {
            this.observer.observe(counter.element);
        });
    }

    animateCounter(counter) {
        const startTime = performance.now();
        const startValue = counter.current;
        const endValue = counter.target;
        
        const updateCounter = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / counter.duration, 1);
            
            // استخدام دالة التخفيف
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            counter.current = Math.floor(startValue + (endValue - startValue) * easeOutQuart);
            
            // تحديث العنصر
            counter.element.textContent = counter.prefix + counter.current + counter.suffix;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.current = endValue;
                counter.element.textContent = counter.prefix + endValue + counter.suffix;
                
                // إرسال حدث انتهاء العد
                counter.element.dispatchEvent(new CustomEvent('counterComplete', {
                    detail: { value: endValue }
                }));
            }
        };
        
        requestAnimationFrame(updateCounter);
    }

    // عد فوري
    animateCounterImmediately(counterElement) {
        const counter = this.counters.find(c => c.element === counterElement);
        if (counter && !counter.animated) {
            this.animateCounter(counter);
            counter.animated = true;
        }
    }

    // إعادة تعيين العدادات
    resetCounters() {
        this.counters.forEach(counter => {
            counter.current = 0;
            counter.animated = false;
            counter.element.textContent = counter.prefix + '0' + counter.suffix;
        });
    }

    // إضافة عداد جديد ديناميكيًا
    addCounter(element, target, options = {}) {
        const counter = {
            element,
            target,
            current: 0,
            suffix: options.suffix || '',
            prefix: options.prefix || '',
            duration: options.duration || 2000,
            animated: false
        };
        
        this.counters.push(counter);
        this.observer.observe(element);
    }

    // تدمير الكل
    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
        this.counters = [];
    }
}

// تهيئة العدادات
document.addEventListener('DOMContentLoaded', () => {
    window.animatedCounters = new AnimatedCounters();
});