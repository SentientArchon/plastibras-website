/* ============================================
   PLASTIBRAS - Website Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Preloader ----
    window.addEventListener('load', () => {
        setTimeout(() => {
            document.getElementById('preloader').classList.add('hidden');
        }, 800);
    });

    // Fallback: hide preloader after 3s regardless
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
    }, 3000);

    // ---- Custom Cursor ----
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let ringX = 0, ringY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });

        function animateRing() {
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;
            cursorRing.style.left = ringX + 'px';
            cursorRing.style.top = ringY + 'px';
            requestAnimationFrame(animateRing);
        }
        animateRing();

        // Hover effect on interactive elements
        document.querySelectorAll('a, button, .service-card, .diff-card, .value-item').forEach(el => {
            el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
        });
    }

    // ---- Navbar ----
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                link.classList.toggle('active', scrollY >= top && scrollY < top + height);
            }
        });
    });

    // ---- Typing Effect ----
    const words = ['injeção de plásticos', 'vacuum forming', 'ferramentaria', 'impressão 3D'];
    const typingEl = document.getElementById('typingText');
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typingEl.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingEl.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === currentWord.length) {
            speed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();

    // ---- Counter Animation ----
    const counters = document.querySelectorAll('.stat-number[data-count]');
    let countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;

        counters.forEach(counter => {
            const target = parseInt(counter.dataset.count);
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            function updateCounter() {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }
            updateCounter();
        });
    }

    // ---- Scroll Animations (Intersection Observer) ----
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

    // Counter observer
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        const counterObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateCounters();
                counterObserver.unobserve(entries[0].target);
            }
        }, { threshold: 0.5 });
        counterObserver.observe(statsSection);
    }

    // ---- Hero Particles ----
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.width = (Math.random() * 3 + 1) + 'px';
            particle.style.height = particle.style.width;
            particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
            particle.style.animationDelay = (Math.random() * 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    // ---- Back to Top ----
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 500);
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ---- Contact Form ----
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const company = document.getElementById('company').value;
        const city = document.getElementById('city').value;
        const interest = document.getElementById('interest').value;
        const message = document.getElementById('message').value;

        // Build WhatsApp message
        let waMessage = `Olá! Gostaria de solicitar uma cotação.\n\n`;
        waMessage += `*Nome:* ${name}\n`;
        waMessage += `*Telefone:* ${phone}\n`;
        waMessage += `*E-mail:* ${email}\n`;
        if (company) waMessage += `*Empresa:* ${company}\n`;
        if (city) waMessage += `*Cidade:* ${city}\n`;
        if (interest) waMessage += `*Interesse:* ${interest}\n`;
        if (message) waMessage += `*Mensagem:* ${message}\n`;

        const waUrl = `https://wa.me/5547997690917?text=${encodeURIComponent(waMessage)}`;
        window.open(waUrl, '_blank');

        // Show success feedback
        const btn = contactForm.querySelector('.btn-primary');
        const originalText = btn.innerHTML;
        btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg> Enviado!`;
        btn.style.background = '#089e5f';

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            contactForm.reset();
        }, 3000);
    });

    // ---- Container Scroll Animation (3D card) ----
    const scrollContainer = document.getElementById('scrollContainer');
    const scrollCard = document.getElementById('scrollCard');
    const scrollHeader = document.getElementById('scrollHeader');

    if (scrollContainer && scrollCard && scrollHeader) {
        const isMobileDevice = () => window.innerWidth <= 768;

        function updateScrollCard() {
            const rect = scrollContainer.getBoundingClientRect();
            const containerHeight = rect.height;
            const viewportHeight = window.innerHeight;

            // Calculate progress: 0 when top of container hits top of viewport, 1 when bottom does
            const totalScrollable = containerHeight - viewportHeight;
            const scrolled = -rect.top;
            const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));

            // Interpolate values like framer-motion useTransform
            const startRotate = 20, endRotate = 0;
            const rotate = startRotate + (endRotate - startRotate) * progress;

            const scaleRange = isMobileDevice() ? [0.7, 0.9] : [1.05, 1];
            const scale = scaleRange[0] + (scaleRange[1] - scaleRange[0]) * progress;

            const translateY = 0 + (-100 - 0) * progress;

            scrollCard.style.transform = `rotateX(${rotate}deg) scale(${scale})`;
            scrollHeader.style.transform = `translateY(${translateY}px)`;
            scrollHeader.style.opacity = 1 - progress * 0.3;
        }

        // Run on scroll using rAF for performance
        let scrollCardTicking = false;
        window.addEventListener('scroll', () => {
            if (!scrollCardTicking) {
                requestAnimationFrame(() => {
                    updateScrollCard();
                    scrollCardTicking = false;
                });
                scrollCardTicking = true;
            }
        }, { passive: true });

        // Initial call
        updateScrollCard();
    }

    // ---- Smooth reveal on scroll for parallax-like effect ----
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                // Parallax on hero gradient
                const hero = document.querySelector('.hero-gradient');
                if (hero) {
                    const scrolled = window.scrollY;
                    hero.style.transform = `translateY(${scrolled * 0.3}px)`;
                }
                ticking = false;
            });
            ticking = true;
        }
    });

    // ---- Tilt effect on service cards ----
    if (window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.service-card, .diff-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // ---- Magnetic effect on buttons ----
    if (window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.btn, .play-btn, .nav-cta').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

});
