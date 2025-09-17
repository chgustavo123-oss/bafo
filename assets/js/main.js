// Lógica para el Toggle de Tema (Requerimiento 9, Componentes Clave)

document.addEventListener('DOMContentLoaded', () => {
    // --- LÓGICA DEL TEMA ---
    const themeToggleButton = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Función para aplicar el tema
    const applyTheme = (theme) => {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    };

    // Función para cambiar el tema
    const toggleTheme = () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    };

    // Añadir evento al botón
    if (themeToggleButton) {
        themeToggleButton.addEventListener('click', toggleTheme);
    }

    // Cargar el tema al iniciar la página
    // 1. Revisa si hay un tema guardado en localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        // 2. Si no, revisa la preferencia del sistema del usuario (prefers-reduced-motion)
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        applyTheme(prefersDark ? 'dark' : 'light');
    }

    // --- LÓGICA DEL MENÚ RESPONSIVE ---
    const menuToggleButton = document.getElementById('menu-toggle');
    const primaryNav = document.getElementById('primary-navigation');
    const navLinks = primaryNav.querySelectorAll('a');

    if (menuToggleButton && primaryNav) {
        menuToggleButton.addEventListener('click', () => {
            const isVisible = primaryNav.getAttribute('data-visible') === 'true';
            
            // Cambiar el estado de visibilidad del menú
            primaryNav.setAttribute('data-visible', !isVisible);
            
            // Actualizar el atributo ARIA para accesibilidad
            menuToggleButton.setAttribute('aria-expanded', !isVisible);

            // Usar una clase en el body es más flexible para bloquear scroll
            // y añadir un futuro overlay.
            document.body.classList.toggle('nav-open', !isVisible);
        });

        // Cierra el menú móvil al hacer clic en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                const isVisible = primaryNav.getAttribute('data-visible') === 'true';
                if (isVisible) {
                    // Simula un clic en el botón para cerrar el menú
                    menuToggleButton.click();
                }
            });
        });
    }

    // --- LÓGICA DEL HEADER DINÁMICO (OCULTAR AL SCROLLEAR) ---
    const siteHeader = document.querySelector('.site-header');
    if (siteHeader) {
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            const headerHeight = siteHeader.offsetHeight;

            // No ocultar el header si el menú móvil está abierto para evitar comportamientos extraños
            if (document.body.classList.contains('nav-open')) {
                return;
            }

            // Mostrar siempre el header si estamos cerca de la parte superior
            if (currentScrollY <= headerHeight) {
                siteHeader.classList.remove('site-header--hidden');
            }
            // Ocultar al hacer scroll hacia abajo
            else if (currentScrollY > lastScrollY) {
                siteHeader.classList.add('site-header--hidden');
            }
            // Mostrar al hacer scroll hacia arriba
            else {
                siteHeader.classList.remove('site-header--hidden');
            }

            // Actualizar la última posición de scroll, evitando valores negativos del "rebote" de iOS
            lastScrollY = currentScrollY <= 0 ? 0 : currentScrollY;
        });
    }

    // --- LÓGICA DE RESPUESTAS RÁPIDAS DEL FORMULARIO ---
    const quickReplyButtons = document.querySelectorAll('.quick-reply-btn');

    quickReplyButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.dataset.target;
            const message = button.dataset.message;
            const subject = button.dataset.subject;
            const textarea = document.getElementById(targetId);
            
            // Busca el formulario más cercano al botón
            const form = button.closest('.contact-form');

            if (textarea && form) {
                // Llena el mensaje
                textarea.value = message;

                // Busca y llena el asunto dentro del mismo formulario
                const subjectInput = form.querySelector('input[name="subject"]');
                if (subjectInput && subject) {
                    subjectInput.value = subject;
                }

                textarea.focus(); // Pone el cursor en el textarea para que el usuario pueda seguir escribiendo.
            }
        });
    });

    // --- LÓGICA PARA PRE-RELLENAR FORMULARIO DESDE URL ---
    const prefillFormFromURL = () => {
        const params = new URLSearchParams(window.location.search);
        const subject = params.get('subject');
        const message = params.get('message');

        // Esto solo se ejecutará si estamos en una página con el formulario de contacto
        const subjectInput = document.querySelector('.contact-form input[name="subject"]');
        const messageTextarea = document.querySelector('.contact-form textarea[name="message"]');

        if (subject && subjectInput) {
            subjectInput.value = subject;
        }

        if (message && messageTextarea) {
            messageTextarea.value = message;
        }
    };
    prefillFormFromURL();

    // --- LÓGICA DE FILTROS DE GALERÍA ---
    const galleryFilters = document.querySelector('.gallery-filters');
    if (galleryFilters) {
        const filterButtons = galleryFilters.querySelectorAll('.filter-btn');
        const galleryAlbums = document.querySelectorAll('.album-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to the clicked button
                button.classList.add('active');

                const filter = button.dataset.filter;

                galleryAlbums.forEach(album => {
                    if (filter === 'all' || album.dataset.album === filter) {
                        album.classList.remove('hide');
                    } else {
                        album.classList.add('hide');
                    }
                });
            });
        });
    }

    // --- LÓGICA PARA ORDENAR Y DESTACAR EVENTOS ---
    const processEvents = () => {
        const grid = document.querySelector('.events-grid-modern');
        if (!grid) return;

        // 1. Obtener todas las tarjetas de eventos futuros y convertirlas en un array
        const cards = Array.from(grid.querySelectorAll('.event-card-modern:not(.past-event)'));
        
        // Función para parsear la fecha de forma segura
        const parseDate = (dateString) => {
            const [year, month, day] = dateString.split('-').map(Number);
            return new Date(year, month - 1, day);
        };

        // 2. Ordenar el array de tarjetas por fecha, de la más cercana a la más lejana
        cards.sort((a, b) => {
            const dateA = parseDate(a.dataset.date);
            const dateB = parseDate(b.dataset.date);
            return dateA - dateB;
        });

        // 3. Re-agregar las tarjetas a la grilla en el nuevo orden.
        // appendChild moverá los elementos existentes, no los duplicará.
        cards.forEach(card => grid.appendChild(card));

        // 4. Destacar el evento más cercano (el primero que sea futuro)
        const now = new Date();
        now.setHours(0, 0, 0, 0); // Normalizamos a la medianoche para comparar solo fechas

        const nearestEventCard = cards.find(card => {
            const eventDate = parseDate(card.dataset.date);
            return eventDate >= now;
        });

        if (nearestEventCard) {
            nearestEventCard.classList.add('event-card-modern--nearest');
        }
    };

    // Ejecutar la lógica solo si estamos en una página con la grilla de eventos
    if (document.querySelector('.events-grid-modern')) {
        processEvents();
    }

    // --- LÓGICA DEL MODAL DE EVENTOS ---
    const eventModal = document.getElementById('event-modal');
    if (eventModal) {
        const modalPoster = document.getElementById('modal-poster');
        const modalIgLink = document.getElementById('modal-ig-link');
        const closeModalButtons = document.querySelectorAll('[data-close-modal]');
        const clickableCards = document.querySelectorAll('.event-card-modern.clickable');

        const openModal = (posterSrc, igLink) => {
            if (!posterSrc) return;

            modalPoster.src = posterSrc;
            modalIgLink.href = igLink;
            
            // Si el link de IG es '#' o está vacío, ocultamos el botón
            if (!igLink || igLink === '#') {
                modalIgLink.style.display = 'none';
            } else {
                modalIgLink.style.display = 'inline-block';
            }

            eventModal.classList.add('is-visible');
            eventModal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('modal-open');
        };

        const closeModal = () => {
            eventModal.classList.remove('is-visible');
            eventModal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');
            // Resetea la imagen para que no se vea la anterior al abrir de nuevo
            modalPoster.src = ''; 
        };

        clickableCards.forEach(card => {
            card.addEventListener('click', () => {
                openModal(card.dataset.posterSrc, card.dataset.igLink);
            });
            // Permitir activación con teclado para accesibilidad
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault(); // Previene scroll con la barra espaciadora
                    openModal(card.dataset.posterSrc, card.dataset.igLink);
                }
            });
        });

        closeModalButtons.forEach(button => button.addEventListener('click', closeModal));

        // Cerrar con la tecla Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && eventModal.classList.contains('is-visible')) {
                closeModal();
            }
        });
    }

    // --- LÓGICA DEL LIGHTBOX DE LA GALERÍA ---
    const lightbox = document.getElementById('gallery-lightbox');
    if (lightbox) {
        const albumCards = document.querySelectorAll('.album-card');
        const lightboxImage = document.getElementById('lightbox-image');
        const closeButton = lightbox.querySelector('.lightbox-close');
        const prevButton = lightbox.querySelector('.lightbox-prev');
        const nextButton = lightbox.querySelector('.lightbox-next');

        // Esto contendrá las imágenes del álbum actualmente activo en el lightbox
        let currentAlbumImages = [];
        let currentIndex = 0;

        const showImage = (index) => {
            if (index < 0 || index >= currentAlbumImages.length) {
                console.error("Índice de imagen fuera de rango.");
                return;
            }
            currentIndex = index;
            lightboxImage.src = currentAlbumImages[currentIndex];
            lightbox.classList.add('is-visible');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.classList.add('modal-open');
        };

        const closeLightbox = () => {
            lightbox.classList.remove('is-visible');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');
        };

        const showNextImage = () => {
            const nextIndex = (currentIndex + 1) % currentAlbumImages.length;
            showImage(nextIndex);
        };

        const showPrevImage = () => {
            const prevIndex = (currentIndex - 1 + currentAlbumImages.length) % currentAlbumImages.length;
            showImage(prevIndex);
        };

        albumCards.forEach((card) => {
            const openAlbum = () => {
                const albumItems = card.querySelectorAll('.album-card__image-links a');
                currentAlbumImages = Array.from(albumItems).map(el => el.href);

                if (currentAlbumImages.length > 0) {
                    showImage(0); // Muestra la primera imagen del álbum
                }
            };

            card.addEventListener('click', openAlbum);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openAlbum();
                }
            });
        });

        closeButton.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
        nextButton.addEventListener('click', showNextImage);
        prevButton.addEventListener('click', showPrevImage);

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('is-visible')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNextImage();
            if (e.key === 'ArrowLeft') showPrevImage();
        });
    }
});