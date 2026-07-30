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
    // Console
    // ===============================

    console.log("Olcaylar Mühendislik Website Yüklendi 🚀");

});