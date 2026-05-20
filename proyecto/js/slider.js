/**
 * AUTOFIX PRO - MÓDULO DE HERO SLIDESHOW
 * Desarrolla la lógica del carrusel de diapositivas del Hero Section en index.html.
 * Incluye transiciones fluidas de desvanecimiento automático e indicadores interactivos.
 */

export function initSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0 || indicators.length === 0) return;

    let currentSlide = 0;
    let slideInterval;
    const intervalTime = 5000; // 5 segundos por diapositiva

    // 1. Mostrar la diapositiva en la posición deseada
    function goToSlide(n) {
        // Remover clase activa de la diapositiva e indicador actual
        slides[currentSlide].classList.remove('active');
        indicators[currentSlide].classList.remove('active');
        
        // Calcular la posición de la nueva diapositiva (circular)
        currentSlide = (n + slides.length) % slides.length;
        
        // Agregar clase activa a la nueva diapositiva e indicador
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }

    // 2. Avanzar a la siguiente diapositiva automáticamente
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    // 3. Iniciar el temporizador de reproducción automática
    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, intervalTime);
    }

    // 4. Detener el temporizador (por interacción manual)
    function stopAutoSlide() {
        clearInterval(slideInterval);
    }

    // 5. Configurar eventos para los indicadores interactivos
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopAutoSlide();
            goToSlide(index);
            startAutoSlide(); // Reiniciar el temporizador tras el clic manual
        });
    });

    // Iniciar el temporizador automático al cargar la página
    startAutoSlide();
}
