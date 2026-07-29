document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navbar = document.querySelector(".navbar");

    if (!menuToggle || !navLinks) {
        return;
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("nav-open");

        menuToggle.classList.toggle("menu-open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

        document.body.classList.toggle("menu-active", isOpen);

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("nav-open");
            menuToggle.classList.remove("menu-open");
            document.body.classList.remove("menu-active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

    document.addEventListener("click", event => {

        const clickedInsideNavbar = navbar.contains(event.target);

        if (!clickedInsideNavbar) {

            navLinks.classList.remove("nav-open");
            menuToggle.classList.remove("menu-open");
            document.body.classList.remove("menu-active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {

            navLinks.classList.remove("nav-open");
            menuToggle.classList.remove("menu-open");
            document.body.classList.remove("menu-active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

});