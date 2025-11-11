// تأثير الكتابة الآلية
class TypingEffect {
    constructor() {
        this.instances = [];
        this.init();
    }

    init() {
        this.setupInstances();
    }

    setupInstances() {
        const typingElements = document.querySelectorAll('.typing-effect');
        
        typingElements.forEach((element, index) => {
            const texts = JSON.parse(element.getAttribute('data-texts') || '["مطور ويب", "مصمم واجهات", "مبرمج تطبيقات"]');
            const speed = parseInt(element.getAttribute('data-speed') || '100');
            const delay = parseInt(element.getAttribute('data-delay') || '2000');
            
            this.instances.push({
                element,
                texts,
                speed,
                delay,
                textIndex: 0,
                charIndex: 0,
                isDeleting: false,
                timeout: null
            });
            
            this.startTyping(this.instances[index]);
        });
    }

    startTyping(instance) {
        const { element, texts, speed, delay, textIndex, charIndex, isDeleting } = instance;
        const currentText = texts[textIndex];

        if (isDeleting) {
            // حالة الحذف
            element.textContent = currentText.substring(0, charIndex - 1);
            instance.charIndex--;
        } else {
            // حالة الكتابة
            element.textContent = currentText.substring(0, charIndex + 1);
            instance.charIndex++;
        }

        if (!isDeleting && instance.charIndex === currentText.length) {
            // الانتظار بعد اكتمال الكتابة
            instance.timeout = setTimeout(() => {
                instance.isDeleting = true;
                this.startTyping(instance);
            }, delay);
            return;
        }

        if (isDeleting && instance.charIndex === 0) {
            // الانتقال للنص التالي بعد الحذف
            instance.isDeleting = false;
            instance.textIndex = (instance.textIndex + 1) % texts.length;
            instance.timeout = setTimeout(() => {
                this.startTyping(instance);
            }, 500);
            return;
        }

        // الاستمرار في الكتابة/الحذف
        const typeSpeed = isDeleting ? speed / 2 : speed;
        instance.timeout = setTimeout(() => {
            this.startTyping(instance);
        }, typeSpeed);
    }

    destroy() {
        // تنظيف جميع المهلات
        this.instances.forEach(instance => {
            if (instance.timeout) {
                clearTimeout(instance.timeout);
            }
        });
        this.instances = [];
    }
}

// تهيئة تأثير الكتابة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    window.typingEffect = new TypingEffect();
});