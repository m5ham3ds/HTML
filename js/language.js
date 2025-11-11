// دعم تبديل اللغات (العربية والإنجليزية)

const translations = {
    ar: {
        // الرأس والتنقل
        'header-logo': 'موقعي',
        'nav-home': 'الرئيسية',
        'nav-about': 'من أنا',
        'nav-skills': 'مهاراتي',
        'nav-projects': 'مشاريعي',
        'nav-blog': 'المدونة',
        'nav-contact': 'اتصل بي',
        
        // الصفحة الرئيسية
        'hero-title': 'مرحباً، أنا [اسمك]',
        'hero-subtitle': 'مطور ويب ومصمم واجهات مستخدم',
        'hero-btn': 'تعرف عليّ أكثر',
        
        // قسم من أنا
        'about-title': 'من أنا',
        'about-subtitle': 'مرحباً، أنا [اسمك]',
        'about-text1': 'أنا مطور ويب متخصص في إنشاء تطبيقات ويب حديثة وتفاعلية. لدي شغف كبير بتحويل الأفكار إلى واقع رقمي ملموس باستخدام أحدث التقنيات وأفضل الممارسات.',
        'about-text2': 'أعمل في مجال تطوير الويب منذ أكثر من 5 سنوات، وخلال هذه الفترة قمت بتنفيذ العديد من المشاريع الناجحة للعملاء من مختلف القطاعات.',
        'about-text3': 'أؤمن بالتعلم المستمر وأتابع آخر التطورات في عالم التكنولوجيا لأقدم دائماً أفضل الحلول التقنية.',
        'about-btn': 'تواصل معي',
        
        // قسم المهارات
        'skills-title': 'مهاراتي',
        'skills-frontend': 'تطوير الواجهة الأمامية',
        'skills-backend': 'تطوير الواجهة الخلفية',
        'skills-design': 'التصميم',
        
        // قسم المشاريع
        'projects-title': 'أفضل مشاريعي',
        'projects-view-all': 'عرض جميع المشاريع',
        'project-view': 'عرض المشروع',
        
        // قسم الإحصائيات
        'stats-projects': 'مشروع مكتمل',
        'stats-coffee': 'كوب قهوة',
        'stats-clients': 'عميل سعيد',
        'stats-awards': 'جوائز',
        
        // قسم الاتصال
        'contact-title': 'تواصل معي',
        'contact-email': 'البريد الإلكتروني',
        'contact-phone': 'الهاتف',
        'contact-location': 'الموقع',
        'contact-send': 'إرسال الرسالة',
        
        // الفوتر
        'footer-social': 'تواصل معي عبر وسائل التواصل الاجتماعية',
        'footer-copyright': '© 2025 [اسمك]. جميع الحقوق محفوظة. تم التصميم والتطوير بواسطة Manus.'
    },
    en: {
        // Header and Navigation
        'header-logo': 'My Portfolio',
        'nav-home': 'Home',
        'nav-about': 'About',
        'nav-skills': 'Skills',
        'nav-projects': 'Projects',
        'nav-blog': 'Blog',
        'nav-contact': 'Contact',
        
        // Home Page
        'hero-title': 'Hello, I\'m [Your Name]',
        'hero-subtitle': 'Web Developer & UI/UX Designer',
        'hero-btn': 'Learn More About Me',
        
        // About Section
        'about-title': 'About Me',
        'about-subtitle': 'Hello, I\'m [Your Name]',
        'about-text1': 'I\'m a specialized web developer creating modern and interactive web applications. I have a great passion for turning ideas into tangible digital reality using the latest technologies and best practices.',
        'about-text2': 'I have been working in web development for over 5 years, during which I have successfully implemented many projects for clients from various sectors.',
        'about-text3': 'I believe in continuous learning and follow the latest developments in technology to always provide the best technical solutions.',
        'about-btn': 'Contact Me',
        
        // Skills Section
        'skills-title': 'My Skills',
        'skills-frontend': 'Frontend Development',
        'skills-backend': 'Backend Development',
        'skills-design': 'Design',
        
        // Projects Section
        'projects-title': 'My Best Projects',
        'projects-view-all': 'View All Projects',
        'project-view': 'View Project',
        
        // Stats Section
        'stats-projects': 'Completed Projects',
        'stats-coffee': 'Cups of Coffee',
        'stats-clients': 'Happy Clients',
        'stats-awards': 'Awards',
        
        // Contact Section
        'contact-title': 'Contact Me',
        'contact-email': 'Email',
        'contact-phone': 'Phone',
        'contact-location': 'Location',
        'contact-send': 'Send Message',
        
        // Footer
        'footer-social': 'Follow me on social media',
        'footer-copyright': '© 2025 [Your Name]. All rights reserved. Designed and developed by Manus.'
    }
};

// الحصول على اللغة المحفوظة أو استخدام العربية كافتراضية
const currentLanguage = localStorage.getItem('language') || 'ar';

// تطبيق اللغة عند التحميل
document.addEventListener('DOMContentLoaded', function() {
    applyLanguage(currentLanguage);
    updateLanguageButton();
});

// دالة تطبيق اللغة
function applyLanguage(lang) {
    const html = document.documentElement;
    
    if (lang === 'en') {
        html.lang = 'en';
        html.dir = 'ltr';
    } else {
        html.lang = 'ar';
        html.dir = 'rtl';
    }
    
    // تحديث جميع العناصر التي تحتوي على data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    localStorage.setItem('language', lang);
}

// دالة تحديث زر اللغة
function updateLanguageButton() {
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        const currentLang = localStorage.getItem('language') || 'ar';
        if (currentLang === 'ar') {
            langToggle.innerHTML = '<i class="fas fa-language"></i> EN';
        } else {
            langToggle.innerHTML = '<i class="fas fa-language"></i> AR';
        }
    }
}

// معالج تبديل اللغة
const langToggle = document.getElementById('langToggle');
if (langToggle) {
    langToggle.addEventListener('click', function() {
        const currentLang = localStorage.getItem('language') || 'ar';
        const newLang = currentLang === 'ar' ? 'en' : 'ar';
        applyLanguage(newLang);
        updateLanguageButton();
        
        // إعادة تحميل الصفحة لتطبيق التغييرات بالكامل
        location.reload();
    });
}
