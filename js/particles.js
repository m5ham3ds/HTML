// تأثيرات الجسيمات المتقدمة
class ParticlesSystem {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.options = {
            particleCount: options.particleCount || 50,
            colors: options.colors || ['#ffffff', '#4361ee', '#4cc9f0', '#f72585'],
            speed: options.speed || 10,
            size: options.size || { min: 2, max: 6 },
            opacity: options.opacity || { min: 0.2, max: 0.7 },
            ...options
        };

        this.particles = [];
        this.canvas = null;
        this.ctx = null;
        this.animationId = null;
        
        this.init();
    }

    init() {
        this.createCanvas();
        this.createParticles();
        this.animate();
        this.setupResize();
    }

    createCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.className = 'particles-canvas';
        this.canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
        `;
        
        this.container.style.position = 'relative';
        this.container.appendChild(this.canvas);
        
        this.ctx = this.canvas.getContext('2d');
        this.resizeCanvas();
    }

    resizeCanvas() {
        this.canvas.width = this.container.offsetWidth;
        this.canvas.height = this.container.offsetHeight;
    }

    setupResize() {
        const resizeObserver = new ResizeObserver(() => {
            this.resizeCanvas();
        });
        
        resizeObserver.observe(this.container);
    }

    createParticles() {
        for (let i = 0; i < this.options.particleCount; i++) {
            this.particles.push(this.createParticleData());
        }
    }

    createParticleData() {
        const color = this.options.colors[
            Math.floor(Math.random() * this.options.colors.length)
        ];
        
        const size = Math.random() * 
            (this.options.size.max - this.options.size.min) + 
            this.options.size.min;
            
        const opacity = Math.random() * 
            (this.options.opacity.max - this.options.opacity.min) + 
            this.options.opacity.min;

        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: size,
            speedX: (Math.random() - 0.5) * 2,
            speedY: (Math.random() - 0.5) * 2,
            color: color,
            opacity: opacity,
            wobble: Math.random() * 2,
            wobbleSpeed: Math.random() * 0.02 + 0.01
        };
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach((particle, index) => {
            // تحديث الموضع
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // تأثير التمايل
            particle.wobble += particle.wobbleSpeed;
            const wobbleX = Math.sin(particle.wobble) * 0.5;
            const wobbleY = Math.cos(particle.wobble) * 0.5;
            
            // التحقق من الحدود
            if (particle.x > this.canvas.width + particle.size) {
                particle.x = -particle.size;
            } else if (particle.x < -particle.size) {
                particle.x = this.canvas.width + particle.size;
            }
            
            if (particle.y > this.canvas.height + particle.size) {
                particle.y = -particle.size;
            } else if (particle.y < -particle.size) {
                particle.y = this.canvas.height + particle.size;
            }
            
            // رسم الجسيم
            this.drawParticle(particle, wobbleX, wobbleY);
            
            // رسم الخطوط بين الجسيمات القريبة
            this.drawConnections(particle, index);
        });
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }

    drawParticle(particle, wobbleX, wobbleY) {
        this.ctx.save();
        this.ctx.globalAlpha = particle.opacity;
        
        // إنشاء تدرج شعاعي
        const gradient = this.ctx.createRadialGradient(
            particle.x + wobbleX, 
            particle.y + wobbleY, 
            0,
            particle.x + wobbleX, 
            particle.y + wobbleY, 
            particle.size
        );
        
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(1, 'transparent');
        
        this.ctx.fillStyle = gradient;
        this.ctx.beginPath();
        this.ctx.arc(
            particle.x + wobbleX, 
            particle.y + wobbleY, 
            particle.size, 
            0, 
            Math.PI * 2
        );
        this.ctx.fill();
        
        this.ctx.restore();
    }

    drawConnections(currentParticle, currentIndex) {
        const maxDistance = 100;
        
        this.particles.forEach((otherParticle, otherIndex) => {
            if (currentIndex === otherIndex) return;
            
            const dx = currentParticle.x - otherParticle.x;
            const dy = currentParticle.y - otherParticle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < maxDistance) {
                const opacity = 1 - (distance / maxDistance);
                
                this.ctx.save();
                this.ctx.globalAlpha = opacity * 0.3;
                this.ctx.strokeStyle = currentParticle.color;
                this.ctx.lineWidth = 1;
                this.ctx.beginPath();
                this.ctx.moveTo(currentParticle.x, currentParticle.y);
                this.ctx.lineTo(otherParticle.x, otherParticle.y);
                this.ctx.stroke();
                this.ctx.restore();
            }
        });
    }

    addParticles(count = 5) {
        for (let i = 0; i < count; i++) {
            this.particles.push(this.createParticleData());
        }
    }

    removeParticles(count = 5) {
        this.particles.splice(0, Math.min(count, this.particles.length));
    }

    updateOptions(newOptions) {
        this.options = { ...this.options, ...newOptions };
    }

    destroy() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        if (this.canvas && this.canvas.parentElement) {
            this.canvas.parentElement.removeChild(this.canvas);
        }
        
        this.particles = [];
    }
}

// تهيئة أنظمة الجسيمات
document.addEventListener('DOMContentLoaded', () => {
    // جسيمات الهيرو
    const heroParticles = document.getElementById('heroParticles');
    if (heroParticles) {
        window.heroParticlesSystem = new ParticlesSystem('heroParticles', {
            particleCount: 30,
            colors: ['#ffffff', '#4361ee', '#4cc9f0'],
            speed: 2,
            size: { min: 2, max: 4 },
            opacity: { min: 0.1, max: 0.3 }
        });
    }
    
    // جسيمات الفوتر
    const footerParticles = document.getElementById('footerParticles');
    if (footerParticles) {
        window.footerParticlesSystem = new ParticlesSystem('footerParticles', {
            particleCount: 20,
            colors: ['#4361ee', '#4cc9f0', '#f72585'],
            speed: 1,
            size: { min: 1, max: 3 },
            opacity: { min: 0.05, max: 0.1 }
        });
    }
});

// تصدير الفئة للاستخدام الخارجي
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ParticlesSystem;
}