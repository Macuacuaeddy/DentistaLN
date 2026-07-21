document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header Backdrop Transition
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.position = 'fixed';
                header.style.backgroundColor = 'rgba(0, 75, 73, 0.96)';
                header.style.backdropFilter = 'blur(10px)';
                header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            } else {
                header.style.position = 'absolute';
                header.style.backgroundColor = 'transparent';
                header.style.backdropFilter = 'none';
                header.style.boxShadow = 'none';
            }
        });
    }

    // 2. Mobile Hamburger Navigation Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close mobile menu when a nav link is clicked
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // 3. Smooth Anchor Link Scrolling
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    scrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                const headerHeight = header ? header.offsetHeight : 90;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. ScrollSpy: Highlight active navigation link on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinksList = document.querySelectorAll('.nav-links a[href^="#"]');

    if (sections.length > 0 && navLinksList.length > 0) {
        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPos = window.scrollY + (header ? header.offsetHeight : 90) + 120;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinksList.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }

    // 5. FAQ Accordion Interaction
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');

            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(faqItem => {
                faqItem.classList.remove('active');
                faqItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Toggle selected FAQ item
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // 6. Testimonials Slider Carousel
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    const track = document.querySelector('.testimonials-track');
    const slides = document.querySelectorAll('.testimonial-slide');

    if (track && slides.length > 0) {
        let currentIndex = 0;

        const updateSlider = () => {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        };

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % slides.length;
                updateSlider();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + slides.length) % slides.length;
                updateSlider();
            });
        }

        // Auto-play slides every 7 seconds
        let autoSlide = setInterval(() => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateSlider();
        }, 7000);

        // Pause auto-play when user clicks controls
        const pauseAuto = () => {
            clearInterval(autoSlide);
        };

        if (prevBtn) prevBtn.addEventListener('click', pauseAuto);
        if (nextBtn) nextBtn.addEventListener('click', pauseAuto);
    }

    // 7. Booking Form Submission Interceptor (Demo Alert)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values for visual display
            const name = contactForm.querySelector('#name')?.value || 'Visitante';
            const phone = contactForm.querySelector('#phone')?.value || '';
            const service = contactForm.querySelector('#service')?.value || 'Consulta Geral';
            
            // Create a clean Portuguese slide-in popup alert
            const feedbackPopup = document.createElement('div');
            feedbackPopup.style.position = 'fixed';
            feedbackPopup.style.bottom = '30px';
            feedbackPopup.style.right = '30px';
            feedbackPopup.style.backgroundColor = '#004b49';
            feedbackPopup.style.color = '#ffffff';
            feedbackPopup.style.padding = '24px';
            feedbackPopup.style.borderRadius = '12px';
            feedbackPopup.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
            feedbackPopup.style.border = '1px solid #c5a368';
            feedbackPopup.style.zIndex = '1000';
            feedbackPopup.style.maxWidth = '380px';
            feedbackPopup.style.opacity = '0';
            feedbackPopup.style.transform = 'translateY(20px)';
            feedbackPopup.style.transition = 'all 0.4s ease';

            feedbackPopup.innerHTML = `
                <h4 style="color: #c5a368; margin-bottom: 8px; font-size: 1.1rem; display: flex; align-items: center; gap: 8px;">
                    <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    Pedido de Consulta Recebido!
                </h4>
                <p style="font-size: 0.9rem; opacity: 0.9; margin-bottom: 12px;">Muito obrigado <strong>${name}</strong>. O seu pedido de marcação para <strong>${service}</strong> foi registado nesta demonstração.</p>
                <div style="font-size: 0.8rem; opacity: 0.6; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 8px;">
                    Contacto do paciente: ${phone || 'Apenas demonstração'}
                </div>
            `;
            
            document.body.appendChild(feedbackPopup);
            
            // Fade in popup
            setTimeout(() => {
                feedbackPopup.style.opacity = '1';
                feedbackPopup.style.transform = 'translateY(0)';
            }, 50);

            // Clear form
            contactForm.reset();

            // Fade out and remove popup after 6 seconds
            setTimeout(() => {
                feedbackPopup.style.opacity = '0';
                feedbackPopup.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    feedbackPopup.remove();
                }, 400);
            }, 6000);
        });
    }
});
