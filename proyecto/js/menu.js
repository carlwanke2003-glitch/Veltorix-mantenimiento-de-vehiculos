/**
 * Veltorix - MÓDULO DE MENÚ RESPONSIVE
 * Gestiona el comportamiento del menú hamburguesa en dispositivos móviles y tabletas,
 * aplicando animaciones y cerrándolo cuando se selecciona un enlace de sección.
 */

export function initMenu() {
    const burgerMenu = document.querySelector('.burger-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!burgerMenu || !navMenu) return;

    // 1. Alternar clases activas al presionar el menú hamburguesa
    burgerMenu.addEventListener('click', () => {
        burgerMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Bloquear/desbloquear scroll del body al tener el menú abierto
        const isMenuOpen = navMenu.classList.contains('active');
        document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    });

    // 2. Cerrar el menú automáticamente al hacer clic en cualquier enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                burgerMenu.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // 3. Cerrar el menú si la ventana se redimensiona a más de 768px
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
            burgerMenu.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}
