
// =================================
// PERSONAL PORTFOLIO JAVASCRIPT
// Maram Leelakrishna
// =================================

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // =================================
    // ANIMATED STAR PARTICLES
    // =================================

    const canvas = document.getElementById("particles");

    if (canvas) {

        const ctx = canvas.getContext("2d");

        if (ctx) {

            let particles = [];
            let width = 0;
            let height = 0;

            function resizeCanvas() {

                width = canvas.clientWidth;
                height = canvas.clientHeight;

                canvas.width = width;
                canvas.height = height;

                createParticles();
            }

            function createParticles() {

                particles = [];

                const count = width < 768 ? 65 : 150;

                for (let i = 0; i < count; i++) {

                    particles.push({

                        x: Math.random() * width,

                        y: Math.random() * height,

                        size: Math.random() * 1.5 + 0.3,

                        speedX: (Math.random() - 0.5) * 0.3,

                        speedY: (Math.random() - 0.5) * 0.3,

                        opacity: Math.random() * 0.6 + 0.1,

                        orange: Math.random() < 0.2

                    });
                }
            }

            function animateParticles() {

                ctx.clearRect(0, 0, width, height);

                particles.forEach(particle => {

                    if (!reducedMotion) {

                        particle.x += particle.speedX;

                        particle.y += particle.speedY;
                    }

                    if (particle.x > width) particle.x = 0;

                    if (particle.x < 0) particle.x = width;

                    if (particle.y > height) particle.y = 0;

                    if (particle.y < 0) particle.y = height;

                    ctx.beginPath();

                    ctx.arc(
                        particle.x,
                        particle.y,
                        particle.size,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle = particle.orange
                        ? `rgba(255, 133, 36, ${particle.opacity})`
                        : `rgba(255, 255, 255, ${particle.opacity})`;

                    ctx.fill();

                });

                if (!reducedMotion) {

                    requestAnimationFrame(animateParticles);
                }
            }

            window.addEventListener("resize", () => {

                resizeCanvas();

                if (reducedMotion) {

                    animateParticles();
                }

            });

            resizeCanvas();

            animateParticles();

        }
    }


    // =================================
    // SCROLL REVEAL ANIMATION
    // =================================

    const revealElements = document.querySelectorAll(

        ".projects h2, " +
        ".section-label, " +
        ".project-card, " +
        ".section-title, " +
        ".profile-image, " +
        ".about-content, " +
        ".timeline-item, " +
        ".skill-card, " +
        ".experience-card, " +
        ".engineering-card, " +
        ".certificate-card, " +
        ".resume-buttons, " +
        ".contact-title, " +
        ".contact-description, " +
        ".contact-links"

    );

    if (
        !reducedMotion &&
        "IntersectionObserver" in window
    ) {

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.1
            }

        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }


    // =================================
    // PREMIUM CURSOR GLOW
    // =================================

    if (
        window.matchMedia("(pointer: fine)").matches &&
        !reducedMotion
    ) {

        const cursorGlow = document.createElement("div");

        cursorGlow.className = "cursor-glow";

        cursorGlow.setAttribute("aria-hidden", "true");

        document.body.appendChild(cursorGlow);

        document.addEventListener("mousemove", event => {

            cursorGlow.style.left = `${event.clientX}px`;

            cursorGlow.style.top = `${event.clientY}px`;

            cursorGlow.style.opacity = "1";

        });

        document.addEventListener("mouseleave", () => {

            cursorGlow.style.opacity = "0";

        });

    }


    // =================================
    // ACTIVE NAVIGATION
    // =================================

    const navSections = document.querySelectorAll("section[id]");

    const navLinks = document.querySelectorAll(".navbar a");

    const sectionMap = {

        "projects": "engineering-projects",

        "resume": "certifications"

    };

    function updateActiveNavigation() {

        let currentSection = "home";

        navSections.forEach(section => {

            if (section.getBoundingClientRect().top <= 150) {

                currentSection = section.id;

            }

        });

        currentSection =
            sectionMap[currentSection] || currentSection;

        const nearBottom =
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 20;

        if (nearBottom && document.getElementById("contact")) {

            currentSection = "contact";

        }

        navLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") === "#" + currentSection;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute("aria-current", "location");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    // =================================
    // PAGE SCROLL PROGRESS
    // =================================

    const scrollProgress = document.createElement("div");

    scrollProgress.className = "scroll-progress";

    scrollProgress.setAttribute("aria-hidden", "true");

    document.body.appendChild(scrollProgress);

    function updateScrollProgress() {

        const scrollableHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollableHeight > 0

            ? (window.scrollY / scrollableHeight) * 100

            : 0;

        scrollProgress.style.width =
            `${Math.min(100, Math.max(0, progress))}%`;

    }


    // =================================
    // OPTIMIZED SCROLL EVENTS
    // =================================

    let ticking = false;

    window.addEventListener("scroll", () => {

        if (!ticking) {

            requestAnimationFrame(() => {

                updateActiveNavigation();

                updateScrollProgress();

                ticking = false;

            });

            ticking = true;

        }

    }, { passive: true });


    window.addEventListener("resize", () => {

        updateActiveNavigation();

        updateScrollProgress();

    });


    // =================================
    // INITIALIZE PORTFOLIO
    // =================================

    updateActiveNavigation();

    updateScrollProgress();

    console.log("Portfolio initialized successfully!");

});
