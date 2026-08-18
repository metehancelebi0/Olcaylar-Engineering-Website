document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // Navbar Scroll
    // ===============================

    const navbar = document.querySelector(".navbar");

    const updateNavbar = () => {
        if (!navbar) {
            return;
        }

        navbar.classList.toggle("navbar-scrolled", window.scrollY > 80);
    };

    updateNavbar();

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });


    // ===============================
    // Smooth Scroll
    // ===============================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", event => {

            const targetId = anchor.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (!targetElement) {
                return;
            }

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

    // ===============================
    // Scroll Animations
    // ===============================

    const animatedElements = document.querySelectorAll(
        ".fade-up, .fade-left, .fade-right, .zoom-in"
    );

    const animationObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    animationObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    animatedElements.forEach(element => {
        animationObserver.observe(element);
    });


    // ===============================
    // Console
    // ===============================

    console.log("Olcaylar Mühendislik Website Yüklendi 🚀");

});
document.addEventListener("DOMContentLoaded", () => {

    const body = document.body;
    const navbar = document.querySelector(".navbar");

    requestAnimationFrame(() => {
        body.classList.add("page-ready");
    });

    // Aktif sayfa linki
    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(link => {

        const href = link.getAttribute("href");

        if (
            !href ||
            href.startsWith("#") ||
            href.startsWith("http")
        ) {
            return;
        }

        const linkPage = href.split("/").pop();

        link.classList.toggle(
            "active-link",
            linkPage === currentPage
        );
    });

    // Navbar scroll davranışı
    if (navbar) {

        let lastScrollY = window.scrollY;
        let ticking = false;

        const updateNavbar = () => {

            const currentScrollY = window.scrollY;

            navbar.classList.toggle(
                "navbar-scrolled",
                currentScrollY > 30
            );

            const scrollingDown =
                currentScrollY > lastScrollY &&
                currentScrollY > 240;

            const menuOpen =
                document.body.classList.contains("menu-active");

            navbar.classList.toggle(
                "navbar-hidden",
                scrollingDown && !menuOpen
            );

            lastScrollY = Math.max(currentScrollY, 0);
            ticking = false;
        };

        window.addEventListener("scroll", () => {

            if (ticking) return;

            requestAnimationFrame(updateNavbar);
            ticking = true;

        }, { passive:true });

        updateNavbar();
    }

    // Hero altı keşfet göstergesi
    const hero = document.querySelector(
        ".hero, .page-hero, .projects-video-hero"
    );

    if (
        hero &&
        !hero.querySelector(".hero-scroll-cue")
    ) {

        const cue = document.createElement("div");

        cue.className = "hero-scroll-cue";
        cue.textContent = "KEŞFET";

        hero.appendChild(cue);
    }

    // Sayfalar arası fade
    document.querySelectorAll("a[href]").forEach(link => {

        link.addEventListener("click", event => {

            const href = link.getAttribute("href");

            if (
                !href ||
                href.startsWith("#") ||
                href.startsWith("mailto:") ||
                href.startsWith("tel:") ||
                link.target === "_blank" ||
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return;
            }

            const destination =
                new URL(link.href, window.location.href);

            if (
                destination.origin !==
                window.location.origin
            ) {
                return;
            }

            event.preventDefault();

            body.classList.add("page-leaving");

            setTimeout(() => {
                window.location.href = destination.href;
            }, 260);
        });
    });
});
/* ===========================
   CARD MOUSE GLOW
=========================== */

document.querySelectorAll(
    ".project-card, .service-item, .why-us-item"
).forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        card.style.setProperty(
            "--mouse-x",
            `${mouseX}px`
        );

        card.style.setProperty(
            "--mouse-y",
            `${mouseY}px`
        );
    });

});
/* ===========================
   CINEMATIC SCROLL REVEAL
=========================== */

document.addEventListener("DOMContentLoaded", () => {

    const revealGroups = [

        {
            selector:
                ".section-title, " +
                ".about-detail-content h2, " +
                ".services-detail h2, " +
                ".projects-intro h2, " +
                ".contact-intro h2, " +
                ".references-intro h2",

            direction:""
        },

        {
            selector:
                ".about-detail-image, " +
                ".featured-project-image, " +
                ".reference-project-image",

            direction:"reveal-left"
        },

        {
            selector:
                ".about-detail-content, " +
                ".featured-project-content, " +
                ".contact-form-wrapper",

            direction:"reveal-right"
        },

        {
            selector:
                ".project-card, " +
                ".service-item, " +
                ".why-us-item, " +
                ".reference-project-card, " +
                ".contact-info-card, " +
                ".mission-card, " +
                ".process-card",

            direction:"reveal-scale"
        },

        {
            selector:
                ".section-subtitle, " +
                ".about-detail-content p, " +
                ".projects-intro p, " +
                ".contact-intro p, " +
                ".references-intro p",

            direction:""
        }
    ];

    const revealElements = [];

    revealGroups.forEach(group => {

        document
            .querySelectorAll(group.selector)
            .forEach((element, index) => {

                element.classList.add(
                    "cinematic-reveal"
                );

                if(group.direction){
                    element.classList.add(
                        group.direction
                    );
                }

                element.classList.add(
                    `reveal-delay-${(index % 6) + 1}`
                );

                revealElements.push(element);
            });
    });

    document
        .querySelectorAll(
            ".section-title, " +
            ".about-detail-content h2, " +
            ".projects-intro h2, " +
            ".contact-intro h2, " +
            ".references-intro h2"
        )
        .forEach(title => {

            title.classList.add(
                "cinematic-title"
            );
        });

    const observer =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if(!entry.isIntersecting){
                    return;
                }

                entry.target.classList.add(
                    "is-visible"
                );

                observer.unobserve(
                    entry.target
                );
            });

        },{
            threshold:.14,
            rootMargin:"0px 0px -9% 0px"
        });

    revealElements.forEach(element => {
        observer.observe(element);
    });

});
/* ===========================
   HERO PARTICLE PARALLAX
=========================== */

const heroSection = document.querySelector(".hero");
const heroParticles = document.querySelectorAll(
    ".hero-particles span"
);

if(heroSection && heroParticles.length){

    heroSection.addEventListener("mousemove", event => {

        const rect =
            heroSection.getBoundingClientRect();

        const mouseX =
            event.clientX - rect.left;

        const mouseY =
            event.clientY - rect.top;

        const moveX =
            (mouseX / rect.width - .5);

        const moveY =
            (mouseY / rect.height - .5);

        heroParticles.forEach((particle, index) => {

            const depth =
                (index + 1) * 1.4;

            particle.style.marginLeft =
                `${moveX * depth}px`;

            particle.style.marginTop =
                `${moveY * depth}px`;
        });
    });

    heroSection.addEventListener("mouseleave", () => {

        heroParticles.forEach(particle => {

            particle.style.marginLeft = "0";
            particle.style.marginTop = "0";
        });
    });
}
/* ===========================
   DARK THEME
=========================== */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle?.querySelector(".theme-icon");

const savedTheme = localStorage.getItem("olcaylar-theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark-theme");

    if(themeIcon){
        themeIcon.textContent = "☀";
    }
}

if(themeToggle){

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-theme");

        const darkMode =
            document.body.classList.contains("dark-theme");

        localStorage.setItem(
            "olcaylar-theme",
            darkMode ? "dark" : "light"
        );

        if(themeIcon){
            themeIcon.textContent =
                darkMode ? "☀" : "☾";
        }
    });
}
/* ==================================================
   PROJECT GALLERY ANIMATION
================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const galleryElements =
        document.querySelectorAll(
            ".editorial-card, " +
            ".functional-project-card, " +
            ".functional-projects-heading"
        );

    if (!galleryElements.length) {
        return;
    }

    const galleryObserver =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add(
                    "gallery-visible"
                );

                galleryObserver.unobserve(
                    entry.target
                );

            });

        },{
            threshold:0.12,
            rootMargin:"0px 0px -8% 0px"
        });


    galleryElements.forEach((element, index) => {

        element.style.transitionDelay =
            `${Math.min(index * 0.08, 0.32)}s`;

        galleryObserver.observe(element);

    });

});