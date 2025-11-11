// تصفية المشاريع
class ProjectsFilter {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupFilterAnimation();
    }

    setupEventListeners() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectItems = document.querySelectorAll('.project-item-detailed');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // إزالة النشاط من جميع الأزرار
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // إضافة النشاط للزر المحدد
                button.classList.add('active');
                
                const filterValue = button.getAttribute('data-filter');
                this.filterProjects(projectItems, filterValue);
            });
        });
    }

    filterProjects(projectItems, filterValue) {
        projectItems.forEach(item => {
            const categories = item.getAttribute('data-category').split(' ');
            
            if (filterValue === 'all' || categories.includes(filterValue)) {
                this.showProject(item);
            } else {
                this.hideProject(item);
            }
        });
        
        // إعادة ترتيب الشبكة بعد التصفية
        this.rearrangeGrid();
    }

    showProject(item) {
        item.style.display = 'block';
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        }, 50);
    }

    hideProject(item) {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        setTimeout(() => {
            item.style.display = 'none';
        }, 300);
    }

    rearrangeGrid() {
        const container = document.querySelector('.projects-grid-detailed');
        if (container) {
            // إضافة تأثير إعادة الترتيب
            container.style.transition = 'all 0.3s ease';
            setTimeout(() => {
                container.style.transition = '';
            }, 300);
        }
    }

    setupFilterAnimation() {
        // إضافة أنماط التصفية إذا لم تكن موجودة
        if (!document.querySelector('#filter-styles')) {
            const styles = document.createElement('style');
            styles.id = 'filter-styles';
            styles.textContent = `
                .filter-buttons {
                    display: flex;
                    justify-content: center;
                    flex-wrap: wrap;
                    gap: 1rem;
                    margin-bottom: 3rem;
                }
                
                .filter-btn {
                    padding: 0.75rem 1.5rem;
                    background: var(--bg-secondary);
                    border: 2px solid var(--border-color);
                    border-radius: var(--radius);
                    color: var(--text-secondary);
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .filter-btn:hover {
                    background: var(--primary-color);
                    color: white;
                    border-color: var(--primary-color);
                    transform: translateY(-2px);
                }
                
                .filter-btn.active {
                    background: var(--primary-color);
                    color: white;
                    border-color: var(--primary-color);
                }
                
                .projects-grid-detailed {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
                    gap: 2rem;
                }
                
                .project-item-detailed {
                    transition: all 0.3s ease;
                    opacity: 1;
                    transform: scale(1);
                }
                
                @media (max-width: 768px) {
                    .projects-grid-detailed {
                        grid-template-columns: 1fr;
                    }
                    
                    .filter-buttons {
                        gap: 0.5rem;
                    }
                    
                    .filter-btn {
                        padding: 0.5rem 1rem;
                        font-size: 0.9rem;
                    }
                }
            `;
            document.head.appendChild(styles);
        }
    }
}

// تهيئة تصفية المشاريع عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    window.projectsFilter = new ProjectsFilter();
});