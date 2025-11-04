// Validação do formulário de contato
class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.fields = {
            nome: {
                element: document.getElementById('nome'),
                error: document.getElementById('nomeError'),
                validate: (value) => this.validateNome(value)
            },
            email: {
                element: document.getElementById('email'),
                error: document.getElementById('emailError'),
                validate: (value) => this.validateEmail(value)
            },
            mensagem: {
                element: document.getElementById('mensagem'),
                error: document.getElementById('mensagemError'),
                validate: (value) => this.validateMensagem(value)
            }
        };
        
        this.successMessage = document.getElementById('successMessage');
        this.charCount = document.getElementById('charCount');
        
        this.init();
    }
    
    init() {
        // Event listeners para validação em tempo real
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.fields[fieldName];
            
            field.element.addEventListener('blur', () => {
                this.validateField(fieldName);
            });
            
            field.element.addEventListener('input', () => {
                this.clearError(fieldName);
                
                // Atualizar contador de caracteres para mensagem
                if (fieldName === 'mensagem' && this.charCount) {
                    this.charCount.textContent = field.element.value.length;
                }
            });
        });
        
        // Submit do formulário
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }
    
    validateField(fieldName) {
        const field = this.fields[fieldName];
        const value = field.element.value.trim();
        const isValid = field.validate(value);
        
        if (!isValid) {
            this.showError(fieldName);
        } else {
            this.showSuccess(fieldName);
        }
        
        return isValid;
    }
    
    validateAll() {
        let isValid = true;
        
        Object.keys(this.fields).forEach(fieldName => {
            if (!this.validateField(fieldName)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    validateNome(value) {
        if (value.length < 2) {
            return false;
        }
        
        if (value.length > 50) {
            return false;
        }
        
        // Permitir apenas letras, espaços e acentos
        const regex = /^[a-zA-ZÀ-ÿ\s']+$/;
        return regex.test(value);
    }
    
    validateEmail(value) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(value);
    }
    
    validateMensagem(value) {
        return value.length >= 10 && value.length <= 500;
    }
    
    showError(fieldName) {
        const field = this.fields[fieldName];
        field.element.classList.add('error');
        field.element.classList.remove('success');
        field.error.style.display = 'block';
    }
    
    showSuccess(fieldName) {
        const field = this.fields[fieldName];
        field.element.classList.add('success');
        field.element.classList.remove('error');
        field.error.style.display = 'none';
    }
    
    clearError(fieldName) {
        const field = this.fields[fieldName];
        field.element.classList.remove('error', 'success');
        field.error.style.display = 'none';
    }
    
    handleSubmit() {
        if (this.validateAll()) {
            this.showLoading();
            
            // Simular envio (substituir por API real depois)
            setTimeout(() => {
                this.showSuccessMessage();
                this.form.reset();
                this.resetCharCount();
                this.hideLoading();
                
                // Fechar modal após 2 segundos
                setTimeout(() => {
                    const modal = bootstrap.Modal.getInstance(document.getElementById('contatoModal'));
                    if (modal) {
                        modal.hide();
                    }
                }, 2000);
            }, 1500);
        } else {
            this.shakeForm();
        }
    }
    
    showSuccessMessage() {
        if (this.successMessage) {
            this.successMessage.style.display = 'block';
            setTimeout(() => {
                this.successMessage.style.display = 'none';
            }, 3000);
        } else {
            alert('Mensagem enviada com sucesso! Entrarei em contato em breve.');
        }
    }
    
    showLoading() {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
        submitBtn.disabled = true;
        
        // Guardar texto original para restaurar depois
        submitBtn.setAttribute('data-original-text', originalText);
    }
    
    hideLoading() {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.getAttribute('data-original-text');
        
        if (originalText) {
            submitBtn.innerHTML = originalText;
        }
        submitBtn.disabled = false;
    }
    
    resetCharCount() {
        if (this.charCount) {
            this.charCount.textContent = '0';
        }
    }
    
    shakeForm() {
        this.form.classList.add('shake');
        setTimeout(() => {
            this.form.classList.remove('shake');
        }, 500);
    }
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        new FormValidator('contactForm');
    }
    
    // Adicionar CSS para animação de shake
    const style = document.createElement('style');
    style.textContent = `
        .shake {
            animation: shake 0.5s ease-in-out;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
});