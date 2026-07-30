document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navbar = document.querySelector(".navbar");

    if (!menuToggle || !navLinks || !navbar) {
        return;
    }

    const closeMenu = () => {
        navLinks.classList.remove("nav-open");
        menuToggle.classList.remove("menu-open");
        document.body.classList.remove("menu-active");
        menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Menüyü aç veya kapat");

    menuToggle.addEventListener("click", event => {
        event.stopPropagation();

        const isOpen = navLinks.classList.toggle("nav-open");

        menuToggle.classList.toggle("menu-open", isOpen);
        document.body.classList.toggle("menu-active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
        if (!navbar.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            closeMenu();
        }
    });

});