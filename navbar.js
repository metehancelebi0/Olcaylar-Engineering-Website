document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (!menuToggle || !navLinks) return;

    const setMenu = (open) => {
        navLinks.classList.toggle("nav-open", open);
        menuToggle.classList.toggle("menu-open", open);
        document.body.classList.toggle("menu-active", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    };

    setMenu(false);

    menuToggle.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        setMenu(!navLinks.classList.contains("nav-open"));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            setMenu(false);
        });
    });

    document.addEventListener("click", (event) => {
        if (!navLinks.classList.contains("nav-open")) return;
        if (navLinks.contains(event.target) || menuToggle.contains(event.target)) return;
        setMenu(false);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setMenu(false);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) setMenu(false);
    });
});
