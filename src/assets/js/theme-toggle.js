// Gerenciador de Tema Claro/Escuro
class ThemeManager {
    constructor() {
        this.themeToggle = null;
        this.currentTheme = this.getStoredTheme() || 'light';
        this.init();
    }
    
    init() {
        this.createThemeToggle();
        this.applyTheme(this.currentTheme);
        this.setupEventListeners();
    }
    
    createThemeToggle() {
        // Criar botão de toggle se não existir
        if (!document.getElementById('themeToggle')) {
            const toggleHtml = `
                <button id="themeToggle" class="btn btn-outline-secondary theme-toggle-btn" 
                        aria-label="Alternar tema">
                    <i class="fas fa-moon"></i>
                    <span class="theme-text">Escuro</span>
                </button>
            `;
            
            // Adicionar ao navbar se existir
            const navbar = document.querySelector('.navbar .navbar-collapse');
            if (navbar) {
                const div = document.createElement('div');
                div.className = 'theme-toggle-container ms-3';
                div.innerHTML = toggleHtml;
                navbar.appendChild(div);
            }
        }
        
        this.themeToggle = document.getElementById('themeToggle');
    }
    
    setupEventListeners() {
        if (this.themeToggle) {
            this.themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
        
        // Observar mudanças de preferência do sistema
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', (e) => {
            if (!this.getStoredTheme()) { // Só seguir sistema se não tiver preferência salva
                this.applyTheme(e.matches ? 'dark' : 'light');
            }
        });
    }
    
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.currentTheme);
        this.storeTheme(this.currentTheme);
        this.updateToggleButton();
    }
    
    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        
        // Aplicar classes específicas do tema
        document.body.classList.remove('theme-light', 'theme-dark');
        document.body.classList.add(`theme-${theme}`);
        
        // Atualizar meta theme-color
        this.updateMetaThemeColor(theme);
        
        // Disparar evento personalizado
        window.dispatchEvent(new CustomEvent('themeChange', { detail: { theme } }));
    }
    
    updateMetaThemeColor(theme) {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        
        const color = theme === 'dark' ? '#1A1A1A' : '#0d6efd';
        metaThemeColor.setAttribute('content', color);
    }
    
    updateToggleButton() {
        if (this.themeToggle) {
            const icon = this.themeToggle.querySelector('i');
            const text = this.themeToggle.querySelector('.theme-text');
            
            if (this.currentTheme === 'dark') {
                icon.className = 'fas fa-sun';
                text.textContent = 'Claro';
            } else {
                icon.className = 'fas fa-moon';
                text.textContent = 'Escuro';
            }
        }
    }
    
    getStoredTheme() {
        return localStorage.getItem('portfolio-theme');
    }
    
    storeTheme(theme) {
        localStorage.setItem('portfolio-theme', theme);
    }
}

// CSS dinâmico para o tema escuro
function injectThemeStyles() {
    const style = document.createElement('style');
    style.id = 'theme-styles';
    style.textContent = `
        [data-theme="dark"] {
            /* Cores do tema escuro */
            --bg-light: #1A1A1A;
            --bg-light-secondary: #2D2D2D;
            --text-primary: #FFFFFF;
            --text-secondary: #CCCCCC;
            --text-light: #999999;
        }
        
        [data-theme="dark"] .section--light {
            background-color: var(--bg-light);
            color: var(--text-primary);
        }
        
        [data-theme="dark"] .section--secondary {
            background-color: var(--bg-light-secondary);
            color: var(--text-primary);
        }
        
        [data-theme="dark"] .card {
            background-color: var(--bg-light-secondary);
            color: var(--text-primary);
            border-color: #444;
        }
        
        [data-theme="dark"] .form-control {
            background-color: var(--bg-light-secondary);
            border-color: #444;
            color: var(--text-primary);
        }
        
        [data-theme="dark"] .form-control:focus {
            background-color: var(--bg-light-secondary);
            color: var(--text-primary);
        }
        
        .theme-toggle-btn {
            border: 1px solid var(--text-secondary);
            color: var(--text-secondary);
            padding: 0.375rem 0.75rem;
            transition: all 0.3s ease;
        }
        
        .theme-toggle-btn:hover {
            background-color: var(--secondary-color);
            border-color: var(--secondary-color);
            color: white;
        }
        
        .theme-text {
            margin-left: 0.5rem;
            font-size: 0.875rem;
        }
        
        @media (max-width: 768px) {
            .theme-toggle-container {
                margin: 1rem 0 !important;
                text-align: center;
            }
        }
    `;
    document.head.appendChild(style);
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    injectThemeStyles();
    window.themeManager = new ThemeManager();
});

function injectThemeStyles() {
    const style = document.createElement('style');
    style.id = 'theme-styles';
    style.textContent = `
        [data-theme="dark"] {
            /* Cores do tema escuro */
            --bg-light: #1A1A1A;
            --bg-light-secondary: #2D2D2D;
            --text-primary: #FFFFFF;
            --text-secondary: #CCCCCC;
            --text-light: #999999;
        }
        
        /* Modal no modo escuro */
        [data-theme="dark"] .modal-content {
            background-color: var(--bg-light-secondary);
            color: var(--text-primary);
        }
        
        [data-theme="dark"] .form-label {
            color: var(--text-primary) !important;
        }
        
        [data-theme="dark"] .form-control {
            background-color: var(--bg-light);
            border-color: #444;
            color: var(--text-primary);
        }
        
        [data-theme="dark"] .form-control:focus {
            background-color: var(--bg-light);
            color: var(--text-primary);
            border-color: var(--secondary-color);
        }
        
        [data-theme="dark"] .form-text {
            color: var(--text-secondary) !important;
        }
        
        /* Seções no modo escuro */
        [data-theme="dark"] .section--light {
            background-color: var(--bg-light);
            color: var(--text-primary);
        }
        
        [data-theme="dark"] .section--secondary {
            background-color: var(--bg-light-secondary);
            color: var(--text-primary);
        }
        
        [data-theme="dark"] .card {
            background-color: var(--bg-light-secondary);
            color: var(--text-primary);
            border-color: #444;
        }
        
        [data-theme="dark"] .about-text,
        [data-theme="dark"] .skill-description,
        [data-theme="dark"] .stat-label {
            color: var(--text-secondary) !important;
        }
        
        /* Footer no modo escuro */
        [data-theme="dark"] .footer {
            background: var(--bg-dark) !important;
            color: var(--text-primary) !important;
        }
        
        [data-theme="dark"] .footer p {
            color: var(--text-secondary) !important;
        }
        
        .theme-toggle-btn {
            border: 1px solid var(--text-secondary);
            color: var(--text-secondary);
            padding: 0.375rem 0.75rem;
            transition: all 0.3s ease;
        }
        
        .theme-toggle-btn:hover {
            background-color: var(--secondary-color);
            border-color: var(--secondary-color);
            color: white;
        }
        
        .theme-text {
            margin-left: 0.5rem;
            font-size: 0.875rem;
        }
        
        @media (max-width: 768px) {
            .theme-toggle-container {
                margin: 1rem 0 !important;
                text-align: center;
            }
        }
    `;
    document.head.appendChild(style);
}