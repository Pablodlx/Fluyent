document.addEventListener('DOMContentLoaded', function() {
    const isMobile = window.innerWidth <= 768;
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const mainNav = document.querySelector('.main-nav');
    const body = document.querySelector('body');
    const menuLinks = document.querySelectorAll('#menu a');



    if (isMobile) {
        // Since autoScrolling is on, we don't need to prevent default or scroll manually.
        // fullPage.js handles it. We just need to close the nav.
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                hamburgerMenu.classList.remove('active');
                body.classList.remove('nav-active');
            });
        });
    }

    // Hamburger menu toggle
    hamburgerMenu.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        hamburgerMenu.classList.toggle('active');
        body.classList.toggle('nav-active');
    });

    // --- MODAL LOGIC (works on both mobile and desktop) ---

    // Service Modal logic
    const serviceModal = document.getElementById('service-modal');
    const serviceCards = document.querySelectorAll('.card');
    if (serviceModal) {
        const serviceModalCloseButton = serviceModal.querySelector('.close-button');

        const serviceData = {
            'whatsapp': {
                title: 'Bots de WhatsApp',
                description: 'Nuestros bots de WhatsApp están diseñados para ser la primera línea de defensa de tu negocio, capaces de calificar leads, agendar citas y responder preguntas frecuentes 24/7, todo directamente en la plataforma de mensajería más popular.',
                dataTitle: 'Impacto en tu Negocio',
                data: 'Aumento promedio del 40% en la tasa de respuesta a leads y mejora de la satisfacción del cliente al ofrecer un canal de comunicación siempre activo.'
            },
            'voice': {
                title: 'Agentes de Voz IA',
                description: 'Los agentes de voz con inteligencia artificial son la solución perfecta para no volver a perder una llamada importante. Con voz natural y capacidad para gestionar citas, tomar pedidos y resolver dudas, tu empresa siempre estará disponible.',
                dataTitle: 'Impacto en tu Negocio',
                data: 'Reducción de los costes operativos de atención al cliente hasta en un 30% y eliminación de las llamadas perdidas, asegurando que cada oportunidad de negocio sea atendida.'
            },
            'process': {
                title: 'Automatización de Procesos',
                description: 'La automatización de procesos (RPA) es el motor que impulsa la eficiencia en tu negocio. Conectamos tus herramientas (CRM, ERP, correo) para crear flujos de trabajo automáticos que eliminan tareas repetitivas y reducen errores humanos.',
                dataTitle: 'Impacto en tu Negocio',
                data: 'Reducción del tiempo dedicado a tareas manuales en un 70%, permitiendo que tu equipo se enfoque en actividades de mayor valor estratégico.'
            }
        };

        serviceCards.forEach(card => {
            const service = card.getAttribute('data-service');
            if (service) {
                card.addEventListener('click', () => {
                    const data = serviceData[service];
                    serviceModal.querySelector('#modal-title').innerText = data.title;
                    serviceModal.querySelector('#modal-description').innerText = data.description;
                    serviceModal.querySelector('#modal-data-title').innerText = data.dataTitle;
                    serviceModal.querySelector('#modal-data').innerText = data.data;
                    serviceModal.style.display = 'block';


                });
            }
        });

        if(serviceModalCloseButton) {
            serviceModalCloseButton.addEventListener('click', () => {
                serviceModal.style.display = 'none';
            });
        }
    }


    // Contact Modal logic
    const contactModal = document.getElementById('contact-modal');
    if (contactModal) {
        const openContactModalButtons = document.querySelectorAll('.open-contact-modal');
        const contactModalCloseButton = contactModal.querySelector('.close-button');
        const contactModalForm = document.getElementById('contact-modal-form');

        openContactModalButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                contactModal.style.display = 'block';

            });
        });



        if(contactModalForm) {
            contactModalForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('¡Gracias por tu interés! Nos pondremos en contacto contigo a la brevedad.');
                contactModal.style.display = 'none';


                contactModalForm.reset();
            });
        }
    }

    // Main Contact Form logic
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('¡Gracias por tu interés! Nos pondremos en contacto contigo a la brevedad.');
            contactForm.reset();
        });
    }

    // Close modals by clicking outside
    window.addEventListener('click', (event) => {
        if (event.target == serviceModal) {
            serviceModal.style.display = 'none';

        }
        if (event.target == contactModal) {
            contactModal.style.display = 'none';

        }
    });

    // Custom Navigation Dots Logic
    const sections = document.querySelectorAll('.section');
    const customNavDotsContainer = document.getElementById('custom-nav-dots');
    const dotElements = []; // Store dot elements for easy access

    if (customNavDotsContainer && sections.length > 0) {
        // Create a ul element for the dots
        const dotList = document.createElement('ul');
        customNavDotsContainer.appendChild(dotList);

        sections.forEach((section, index) => {
            const dot = document.createElement('li');
            const dotLink = document.createElement('a');
            const anchor = section.id || section.dataset.anchor; // Use id or data-anchor for navigation

            if (anchor) {
                dotLink.href = `#${anchor}`;
                dot.appendChild(dotLink);
                dotList.appendChild(dot);
                dotElements.push(dot); // Store the dot element

                dot.addEventListener('click', (e) => {
                    e.preventDefault();
                    document.querySelector(`#${anchor}`).scrollIntoView({ behavior: 'smooth' });
                    // Close mobile nav if open
                    if (mainNav.classList.contains('active')) {
                        mainNav.classList.remove('active');
                        hamburgerMenu.classList.remove('active');
                        body.classList.remove('nav-active');
                    }
                });
            }
        });

        // Intersection Observer to highlight active dot
        const observerOptions = {
            root: null, // viewport
            rootMargin: '0px',
            threshold: 0.7 // A section is active when 70% of it is visible
        };

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const targetId = entry.target.id || entry.target.dataset.anchor;
                const correspondingDot = dotList.querySelector(`a[href="#${targetId}"]`).parentNode;

                if (entry.isIntersecting) {
                    dotElements.forEach(dot => dot.classList.remove('active'));
                    correspondingDot.classList.add('active');
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

        // Set initial active dot on page load
        // Find the first section that is mostly visible on load and mark its dot active
        let initialActiveDotFound = false;
        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.3 && rect.bottom >= window.innerHeight * 0.7 && !initialActiveDotFound) {
                dotElements.forEach(dot => dot.classList.remove('active'));
                dotElements[index].classList.add('active');
                initialActiveDotFound = true;
            }
        });
        if (!initialActiveDotFound && dotElements.length > 0) {
            dotElements[0].classList.add('active'); // Default to first dot if no other is found
        }
    }
});
