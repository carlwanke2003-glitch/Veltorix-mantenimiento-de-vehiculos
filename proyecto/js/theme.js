/**
 * Veltorix - MÓDULO DE TEMA (CLARO / OSCURO)
 * Este módulo gestiona el cambio de temas (claro/oscuro) de la aplicación,
 * persistiendo la preferencia del usuario en el LocalStorage del navegador.
 */

export function initTheme() {
    const themeBtn = document.querySelector('.theme-toggle-btn');
    if (!themeBtn) return;

    // 1. Obtener la preferencia guardada en LocalStorage o del esquema del sistema operativo
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // El tema por defecto es "dark" (diseño tecnológico premium), pero respetamos la guardada
    let currentTheme = savedTheme ? savedTheme : (systemPrefersDark ? 'dark' : 'dark');

    // 2. Aplicar el tema inicial
    applyTheme(currentTheme);

    // 3. Registrar el evento click en el botón del Switcher de tema
    themeBtn.addEventListener('click', () => {
        const activeTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = activeTheme === 'light' ? 'dark' : 'light';
        
        applyTheme(newTheme);
    });
}

/**
 * Aplica el tema seleccionado al elemento HTML raíz y lo guarda en LocalStorage.
 * @param {string} theme - El tema a aplicar ('light' o 'dark')
 */
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    // Actualizar accesibilidad (aria-label) para el botón del lector de pantalla
    const themeBtn = document.querySelector('.theme-toggle-btn');
    if (themeBtn) {
        themeBtn.setAttribute('aria-label', `Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}`);
    }
}
