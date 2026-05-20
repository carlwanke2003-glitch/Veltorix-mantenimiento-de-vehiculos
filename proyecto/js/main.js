/**
 * Veltorix - ORQUESTRADOR CENTRAL (MAIN JS ENTRYPOINT)
 * Este es el archivo de entrada principal para JavaScript. Carga todos los módulos
 * funcionales utilizando importaciones de ES6 (ES Modules) e inicializa la lógica de
 * interacción una vez que el DOM está completamente estructurado y listo.
 */

// IMPORTACIÓN DE MÓDULOS DEL PROYECTO
import { initTheme } from './theme.js';
import { initMenu } from './menu.js';
import { initSlider } from './slider.js';
import { initStats } from './stats.js';
import { initAccordion } from './accordion.js';
import { initValidation } from './validation.js';
import { initGallery } from './gallery.js';
import { initScroll } from './scroll.js';

// ESCUCHADOR DE CARGA COMPLETA DEL DOM
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🔧 AutoFix Pro - Sistema de Cliente Inicializado', 'color: #ff2a44; font-size: 14px; font-weight: bold;');
    console.log('%cProyecto DAW - 6to Semestre Académico', 'color: #00e5ff; font-weight: 500;');

    // 1. Inicializar Tema Claro / Oscuro (Presente en todas las páginas)
    initTheme();

    // 2. Inicializar Menú Hamburguesa Móvil (Presente en todas las páginas)
    initMenu();

    // 3. Inicializar Lógica del Hero Slider (Página principal: index.html)
    initSlider();

    // 4. Inicializar Contador de Estadísticas (Página principal: index.html)
    initStats();

    // 5. Inicializar Acordeón FAQ (Página de servicios: servicios.html)
    initAccordion();

    // 6. Inicializar Validación de Formulario (Página de contacto: contacto.html)
    initValidation();

    // 7. Inicializar Filtros de Galería, Carrusel y Lightbox (Página de galería: galeria.html)
    initGallery();

    // 8. Inicializar Animaciones de Scroll y Botón Superior (Todas las páginas)
    initScroll();
});
