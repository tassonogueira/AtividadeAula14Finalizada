// Configuração do Particles.js para efeito de partículas no background
particlesJS('particles-js', {
    particles: {
        number: {
            value: 120, 
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: ['#1ABC9C', '#0d6efd', '#6f42c1', '#FFFFFF', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A']
        },
        shape: {
            type: 'star',
            stroke: {
                width: 0,
                color: '#000000'
            },
            polygon: {
                nb_sides: 5
            }
        },
        opacity: {
            value: 0.7, // Aumentado para melhor visibilidade
            random: true,
            anim: {
                enable: true,
                speed: 1,
                opacity_min: 0.3, // Aumentado mínimo
                sync: false
            }
        },
        size: {
            value: 4, // Aumentado de 3 para 4
            random: true,
            anim: {
                enable: true,
                speed: 2,
                size_min: 1, // Aumentado mínimo
                sync: false
            }
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#1ABC9C',
            opacity: 0.4, // Aumentado
            width: 1.5 // Aumentado
        },
        move: {
            enable: true,
            speed: 3, // Aumentado
            direction: 'none',
            random: true,
            straight: false,
            out_mode: 'out',
            bounce: false,
            attract: {
                enable: false,
                rotateX: 600,
                rotateY: 1200
            }
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: {
                enable: true,
                mode: 'repulse'
            },
            onclick: {
                enable: true,
                mode: 'push'
            },
            resize: true
        },
        modes: {
            grab: {
                distance: 400,
                line_linked: {
                    opacity: 1
                }
            },
            bubble: {
                distance: 400,
                size: 40,
                duration: 2,
                opacity: 8,
                speed: 3
            },
            repulse: {
                distance: 120, // Aumentado
                duration: 0.4
            },
            push: {
                particles_nb: 6 // Aumentado
            },
            remove: {
                particles_nb: 2
            }
        }
    },
    retina_detect: true
});

// Atualizar partículas quando o tema mudar
window.addEventListener('themeChange', function(e) {
    setTimeout(() => {
        if (window.pJSDom && window.pJSDom[0]) {
            // Atualizar cores baseadas no tema
            const theme = e.detail.theme;
            const colors = theme === 'dark' 
                ? ['#1ABC9C', '#0d6efd', '#6f42c1', '#FFFFFF', '#FF6B6B', '#4ECDC4'] 
                : ['#1ABC9C', '#0d6efd', '#6f42c1', '#333333', '#FF6B6B', '#4ECDC4'];
            
            window.pJSDom[0].pJS.particles.color.value = colors;
            window.pJSDom[0].pJS.fn.particlesRefresh();
        }
    }, 100);
});