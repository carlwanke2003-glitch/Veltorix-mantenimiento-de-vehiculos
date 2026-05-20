/**
 * Veltorix - MÓDULO DE ESTADÍSTICAS ANIMADAS
 * Lógica que anima el aumento numérico progresivo de las estadísticas
 * cuando el usuario hace scroll y la sección se hace visible en pantalla (IntersectionObserver).
 */

export function initStats() {
    const statsSection = document.querySelector('.stats-section');
    const statNumbers = document.querySelectorAll('.stat-number');

    if (!statsSection || statNumbers.length === 0) return;

    // Bandera para evitar que la animación se repita varias veces
    let animated = false;

    // Configuración del IntersectionObserver
    const observerOptions = {
        root: null, // viewport
        threshold: 0.2 // Se dispara al ver el 20% de la sección
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animateCounters();
                animated = true;
                observer.unobserve(entry.target); // Detener el observador
            }
        });
    }, observerOptions);

    observer.observe(statsSection);

    /**
     * Anima todos los números de las tarjetas de estadísticas.
     */
    function animateCounters() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000; // Duración de la animación en milisegundos (2s)
            const countSpeed = 20; // Intervalo de actualización en milisegundos
            const totalSteps = duration / countSpeed;
            const increment = target / totalSteps;
            
            let currentCount = 0;
            let step = 0;

            const updateCount = setInterval(() => {
                currentCount += increment;
                step++;
                
                // Formatear la visualización del valor (entero)
                const isPercentage = stat.getAttribute('id') === 'stat-satisfaction';
                const isVehicles = stat.getAttribute('id') === 'stat-repairs';
                
                if (step >= totalSteps) {
                    clearInterval(updateCount);
                    stat.textContent = target + (isPercentage ? '%' : (isVehicles ? '+' : ''));
                } else {
                    stat.textContent = Math.floor(currentCount) + (isPercentage ? '%' : (isVehicles ? '+' : ''));
                }
            }, countSpeed);
        });
    }
}
