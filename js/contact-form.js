// نموذج الاتصال المتقدم
class ContactForm {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupFormValidation();
    }

    setupEventListeners() {
        const contactForm = document.getElementById('contactFormDetailed');
        
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmit(contactForm);
            });

            // إضافة تأثيرات للحقول
            this.setupFieldAnimations(contactForm);
        }
    }

    setupFormValidation() {
        // إضافة التحقق المخصص
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input, textarea, select');
            
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });
                
                input.addEventListener('input', () => {
                    this.clearFieldError(input);
                });
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('name') || field.getAttribute('id');
        
        // إزالة أي رسائل خطأ سابقة
        this.clearFieldError(field);
        
        // التحقق من الحقول المطلوبة
        if (field.hasAttribute('required') && !value) {
            this.showFieldError(field, 'هذا الحقل مطلوب');
            return false;
        }
        
        // التحقق من صحة البريد الإلكتروني
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                this.showFieldError(field, 'يرجى إدخال بريد إلكتروني صحيح');
                return false;
            }
        }
        
        // التحقق من طول النص
        if (field.type === 'textarea' && value.length < 10) {
            this.showFieldError(field, 'الرسالة يجب أن تحتوي على الأقل على 10 أحرف');
            return false;
        }
        
        return true;
    }

    showFieldError(field, message) {
        field.classList.add('error');
        
        let errorElement = field.parentNode.querySelector('.field-error');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            field.parentNode.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    clearFieldError(field) {
        field.classList.remove('error');
        
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }

    setupFieldAnimations(form) {
        const inputs = form.querySelectorAll('.form-control');
        
        inputs.forEach(input => {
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
            
            // التحقق أثناء الكتابة للحقول المطلوبة
            if (input.hasAttribute('required')) {
                input.addEventListener('input', () => {
                    this.validateField(input);
                });
            }
        });
    }

    async handleFormSubmit(form) {
        const formData = new FormData(form);
        const formObject = Object.fromEntries(formData);
        
        // التحقق من جميع الحقول
        let isValid = true;
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            this.showNotification('يرجى تصحيح الأخطاء في النموذج', 'error');
            return;
        }
        
        // إظهار حالة التحميل
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
        submitButton.disabled = true;
        
        try {
            // محاكاة إرسال النموذج (يمكن استبدالها بـ fetch حقيقي)
            await this.simulateFormSubmit(formObject);
            
            // عرض رسالة نجاح
            this.showNotification('تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.', 'success');
            
            // إعادة تعيين النموذج
            form.reset();
            
            // إعادة تعيين حالة الحقول
            const inputs = form.querySelectorAll('.form-control');
            inputs.forEach(input => {
                input.parentElement.classList.remove('focused', 'has-value');
            });
            
        } catch (error) {
            this.showNotification('حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.', 'error');
        } finally {
            // إعادة حالة الزر
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }
    }

    simulateFormSubmit(data) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // محاكاة نجاح الإرسال بنسبة 90%
                if (Math.random() > 0.1) {
                    resolve(data);
                } else {
                    reject(new Error('فشل الإرسال'));
                }
            }, 2000);
        });
    }

    showNotification(message, type = 'info') {
        // استخدام وظيفة الإشعار من main.js إذا كانت متوفرة
        if (window.portfolioApp && typeof window.portfolioApp.showNotification === 'function') {
            window.portfolioApp.showNotification(message, type);
            return;
        }
        
        // نسخة احتياطية من وظيفة الإشعار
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
            setTimeout(() => notification.remove(), 300);
        });
        
        // إظهار الإشعار
        setTimeout(() => notification.classList.add('show'), 100);
        
        // إزالة الإشعار تلقائياً بعد 5 ثوانٍ
        setTimeout(() => {
            if (notification.parentElement) {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
}

// إضافة أنماط النموذج
function addFormStyles() {
    if (document.querySelector('#form-styles')) return;
    
    const styles = document.createElement('style');
    styles.id = 'form-styles';
    styles.textContent = `
        .form-group {
            position: relative;
            margin-bottom: 1.5rem;
        }
        
        .form-control {
            width: 100%;
            padding: 0.75rem 1rem;
            border: 2px solid var(--border-color);
            border-radius: var(--radius);
            background: var(--bg-primary);
            color: var(--text-primary);
            font-family: 'Cairo', sans-serif;
            transition: all 0.3s ease;
        }
        
        .form-control:focus {
            outline: none;
            border-color: var(--primary-color);
            box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.1);
        }
        
        .form-control.error {
            border-color: var(--error-color);
        }
        
        .field-error {
            color: var(--error-color);
            font-size: 0.875rem;
            margin-top: 0.5rem;
            display: none;
        }
        
        .form-group.focused label {
            transform: translateY(-25px) scale(0.8);
            color: var(--primary-color);
        }
        
        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
        }
        
        @media (max-width: 768px) {
            .form-row {
                grid-template-columns: 1fr;
            }
        }
    `;
    
    document.head.appendChild(styles);
}

// تهيئة نموذج الاتصال عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    addFormStyles();
    window.contactForm = new ContactForm();
});