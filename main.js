// ===============================
// Navbar Scroll
// ===============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "rgba(15,23,42,0.95)";
        navbar.style.padding = "14px 8%";
        navbar.style.transition = ".3s";

    } else {

        navbar.style.background = "rgba(0,0,0,.55)";
        navbar.style.padding = "18px 8%";

    }

});

// ===============================
// Hero Fade
// ===============================

window.addEventListener("load", () => {

    const hero = document.querySelector(".hero-content");

    hero.style.opacity = "0";
    hero.style.transform = "translateY(40px)";

    setTimeout(() => {

        hero.style.transition = "1s";
        hero.style.opacity = "1";
        hero.style.transform = "translateY(0px)";

    },300);

});

// ===============================
// Project Hover
// ===============================

const images = document.querySelectorAll(".project-grid img");

images.forEach(image=>{

    image.addEventListener("mouseenter",()=>{

        image.style.transform="scale(1.08)";
        image.style.transition=".4s";

    });

    image.addEventListener("mouseleave",()=>{

        image.style.transform="scale(1)";

    });

});

// ===============================
// Button Hover
// ===============================

const buttons=document.querySelectorAll(".btn-primary,.btn-secondary");

buttons.forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-5px)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0px)";

    });

});

// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});

// ===============================
// Console
// ===============================

console.log("Olcaylar Mühendislik Website Yüklendi 🚀");