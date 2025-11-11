// ملف دعم اللغة المحسن
class LanguageManager {
    constructor() {
        this.currentLang = 'ar';
        this.translations = {
            ar: {
                // التنقل
                home: 'الرئيسية',
                about: 'من أنا',
                skills: 'مهاراتي',
                projects: 'مشاريعي',
                blog: 'المدونة',
                contact: 'اتصل بي',
                
                // الهيرو
                welcome: 'مرحباً بك في موقعي',
                im: 'أنا',
                heroDesc: 'مطور ويب ومصمم واجهات مستخدم شغوف بتحويل الأفكار إلى واقع رقمي مذهل',
                aboutMe: 'تعرف عليّ أكثر',
                viewProjects: 'شاهد مشاريعي',
                scroll: 'قم بالتمرير',
                
                // اللغة
                lang: 'العربية',
                
                // الأزرار العامة
                readMore: 'قراءة المزيد',
                viewAll: 'عرض الكل',
                send: 'إرسال',
                downloadCV: 'تحميل السيرة الذاتية',
                
                // صفحات
                // صفحة من أنا
                myJourney: 'رحلتي',
                professionalExperience: 'الخبرات المهنية',
                education: 'التعليم',
                personalInfo: 'المعلومات الشخصية',
                interests: 'الاهتمامات',
                
                // صفحة المهارات
                webDevelopment: 'تطوير الويب',
                design: 'التصميم',
                tools: 'الأدوات والتقنيات',
                
                // صفحة المشاريع
                filterAll: 'الكل',
                filterWeb: 'تطوير الويب',
                filterMobile: 'تطبيقات الجوال',
                filterDesign: 'التصميم',
                filterEcommerce: 'التجارة الإلكترونية',
                
                // صفحة المدونة
                searchPlaceholder: 'ابحث في المقالات...',
                categories: 'التصنيفات',
                recentPosts: 'أحدث المقالات',
                tags: 'الوسوم',
                
                // صفحة الاتصال
                letsConnect: 'لنتواصل',
                sendMessage: 'أرسل رسالة',
                faq: 'الأسئلة الشائعة'
            },
            en: {
                // Navigation
                home: 'Home',
                about: 'About',
                skills: 'Skills',
                projects: 'Projects',
                blog: 'Blog',
                contact: 'Contact',
                
                // Hero
                welcome: 'Welcome to my website',
                im: 'I am',
                heroDesc: 'Web developer and UI/UX designer passionate about turning ideas into amazing digital reality',
                aboutMe: 'About Me',
                viewProjects: 'View Projects',
                scroll: 'Scroll Down',
                
                // Language
                lang: 'English',
                
                // General Buttons
                readMore: 'Read More',
                viewAll: 'View All',
                send: 'Send',
                downloadCV: 'Download CV',
                
                // Pages
                // About Page
                myJourney: 'My Journey',
                professionalExperience: 'Professional Experience',
                education: 'Education',
                personalInfo: 'Personal Information',
                interests: 'Interests',
                
                // Skills Page
                webDevelopment: 'Web Development',
                design: 'Design',
                tools: 'Tools & Technologies',
                
                // Projects Page
                filterAll: 'All',
                filterWeb: 'Web Development',
                filterMobile: 'Mobile Apps',
                filterDesign: 'Design',
                filterEcommerce: 'E-commerce',
                
                // Blog Page
                searchPlaceholder: 'Search articles...',
                categories: 'Categories',
                recentPosts: 'Recent Posts',
                tags: 'Tags',
                
                // Contact Page
                letsConnect: "Let's Connect",
                sendMessage: 'Send Message',
                faq: 'FAQ'
            }
        };
        
        this.init();
    }
    
    init() {
        this.loadLanguage();
        this.setupEventListeners();
    }
    
    loadLanguage() {
        const savedLang = localStorage.getItem('preferredLanguage') || 'ar';
        this.setLanguage(savedLang);
    }
    
    setLanguage(lang) {
        this.currentLang = lang;
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        // تحديث النصوص
        this.updateTexts();
        
        // تحديث أزرار اللغة
        this.updateLanguageButtons();
        
        // حفظ التفضيل
        localStorage.setItem('preferredLanguage', lang);
        
        // إرسال حدث لتحديث المكونات الأخرى
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: lang }));
    }
    
    updateTexts() {
        const elements = document.querySelectorAll('[data-i18n]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (this.translations[this.currentLang][key]) {
                // الحفاظ على HTML الداخلي إذا كان موجوداً
                if (element.children.length > 0) {
                    const temp = document.createElement('div');
                    temp.innerHTML = this.translations[this.currentLang][key];
                    if (temp.children.length === 0) {
                        element.textContent = this.translations[this.currentLang][key];
                    }
                } else {
                    element.textContent = this.translations[this.currentLang][key];
                }
            }
        });
        
        // تحديث سمات العناصر الأخرى
        this.updateAttributes();
    }
    
    updateAttributes() {
        // تحديث النصوص في السمات مثل placeholder
        const searchInput = document.querySelector('input[placeholder]');
        if (searchInput) {
            const placeholderKey = searchInput.getAttribute('data-i18n-placeholder');
            if (placeholderKey && this.translations[this.currentLang][placeholderKey]) {
                searchInput.placeholder = this.translations[this.currentLang][placeholderKey];
            }
        }
    }
    
    updateLanguageButtons() {
        const langButtons = document.querySelectorAll('.lang-btn, .lang-option');
        
        langButtons.forEach(button => {
            const lang = button.getAttribute('data-lang') || this.currentLang;
            const langText = button.querySelector('.lang-text');
            
            if (langText) {
                langText.textContent = this.translations[this.currentLang].lang;
            }
            
            // تحديث حالة الزر النشط
            if (button.classList.contains('lang-option')) {
                if (lang === this.currentLang) {
                    button.classList.add('active');
                } else {
                    button.classList.remove('active');
                }
            }
        });
    }
    
    setupEventListeners() {
        // أزرار تبديل اللغة
        document.querySelectorAll('.lang-option').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = button.getAttribute('data-lang');
                this.setLanguage(lang);
            });
        });
        
        // تحديث الاتجاه عند تغيير اللغة
        window.addEventListener('languageChanged', (e) => {
            this.handleDirectionChange(e.detail);
        });
    }
    
    handleDirectionChange(lang) {
        const isRTL = lang === 'ar';
        
        // إضافة/إزالة كلاس الاتجاه
        document.body.classList.toggle('rtl', isRTL);
        document.body.classList.toggle('ltr', !isRTL);
        
        // تحديث CSS المتغيرات بناءً على الاتجاه
        this.updateDirectionalStyles(isRTL);
    }
    
    updateDirectionalStyles(isRTL) {
        const root = document.documentElement;
        
        if (isRTL) {
            root.style.setProperty('--text-align', 'right');
            root.style.setProperty('--float-direction', 'right');
            root.style.setProperty('--margin-start', 'margin-right');
            root.style.setProperty('--margin-end', 'margin-left');
            root.style.setProperty('--padding-start', 'padding-right');
            root.style.setProperty('--padding-end', 'padding-left');
            root.style.setProperty('--border-start', 'border-right');
            root.style.setProperty('--border-end', 'border-left');
        } else {
            root.style.setProperty('--text-align', 'left');
            root.style.setProperty('--float-direction', 'left');
            root.style.setProperty('--margin-start', 'margin-left');
            root.style.setProperty('--margin-end', 'margin-right');
            root.style.setProperty('--padding-start', 'padding-left');
            root.style.setProperty('--padding-end', 'padding-right');
            root.style.setProperty('--border-start', 'border-left');
            root.style.setProperty('--border-end', 'border-right');
        }
    }
    
    // وظيفة مساعدة للحصول على النص المترجم
    t(key) {
        return this.translations[this.currentLang][key] || key;
    }
}

// تهيئة مدير اللغة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    window.languageManager = new LanguageManager();
});