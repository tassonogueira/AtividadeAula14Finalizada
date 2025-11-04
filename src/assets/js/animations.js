// Gerenciador de Animações e Efeitos
class AnimationManager {
    constructor() {
        this.observer = null;
        this.init();
    }
    
    init() {
        this.setupScrollAnimations();
        this.setupClickEffects();
        this.setupHoverEffects();
        this.setupSkillAnimations();
    }
    
    setupScrollAnimations() {
        // Animações com Intersection Observer
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Animar barras de progresso das skills
                    if (entry.target.id === 'habilidades') {
                        this.animateSkillBars();
                    }
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observar elementos com data-animate
        document.querySelectorAll('[data-animate]').forEach(el => {
            this.observer.observe(el);
        });
    }
    
    setupClickEffects() {
        // Efeito de partículas no clique
        document.addEventListener('click', (e) => {
            this.createClickEffect(e.clientX, e.clientY);
            this.createParticles(e.clientX, e.clientY);
        });
    }
    
    setupHoverEffects() {
        // Efeitos de hover em cards
        document.querySelectorAll('.card, .skill-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px)';
                card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
                card.style.boxShadow = '';
            });
        });
    }
    
    setupSkillAnimations() {
        // Configurar observador para seção de habilidades
        const skillsSection = document.getElementById('habilidades');
        if (skillsSection) {
            const skillsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateSkillBars();
                        skillsObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            
            skillsObserver.observe(skillsSection);
        }
    }
    
    animateSkillBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        
        progressBars.forEach(bar => {
            const percentage = bar.parentElement.nextElementSibling?.textContent;
            if (percentage) {
                const finalWidth = parseInt(percentage);
                bar.style.width = '0%';
                
                setTimeout(() => {
                    bar.style.width = finalWidth + '%';
                }, 300);
            }
        });
    }
    
    createClickEffect(x, y) {
        const effect = document.createElement('div');
        effect.className = 'click-effect';
        effect.style.left = (x - 20) + 'px';
        effect.style.top = (y - 20) + 'px';
        
        document.body.appendChild(effect);
        
        setTimeout(() => {
            effect.remove();
        }, 600);
    }
    
    createParticles(x, y) {
        const particleCount = 8;
        
        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
                
                const angle = (Math.PI * 2 * i) / particleCount;
                const distance = 50 + Math.random() * 50;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance;
                
                particle.style.setProperty('--tx', tx + 'px');
                particle.style.setProperty('--ty', ty + 'px');
                
                const colors = ['#1ABC9C', '#0d6efd', '#6f42c1', '#E34F26', '#F7DF1E'];
                const randomColor = colors[Math.floor(Math.random() * colors.length)];
                particle.style.background = randomColor;
                
                const size = 4 + Math.random() * 6;
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';
                
                document.body.appendChild(particle);
                
                setTimeout(() => {
                    particle.remove();
                }, 1000);
            }, i * 50);
        }
    }
    
    // Função para animação de digitação (typewriter)
    typeWriter(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
}

// Inicializar animações
document.addEventListener('DOMContentLoaded', function() {
    window.animationManager = new AnimationManager();
});