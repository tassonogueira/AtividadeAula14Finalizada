// Arquivo principal que inicializa todas as funcionalidades
class PortfolioApp {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupNavigation();
        this.setupSmoothScroll();
        this.setupHeaderEffects();
        this.setupAOS();
        this.setupParticles();
        this.setupFormValidation();
        this.setupThemeToggle();
        this.setupAnimations();
        this.setupObservers();
    }
    
    setupNavigation() {
        // Fechar navbar mobile ao clicar em um link
        const navLinks = document.querySelectorAll('.nav-link');
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            });
        });
    }
    
    setupSmoothScroll() {
        // Scroll suave para âncoras
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80; // Compensar navbar fixa
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    setupHeaderEffects() {
        // Efeito de scroll no header
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            const scrollY = window.scrollY;
            
            if (scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Efeito de parallax no hero
            const hero = document.querySelector('.hero-section');
            if (hero) {
                hero.style.transform = `translateY(${scrollY * 0.5}px)`;
            }
        });
    }
    
    setupAOS() {
        // Inicializar AOS (Animate On Scroll)
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 1000,
                once: true,
                offset: 100,
                easing: 'ease-out-cubic'
            });
        }
    }
    
    setupParticles() {
        // Particles.js já é inicializado pelo arquivo próprio
        // Esta função garante que as partículas sejam recarregadas se necessário
        window.addEventListener('load', () => {
            if (typeof particlesJS !== 'undefined' && !window.pJSDom) {
                // Recarregar partículas se não carregaram
                setTimeout(() => {
                    if (document.getElementById('particles-js')) {
                        particlesJS('particles-js', {});
                    }
                }, 1000);
            }
        });
    }
    
    setupFormValidation() {
        // Form validation é inicializado pelo seu próprio arquivo
        // Esta função serve como fallback
        const contactForm = document.getElementById('contactForm');
        if (contactForm && !window.FormValidator) {
            console.warn('FormValidator não encontrado. Verifique o arquivo form-validation.js');
        }
    }
    
    setupThemeToggle() {
        // Theme toggle é inicializado pelo seu próprio arquivo
        if (!window.themeManager) {
            console.warn('ThemeManager não encontrado. Verifique o arquivo theme-toggle.js');
        }
    }
    
    setupAnimations() {
        // Animations são gerenciadas pelo AnimationManager
        if (!window.animationManager) {
            console.warn('AnimationManager não encontrado. Verifique o arquivo animations.js');
        }
    }
    
    setupObservers() {
        // Observer para elementos que entram na viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, { threshold: 0.1 });
        
        // Observar elementos importantes
        document.querySelectorAll('.skill-card, .project-card, .stat-item').forEach(el => {
            observer.observe(el);
        });
    }
    
    // Utilitários
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Inicializar aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    // Verificar se todos os recursos estão carregados
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initApp);
    } else {
        initApp();
    }
    
    function initApp() {
        window.portfolioApp = new PortfolioApp();
        
        // Adicionar classe loaded para transições suaves
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 100);
    }
});

// Handle errors globais
window.addEventListener('error', function(e) {
    console.error('Erro global:', e.error);
});

// Export para uso em outros arquivos se necessário
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioApp;
}