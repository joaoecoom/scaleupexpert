document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        reveals.forEach(reveal => {
            const revealTop = reveal.getBoundingClientRect().top;

            if (revealTop < windowHeight - revealPoint) {
                reveal.classList.add('active');
            }
        });
    };

    // Initial check
    revealOnScroll();

    // Listen for scroll
    window.addEventListener('scroll', revealOnScroll);

    // Number Counter Animation
    const counters = document.querySelectorAll('.count-number');
    const animateCounters = (counter) => {
        const target = +counter.getAttribute('data-target');
        let current = 0;
        const duration = 2000; // 2s duration
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = target / steps;

        const updateCount = () => {
            current += increment;
            if (current < target) {
                counter.innerText = Math.ceil(current).toLocaleString('pt-BR');
                setTimeout(updateCount, stepTime);
            } else {
                counter.innerText = target.toLocaleString('pt-BR');
            }
        };
        updateCount();
    };

    // Progress Bar Animation
    const progressBars = document.querySelectorAll('.progress-bar-fill');
    const animateProgress = (bar) => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width;
    };

    // Observer for stats
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('count-number')) {
                    animateCounters(entry.target);
                } else if (entry.target.classList.contains('progress-bar-fill')) {
                    animateProgress(entry.target);
                }
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => statsObserver.observe(c));
    progressBars.forEach(p => statsObserver.observe(p));

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header transparency on scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(11, 11, 13, 0.95)';
            header.style.padding = '15px 0';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        } else {
            header.style.background = 'rgba(11, 11, 13, 0.8)';
            header.style.padding = '30px 0';
            header.style.boxShadow = 'none';
        }
    });

    // Add staggered delay to reveal elements in groups if they are siblings
    const groups = document.querySelectorAll('.reveal-group');
    groups.forEach(group => {
        const children = group.children;
        Array.from(children).forEach((child, index) => {
            child.style.transitionDelay = `${index * 0.1}s`;
        });
    });
});
