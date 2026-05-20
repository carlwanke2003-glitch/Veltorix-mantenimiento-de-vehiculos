/**
 * Veltorix - MÓDULO DE DESPLAZAMIENTO Y ANIMACIONES (SCROLL REVEAL)
 * Este módulo se encarga de:
 * 1. El botón flotante de retorno suave hacia arriba ("Back to Top").
 * 2. Las animaciones al hacer scroll (Scroll Reveal) que provocan que los elementos
 *    se deslicen hacia arriba con suavidad al ingresar al área de visualización del usuario.
 */

export function initScroll() {
    initBackToTop();
    initScrollReveal();
}

/**
 * 1. BOTÓN VOLVER ARRIBA ("BACK TO TOP")
 */
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    if (!backToTopBtn) return;

    // Escuchar el evento de desplazamiento global de la ventana
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Evento de clic para subir suavemente
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * 2. ANIMACIONES SCROLL REVEAL (INTERSECTION OBSERVER)
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    if (revealElements.length === 0) return;

    const observerOptions = {
        root: null,
        threshold: 0.15, // Se dispara cuando al menos 15% del elemento es visible
        rootMargin: '0px 0px -50px 0px' // Disparo anticipado para mejor experiencia
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Detener observación (animar solo una vez)
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}
