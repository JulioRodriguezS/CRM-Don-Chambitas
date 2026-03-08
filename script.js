/* =====================================================
   SEÑOR CHAMBITAS — script.js
   Animaciones, interacciones y lógica de UI
   ===================================================== */

'use strict';

// ---- Helpers ----
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function debounce(fn, ms = 100) {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

// =============================================
// 1. PARTICLE SYSTEM
// =============================================
function initParticles() {
    const container = $('#particles-container');
    if (!container) return;

    const count = window.innerWidth > 768 ? 50 : 20;

    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.cssText = `
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 20}s;
            animation-duration: ${15 + Math.random() * 12}s;
            width: ${1 + Math.random() * 2.5}px;
            height: ${1 + Math.random() * 2.5}px;
            opacity: ${0.2 + Math.random() * 0.5};
        `;
        container.appendChild(p);
    }
}

// =============================================
// 2. NAVBAR — sticky + mobile menu
// =============================================
function initNavbar() {
    const navbar = $('#navbar');
    const toggle = $('#mobile-menu-toggle');
    const menu = $('#mobile-menu');
    const mLinks = $$('.mobile-nav-link');

    if (!navbar) return;

    // Sticky scroll
    const onScroll = debounce(() => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Mobile toggle
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            const open = toggle.classList.toggle('open');
            menu.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', open);
            menu.setAttribute('aria-hidden', !open);
            document.body.style.overflow = open ? 'hidden' : '';
        });

        // Close on link click
        mLinks.forEach(link => {
            link.addEventListener('click', () => {
                toggle.classList.remove('open');
                menu.classList.remove('open');
                toggle.setAttribute('aria-expanded', false);
                menu.setAttribute('aria-hidden', true);
                document.body.style.overflow = '';
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (menu.classList.contains('open') &&
                !menu.contains(e.target) &&
                !toggle.contains(e.target)) {
                toggle.classList.remove('open');
                menu.classList.remove('open');
                toggle.setAttribute('aria-expanded', false);
                menu.setAttribute('aria-hidden', true);
                document.body.style.overflow = '';
            }
        });
    }
}

// =============================================
// 3. SCROLL REVEAL (Intersection Observer)
// =============================================
function initScrollReveal() {
    const items = $$('.reveal-item');
    if (!items.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '200px 0px 200px 0px'
    });

    // Stagger children within grids
    const grids = $$('.steps-grid, .testimonials-grid');
    grids.forEach(grid => {
        $$('.reveal-item', grid).forEach((item, i) => {
            item.style.transitionDelay = `${i * 0.12}s`;
        });
    });

    items.forEach(item => observer.observe(item));
}

// =============================================
// 4. ANIMATED COUNTERS
// =============================================
function animateCounter(el, target, duration = 2000) {
    const start = performance.now();
    const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out quart
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
}

function initCounters() {
    const counters = $$('.stat-number[data-target]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                animateCounter(el, target, 1800);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

// =============================================
// 5. FLIP CARDS (mobile tap toggle)
// =============================================
function initFlipCards() {
    const cards = $$('.service-card-flip');
    if (!cards.length) return;

    cards.forEach(card => {
        // Mobile: toggle flip on tap
        card.addEventListener('click', () => {
            if (window.innerWidth <= 1024) {
                card.classList.toggle('flipped');
            }
        });

        // Keyboard accessibility
        card.setAttribute('tabindex', '0');
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.classList.toggle('flipped');
            }
        });
    });
}

// =============================================
// 6. SMOOTH SCROLL para links internos
// =============================================
function initSmoothScroll() {
    $$('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// =============================================
// 7. HERO PARALLAX (sutil)
// =============================================
function initParallax() {
    const heroBg = $('.hero-bg-glow');
    if (!heroBg) return;

    const onScroll = () => {
        const scrolled = window.scrollY;
        heroBg.style.transform = `translateX(-50%) translateY(${scrolled * 0.2}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
}

// =============================================
// 8. CONTACT FORM
// =============================================
function initContactForm() {
    const form = $('#contact-form');
    const msgEl = $('#form-message');
    const submitBtn = $('#contact-submit-btn');
    if (!form || !msgEl) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        msgEl.className = 'form-message';
        msgEl.style.display = 'none';

        // Basic validation
        const name = $('#contact-name', form).value.trim();
        const phone = $('#contact-phone', form).value.trim();
        const type = $('#contact-type', form).value;
        const service = $('#contact-service', form).value;
        const message = $('#contact-message', form).value.trim();

        if (!name || !phone || !type) {
            msgEl.textContent = '⚠️ Por favor completa tu nombre, teléfono y selecciona si eres cliente o maestro.';
            msgEl.className = 'form-message error';
            msgEl.style.display = 'block';
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando…';

        const payload = {
            name,
            phone,
            type,
            service,
            message
        };

        try {
            const response = await fetch('https://mrmelki.app.n8n.cloud/webhook-test/ed93c0e7-d133-4ab1-871f-b90aa15a9284', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error('Error en la respuesta de red');
            }

            submitBtn.disabled = false;
            submitBtn.innerHTML = `Enviar y buscar maestro
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
            </svg>`;
            form.reset();
            msgEl.textContent = '✅ ¡Mensaje recibido! Te contactamos en menos de 2 horas. Revisa tu WhatsApp.';
            msgEl.className = 'form-message success';
            msgEl.style.display = 'block';
            msgEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } catch (error) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `Enviar y buscar maestro
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
            </svg>`;
            msgEl.textContent = '❌ Hubo un error al enviar tu información. Por favor, intenta de nuevo.';
            msgEl.className = 'form-message error';
            msgEl.style.display = 'block';
        }
    });
}

// =============================================
// 9. ACTIVE NAV LINK (highlight on scroll)
// =============================================
function initActiveNav() {
    const sections = $$('section[id]');
    const navLinks = $$('.nav-link');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.toggle(
                        'nav-link--active',
                        link.getAttribute('href') === `#${id}`
                    );
                });
            }
        });
    }, { threshold: 0.4, rootMargin: '-80px 0px 0px 0px' });

    sections.forEach(s => observer.observe(s));
}

// =============================================
// 10. STAGGER REVEAL FOR SERVICE CARDS
// =============================================
function initServiceCardReveal() {
    const cards = $$('.service-card-flip');
    if (!cards.length) return;

    const observer = new IntersectionObserver((entries) => {
        let delay = 0;
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, delay);
                delay += 80;
                observer.unobserve(card);
            }
        });
    }, { threshold: 0.01, rootMargin: '200px 0px 200px 0px' });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(32px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// =============================================
// 11. OFICIO BADGES HOVER TOOLTIP (subtle)
// =============================================
function initOficioBadges() {
    const badges = $$('.oficio-badge');
    badges.forEach((b, i) => {
        b.style.transitionDelay = `${i * 0.04}s`;
    });
}

// =============================================
// INIT ALL
// =============================================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavbar();
    initScrollReveal();
    initCounters();
    initFlipCards();
    initSmoothScroll();
    initParallax();
    initContactForm();
    initActiveNav();
    initServiceCardReveal();
    initOficioBadges();

    // Trigger hero reveal items immediately (they're in viewport already)
    setTimeout(() => {
        $$('.hero .reveal-item').forEach((el, i) => {
            setTimeout(() => el.classList.add('visible'), i * 150);
        });
    }, 100);
});
