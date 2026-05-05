/* ============================================
   GESTIÓN DEL TEMA (DARK MODE)
   ============================================ */
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Verificar preferencia guardada
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.body.classList.add(savedTheme);
    htmlElement.setAttribute('data-theme', savedTheme);
}

// Cambiar tema al hacer clic
themeToggle.addEventListener('click', () => {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark-mode' : '');
    htmlElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
});

/* ============================================
   MENÚ HAMBURGUESA
   ============================================ */
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Cerrar menú al hacer clic fuera
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/* ============================================
   SCROLL TO TOP
   ============================================ */
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* ============================================
   ANIMACIONES AL HACER SCROLL
   ============================================ */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos animables
document.querySelectorAll('.service-card, .portfolio-card, .testimonial-card, .blog-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

/* ============================================
   ANIMACIÓN DE BARRAS DE HABILIDADES
   ============================================ */
const skillsSection = document.getElementById('skills');
let skillsAnimated = false;

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
            animateSkills();
            skillsAnimated = true;
            skillsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

function animateSkills() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
}

/* ============================================
   VALIDACIÓN Y ENVÍO DE FORMULARIO
   ============================================ */
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Limpiar mensajes previos
        formMessage.textContent = '';
        formMessage.style.color = '';

        // Validar formulario
        if (!validateForm()) {
            return;
        }

        // Recopilar datos
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            subject: document.getElementById('subject').value.trim(),
            message: document.getElementById('message').value.trim(),
            timestamp: new Date().toISOString()
        };

        try {
            // Simular envío (en producción, usar un backend real)
            await simulateSendEmail(formData);
            
            // Mostrar mensaje de éxito
            formMessage.textContent = '✓ ¡Mensaje enviado correctamente! Te responderé pronto.';
            formMessage.style.color = '#48bb78';
            
            // Limpiar formulario
            contactForm.reset();
            clearErrors();
            
            // Guardar en localStorage (para demostración)
            saveFormSubmission(formData);

        } catch (error) {
            formMessage.textContent = '✗ Error al enviar. Por favor, intenta de nuevo.';
            formMessage.style.color = '#e53e3e';
            console.error('Error:', error);
        }
    });
}

function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    let isValid = true;
    clearErrors();

    // Validar nombre
    if (!name || name.length < 3) {
        showError('name', 'El nombre debe tener al menos 3 caracteres');
        isValid = false;
    }

    // Validar email
    if (!email || !isValidEmail(email)) {
        showError('email', 'Por favor, ingresa un email válido');
        isValid = false;
    }

    // Validar asunto
    if (!subject || subject.length < 5) {
        showError('subject', 'El asunto debe tener al menos 5 caracteres');
        isValid = false;
    }

    // Validar mensaje
    if (!message || message.length < 10) {
        showError('message', 'El mensaje debe tener al menos 10 caracteres');
        isValid = false;
    }

    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(fieldId, errorMessage) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    field.parentElement.classList.add('error');
    errorElement.textContent = errorMessage;
    errorElement.classList.add('show');
}

function clearErrors() {
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
    });
    document.querySelectorAll('.error-message').forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
}

function simulateSendEmail(formData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simular un 95% de éxito
            if (Math.random() > 0.05) {
                resolve();
            } else {
                reject(new Error('Error simulado'));
            }
        }, 1500);
    });
}

function saveFormSubmission(formData) {
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    submissions.push(formData);
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
    console.log('Formulario guardado localmente:', submissions);
}

/* ============================================
   CONTADOR DE ESTADÍSTICAS
   ============================================ */
function animateCounter(element, target, duration = 2000) {
    const increment = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Animar estadísticas cuando el usuario llega a la sección
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stats = entry.target.querySelectorAll('.stat h4');
            stats.forEach(stat => {
                const value = parseInt(stat.textContent);
                animateCounter(stat, value);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const aboutSection = document.querySelector('.about');
if (aboutSection) {
    statsObserver.observe(aboutSection);
}

/* ============================================
   EFECTO DE SCROLL NAVBAR
   ============================================ */
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;

    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.05)';
    }

    lastScrollTop = scrollTop;
});

/* ============================================
   ACTIVE NAVBAR LINK
   ============================================ */
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

/* ============================================
   LAZY LOADING DE IMÁGENES
   ============================================ */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

/* ============================================
   FILTRO DE PORTFOLIO (OPCIONAL)
   ============================================ */
const filterButtons = document.querySelectorAll('.portfolio-filter');
const portfolioCards = document.querySelectorAll('.portfolio-card');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.filter;

            portfolioCards.forEach(card => {
                if (filter === 'all' || card.classList.contains(filter)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

/* ============================================
   TIPOGRAFÍA RESPONSIVA
   ============================================ */
function adjustTypography() {
    const width = window.innerWidth;
    const root = document.documentElement;

    if (width < 480) {
        root.style.fontSize = '14px';
    } else if (width < 768) {
        root.style.fontSize = '15px';
    } else if (width < 1024) {
        root.style.fontSize = '16px';
    } else {
        root.style.fontSize = '16px';
    }
}

window.addEventListener('resize', adjustTypography);
adjustTypography();

/* ============================================
   TECLADO Y ACCESIBILIDAD
   ============================================ */
// Soporte para navegación por teclado
document.addEventListener('keydown', (e) => {
    // ESC cierra el menú
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/* ============================================
   NOTIFICACIONES Y TOOLTIPS
   ============================================ */
function showNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            font-weight: 500;
            z-index: 10000;
            animation: slideInDown 0.3s ease-out;
        }
        .notification-success {
            background: #48bb78;
            color: white;
        }
        .notification-error {
            background: #e53e3e;
            color: white;
        }
        .notification-info {
            background: #667eea;
            color: white;
        }
    `;

    if (!document.head.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInUp 0.3s ease-in forwards';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

/* ============================================
   PERFORMANCE MONITORING
   ============================================ */
if ('PerformanceObserver' in window) {
    try {
        const perfObserver = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                console.log(`${entry.name}: ${entry.duration}ms`);
            }
        });

        perfObserver.observe({ entryTypes: ['navigation', 'resource', 'paint'] });
    } catch (e) {
        console.log('Performance API no soportada');
    }
}

/* ============================================
   DETECTAR CONEXIÓN
   ============================================ */
if ('navigator' in window && 'connection' in navigator) {
    const connection = navigator.connection;

    function logConnectionType() {
        const type = connection.effectiveType;
        console.log(`Tipo de conexión: ${type}`);

        if (type === '4g') {
            // Cargar recursos de alta calidad
        } else if (type === '3g') {
            // Cargar recursos moderados
        } else {
            // Cargar recursos de baja calidad
        }
    }

    logConnectionType();
    connection.addEventListener('change', logConnectionType);
}

/* ============================================
   SERVICE WORKER (PWA)
   ============================================ */
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').then(registration => {
        console.log('Service Worker registrado:', registration);
    }).catch(error => {
        console.log('Error al registrar Service Worker:', error);
    });
}

/* ============================================
   ANIMACIÓN DE NÚMEROS
   ============================================ */
function animateNumber(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const animate = () => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
        } else {
            element.textContent = Math.floor(current);
            requestAnimationFrame(animate);
        }
    };

    animate();
}

/* ============================================
   INICIALIZACIÓN GENERAL
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Página web cargada correctamente');

    // Verificar soporte de características
    if ('serviceWorker' in navigator) {
        console.log('✓ Service Workers soportados');
    }
    if ('intersectionObserver' in window) {
        console.log('✓ Intersection Observer soportado');
    }
    if ('localStorage' in window) {
        console.log('✓ Local Storage soportado');
    }
});

/* ============================================
   DETECTAR NAVEGADOR
   ============================================ */
function getBrowserInfo() {
    const ua = navigator.userAgent;
    let browserName = 'Desconocido';

    if (ua.indexOf('Chrome') > -1 && ua.indexOf('Chromium') === -1) {
        browserName = 'Chrome';
    } else if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) {
        browserName = 'Safari';
    } else if (ua.indexOf('Firefox') > -1) {
        browserName = 'Firefox';
    } else if (ua.indexOf('MSIE') > -1 || ua.indexOf('Trident') > -1) {
        browserName = 'IE';
    }

    return browserName;
}

console.log(`Navegador: ${getBrowserInfo()}`);
