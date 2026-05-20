/**
 * Veltorix - MÓDULO DE ACORDEÓN DE PREGUNTAS FRECUENTES (FAQ)
 * Gestiona la apertura y cierre del acordeón interactivo en la sección de FAQ (servicios.html).
 * Incluye transiciones suaves y cierra automáticamente los demás paneles al abrir uno.
 */

export function initAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    if (faqItems.length === 0) return;

    faqItems.forEach(item => {
        const questionBox = item.querySelector('.faq-question-box');
        
        questionBox.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // 1. Cerrar todos los acordeones abiertos (Comportamiento Premium y ordenado)
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                
                // Restablecer la altura máxima del contenedor respuesta
                const answerBox = otherItem.querySelector('.faq-answer-box');
                if (answerBox) {
                    answerBox.style.maxHeight = null;
                }
            });

            // 2. Si el acordeón sobre el que se hizo clic NO estaba activo, abrirlo
            if (!isActive) {
                item.classList.add('active');
                
                // Calcular y asignar la altura del contenido de forma dinámica para una transición fluida en CSS
                const answerBox = item.querySelector('.faq-answer-box');
                if (answerBox) {
                    answerBox.style.maxHeight = answerBox.scrollHeight + 'px';
                }
            }
        });
    });
}
