// نظام التحميل المسبق المتقدم
class AdvancedPreloader {
    constructor() {
        this.loadingBar = null;
        this.progress = 0;
        this.totalResources = 0;
        this.loadedResources = 0;
        this.minDisplayTime = 2000; // الحد الأدنى لوقت العرض (2 ثانية)
        this.startTime = Date.now();
        this.init();
    }

    init() {
        this.createPreloader();
        this.startLoading();
    }

    createPreloader() {
        // إنشاء شاشة التحميل
        this.preloader = document.createElement('div');
        this.preloader.className = 'preloader';
        this.preloader.innerHTML = `
            <div class="preloader-content">
                <div class="preloader-logo">
                    <div class="logo">
                        <span class="logo-text">موقعي</span>
                        <span class="logo-dot"></span>
                    </div>
                </div>
                <div class="preloader-spinner">
                    <div class="spinner"></div>
                </div>
                <div class="preloader-progress">
                    <div class="progress-bar">
                        <div class="progress-fill"></div>
                    </div>
                    <span class="progress-text">0%</span>
                </div>
                <div class="preloader-message">
                    <span>جاري تحميل المحتوى...</span>
                </div>
            </div>
        `;
        
        // إضافة الأنماط
        this.addPreloaderStyles();
        document.body.appendChild(this.preloader);
        
        // العناصر المرجعية
        this.progressFill = this.preloader.querySelector('.progress-fill');
        this.progressText = this.preloader.querySelector('.progress-text');
        this.preloaderMessage = this.preloader.querySelector('.preloader-message span');
    }

    addPreloaderStyles() {
        if (document.querySelector('#preloader-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'preloader-styles';
        styles.textContent = `
            .preloader {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: var(--bg-primary);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                transition: opacity 0.5s ease, visibility 0.5s ease;
            }
            
            .preloader.hidden {
                opacity: 0;
                visibility: hidden;
            }
            
            .preloader-content {
                text-align: center;
                max-width: 400px;
                padding: 2rem;
            }
            
            .preloader-logo {
                margin-bottom: 2rem;
            }
            
            .preloader-logo .logo {
                font-size: 2.5rem;
            }
            
            .preloader-spinner {
                margin-bottom: 2rem;
            }
            
            .spinner {
                width: 50px;
                height: 50px;
                border: 4px solid var(--bg-secondary);
                border-top: 4px solid var(--primary-color);
                border-radius: 50%;
                animation: spin 1s linear infinite;
                margin: 0 auto;
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            
            .preloader-progress {
                margin-bottom: 1.5rem;
            }
            
            .progress-bar {
                width: 100%;
                height: 6px;
                background: var(--bg-secondary);
                border-radius: 3px;
                overflow: hidden;
                margin-bottom: 0.5rem;
            }
            
            .progress-fill {
                height: 100%;
                background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
                border-radius: 3px;
                width: 0%;
                transition: width 0.3s ease;
            }
            
            .progress-text {
                font-size: 0.875rem;
                color: var(--text-secondary);
                font-weight: 600;
            }
            
            .preloader-message {
                font-size: 0.9rem;
                color: var(--text-muted);
            }
        `;
        
        document.head.appendChild(styles);
    }

    startLoading() {
        this.calculateResources();
        this.preloadImages();
        this.preloadFonts();
        this.startProgressSimulation();
    }

    calculateResources() {
        // حساب إجمالي الموارد
        const images = document.querySelectorAll('img');
        const iframes = document.querySelectorAll('iframe');
        const videos = document.querySelectorAll('video');
        
        this.totalResources = images.length + iframes.length + videos.length;
        
        // إذا لم توجد موارد، نعرض لفترة قصيرة ثم نخفي
        if (this.totalResources === 0) {
            this.totalResources = 1;
            this.simulateLoading();
        }
    }

    preloadImages() {
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            if (img.complete) {
                this.resourceLoaded();
            } else {
                img.addEventListener('load', () => this.resourceLoaded());
                img.addEventListener('error', () => this.resourceLoaded());
            }
        });
    }

    preloadFonts() {
        // التحقق من تحميل الخطوط
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                this.resourceLoaded();
            });
        }
    }

    startProgressSimulation() {
        // محاكاة التقدم للتأكد من عدم تجمده
        this.progressInterval = setInterval(() => {
            if (this.progress < 90) {
                this.updateProgress(this.progress + 1);
            }
        }, 100);
    }

    resourceLoaded() {
        this.loadedResources++;
        const actualProgress = (this.loadedResources / this.totalResources) * 100;
        
        // استخدام التقدم الفعلي أو المحاكى (أيهما أكبر)
        const newProgress = Math.max(this.progress, Math.min(actualProgress, 95));
        this.updateProgress(newProgress);
        
        // إذا تم تحميل جميع الموارد، نكمل إلى 100%
        if (this.loadedResources >= this.totalResources) {
            clearInterval(this.progressInterval);
            setTimeout(() => {
                this.completeLoading();
            }, 500);
        }
    }

    simulateLoading() {
        // محاكاة التحميل للمواقع ذات الموارد القليلة
        let simulatedProgress = 0;
        const simulation = setInterval(() => {
            simulatedProgress += Math.random() * 10;
            if (simulatedProgress >= 100) {
                clearInterval(simulation);
                this.completeLoading();
            } else {
                this.updateProgress(simulatedProgress);
            }
        }, 200);
    }

    updateProgress(progress) {
        this.progress = Math.min(progress, 100);
        
        if (this.progressFill) {
            this.progressFill.style.width = `${this.progress}%`;
        }
        
        if (this.progressText) {
            this.progressText.textContent = `${Math.floor(this.progress)}%`;
        }
        
        // تحديث الرسالة بناءً على التقدم
        this.updateLoadingMessage();
    }

    updateLoadingMessage() {
        const messages = [
            { threshold: 0, text: 'جاري تهيئة الموقع...' },
            { threshold: 25, text: 'تحميل المحتوى...' },
            { threshold: 50, text: 'معالجة الصور...' },
            { threshold: 75, text: 'إعداد الواجهة...' },
            { threshold: 90, text: 'جارٍ الانتهاء...' }
        ];
        
        const currentMessage = messages
            .filter(msg => this.progress >= msg.threshold)
            .pop();
            
        if (currentMessage && this.preloaderMessage) {
            this.preloaderMessage.textContent = currentMessage.text;
        }
    }

    completeLoading() {
        this.updateProgress(100);
        
        const elapsedTime = Date.now() - this.startTime;
        const remainingTime = Math.max(0, this.minDisplayTime - elapsedTime);
        
        setTimeout(() => {
            this.hidePreloader();
        }, remainingTime);
    }

    hidePreloader() {
        this.preloader.classList.add('hidden');
        
        setTimeout(() => {
            if (this.preloader.parentElement) {
                this.preloader.parentElement.removeChild(this.preloader);
            }
            
            // إرسال حدث انتهاء التحميل
            window.dispatchEvent(new CustomEvent('preloaderComplete'));
        }, 500);
    }

    // إعادة تعيين التحميل المسبق
    reset() {
        this.progress = 0;
        this.loadedResources = 0;
        this.totalResources = 0;
        clearInterval(this.progressInterval);
    }

    // إظهار التحميل المسبق يدويًا
    show() {
        if (this.preloader) {
            this.preloader.classList.remove('hidden');
        }
        this.reset();
        this.startLoading();
    }

    // إخفاء التحميل المسبق يدويًا
    hide() {
        this.completeLoading();
    }
}

// تهيئة التحميل المسبق
document.addEventListener('DOMContentLoaded', () => {
    window.preloader = new AdvancedPreloader();
});