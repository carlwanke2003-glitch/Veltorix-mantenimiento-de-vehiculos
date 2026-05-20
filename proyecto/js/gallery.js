/**
 * Veltorix - MÓDULO DE GALERÍA MULTIMEDIA
 * Este módulo controla:
 * 1. Filtrado dinámico de ítems de la galería (Autos, Motos, Mantenimiento).
 * 2. Un Carrusel Interactivo de diapositivas con botones previo/siguiente.
 * 3. Un visualizador de imágenes en pantalla completa tipo Lightbox (Modal).
 */

export function initGallery() {
    // Inicializar sub-módulos
    initFilters();
    initCarousel();
    initLightbox();
}

/**
 * 1. FILTRADO DINÁMICO DE LA GALERÍA
 */
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterButtons.length === 0 || galleryItems.length === 0) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover estado activo de los demás botones y asignarlo a este
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const categoryFilter = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (categoryFilter === 'all' || itemCategory === categoryFilter) {
                    // Animación suave de aparición al mostrar
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    // Ocultar suavemente
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300); // Coincide con la duración de la transición
                }
            });
        });
    });
}

/**
 * 2. CARRUSEL INTERACTIVO DE FOTOS PREMIUM
 */
function initCarousel() {
    const slidesWrapper = document.querySelector('.carousel-slides-wrapper');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.carousel-btn-prev');
    const nextBtn = document.querySelector('.carousel-btn-next');

    if (!slidesWrapper || slides.length === 0 || !prevBtn || !nextBtn) return;

    let currentIndex = 0;
    const totalSlides = slides.length;

    function updateCarousel() {
        // Desplazar el contenedor wrapper horizontalmente
        slidesWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    });

    // Reproducción automática suave cada 6 segundos en el carrusel
    let autoPlayInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateCarousel();
    }, 6000);

    // Pausar reproducción automática si el usuario interactúa
    const stopInterval = () => {
        clearInterval(autoPlayInterval);
    };

    prevBtn.addEventListener('click', stopInterval);
    nextBtn.addEventListener('click', stopInterval);
}

/**
 * 3. VISUALIZADOR LIGHTBOX (MODAL)
 */
function initLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox-modal');
    
    if (galleryItems.length === 0 || !lightbox) return;

    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption-text');
    const closeBtn = lightbox.querySelector('.lightbox-close-btn');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('.gallery-item-title');
            
            if (img && lightboxImg) {
                // Copiar la ruta de la imagen e información
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                
                if (title && lightboxCaption) {
                    lightboxCaption.textContent = title.textContent;
                }

                // Abrir modal
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Detener scroll
            }
        });
    });

    // Cerrar modal al hacer clic en el botón de cerrar
    closeBtn.addEventListener('click', closeLightbox);

    // Cerrar modal al hacer clic fuera de la imagen (en el fondo oscuro)
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Cerrar modal con la tecla escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Restaurar scroll
    }
}
