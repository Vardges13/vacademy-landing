/* ========================================
   VAcademy Landing — GSAP Animations
   ======================================== */

gsap.registerPlugin(ScrollTrigger);

// Wait for DOM
document.addEventListener('DOMContentLoaded', () => {

    // ─── Preloader ───
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hide');
            setTimeout(() => {
                preloader.style.display = 'none';
                animateHero();
            }, 800);
        }, 1500);
    });

    // ─── Custom Cursor ───
    const cursorFollower = document.getElementById('cursorFollower');
    const cursorDot = document.getElementById('cursorDot');
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        gsap.to(cursorDot, { x: mouseX, y: mouseY, duration: 0.1 });
    });

    // Smooth follower
    function updateCursor() {
        followerX += (mouseX - followerX) * 0.08;
        followerY += (mouseY - followerY) * 0.08;
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
        requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // Cursor hover effects
    document.querySelectorAll('a, button, .magnetic').forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursorFollower, { width: 60, height: 60, borderColor: 'rgba(108, 92, 231, 0.8)', duration: 0.3 });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(cursorFollower, { width: 40, height: 40, borderColor: 'rgba(108, 92, 231, 0.5)', duration: 0.3 });
        });
    });

    // ─── Magnetic Buttons ───
    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
        });
    });

    // ─── Hero Animation ───
    function animateHero() {
        const tl = gsap.timeline();

        // Background text
        tl.from('.bg-text-line', {
            opacity: 0,
            scale: 0.8,
            duration: 1.2,
            ease: 'power3.out'
        })
        .from('.hero-tag', {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: 'power2.out'
        }, '-=0.4')
        .from('.title-line span', {
            yPercent: 100,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
        }, '-=0.3')
        .from('.hero-desc', {
            opacity: 0,
            y: 30,
            duration: 0.6,
            ease: 'power2.out'
        }, '-=0.3')
        .from('.hero-cta', {
            opacity: 0,
            y: 30,
            duration: 0.6,
            ease: 'power2.out'
        }, '-=0.2')
        .from('.hero-stats .stat', {
            opacity: 0,
            y: 20,
            stagger: 0.1,
            duration: 0.5,
            ease: 'power2.out'
        }, '-=0.2')
        .from('.scroll-indicator', {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out'
        }, '-=0.1');

        // Parallax on bg text
        gsap.to('.bg-text-line', {
            xPercent: -15,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });
    }

    // ─── Number Counter ───
    document.querySelectorAll('.stat-number').forEach(el => {
        const target = parseInt(el.dataset.target);
        gsap.to(el, {
            innerText: target,
            duration: 2,
            delay: 2,
            snap: { innerText: 1 },
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 80%'
            }
        });
    });

    // ─── Scroll Reveal Animations ───
    // Reveal elements
    gsap.utils.toArray('.reveal').forEach(el => {
        gsap.fromTo(el, 
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: parseFloat(getComputedStyle(el).getPropertyValue('--delay')) || 0,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    once: true
                }
            }
        );
    });

    // Reveal text (clip)
    gsap.utils.toArray('.reveal-text').forEach(el => {
        const span = el.querySelector('span');
        if (!span) return;
        gsap.fromTo(span,
            { yPercent: 100 },
            {
                yPercent: 0,
                duration: 0.8,
                delay: parseFloat(getComputedStyle(el).getPropertyValue('--delay')) || 0,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    once: true
                }
            }
        );
    });

    // ─── Nav Scroll Effect ───
    ScrollTrigger.create({
        start: 100,
        onUpdate: (self) => {
            const nav = document.getElementById('nav');
            if (self.direction === 1 && self.scroll() > 100) {
                nav.classList.add('scrolled');
            } else if (self.scroll() <= 100) {
                nav.classList.remove('scrolled');
            }
        }
    });

    // ─── Card Stagger ───
    gsap.utils.toArray('.about-card, .whom-card, .pricing-card').forEach((card, i) => {
        gsap.fromTo(card,
            { opacity: 0, y: 60 },
            {
                opacity: 1,
                y: 0,
                duration: 0.7,
                delay: i * 0.12,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    once: true
                }
            }
        );
    });

    // ─── Capabilities Stagger ───
    gsap.utils.toArray('.cap-item').forEach((item, i) => {
        gsap.fromTo(item,
            { opacity: 0, scale: 0.8 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.4,
                delay: i * 0.06,
                ease: 'back.out(1.7)',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 90%',
                    once: true
                }
            }
        );
    });

    // ─── Comparison Table Rows ───
    gsap.utils.toArray('.table-row').forEach((row, i) => {
        gsap.fromTo(row,
            { opacity: 0, x: -30 },
            {
                opacity: 1,
                x: 0,
                duration: 0.5,
                delay: i * 0.08,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: row,
                    start: 'top 90%',
                    once: true
                }
            }
        );
    });

    // ─── Marquee Speed on Scroll ───
    gsap.to('.marquee-track', {
        xPercent: -50,
        ease: 'none',
        duration: 20,
        repeat: -1
    });

    // ─── CTA Section Glow ───
    gsap.fromTo('.cta-section::before', {
        opacity: 0,
        scale: 0.5
    }, {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        scrollTrigger: {
            trigger: '.cta-section',
            start: 'top 70%',
            once: true
        }
    });

    // ─── Smooth Anchor Scroll ───
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: { y: target, offsetY: 80 },
                    ease: 'power3.inOut'
                });
            }
        });
    });

    // ─── Horizontal Card Scroll on hover lines ───
    document.querySelectorAll('.about-card').forEach(card => {
        const line = card.querySelector('.card-line');
        if (!line) return;
        
        card.addEventListener('mouseenter', () => {
            gsap.to(line, { width: '100%', duration: 0.6, ease: 'power2.out' });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(line, { width: '0%', duration: 0.4, ease: 'power2.in' });
        });
    });

    // ─── Parallax Sections ───
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.to(title, {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
                trigger: title,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    });

});
