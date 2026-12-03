
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // Hero Slideshow
    // =========================

    const images = document.querySelectorAll(
        ".image__animation img"
    );

    if (images.length > 0) {

        let currentIndex = 0;

        images[currentIndex].classList.add("is-active");

        setInterval(() => {

            images[currentIndex].classList.remove("is-active");

            currentIndex = (currentIndex + 1) % images.length;

            images[currentIndex].classList.add("is-active");

        }, 5000);
    }

    // =========================
    // Hero Text Animation
    // =========================

    const heroContent = document.querySelector(".hero__content");

    if (heroContent) {

        setTimeout(() => {
            heroContent.classList.add("is-visible");
        }, 300);

    }

});

//introduction
const slideRight = document.querySelector('.slide-right');

if (slideRight) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    observer.observe(slideRight);
}

// Fade Up Animation
const fadeUp = document.querySelectorAll(".fade-up");

const fadeUpObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

fadeUp.forEach((item) => {
    fadeUpObserver.observe(item);
});


// Menu image scroll animation
const menuPic = document.querySelector(".menu__pic");

if (menuPic) {
    const menuObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-show");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.2,
        }
    );

    menuObserver.observe(menuPic);
}


/* =====================================
   Hamburger Menu
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const hamburger = document.querySelector(".header__hamburger");
    const gnav = document.querySelector(".gnav");
    const navLinks = document.querySelectorAll(".gnav__list a");

    if (!hamburger || !gnav) return;

    const toggleMenu = (isOpen) => {

        hamburger.classList.toggle("is-open", isOpen);
        gnav.classList.toggle("is-open", isOpen);

        hamburger.setAttribute("aria-expanded", String(isOpen));

        hamburger.setAttribute(
            "aria-label",
            isOpen ? "メニューを閉じる" : "メニューを開く"
        );

        document.body.classList.toggle("menu-open", isOpen);
    };

    // Hamburger click
    hamburger.addEventListener("click", () => {
        const isOpen =
            hamburger.getAttribute("aria-expanded") === "true";

        toggleMenu(!isOpen);
    });

    // Close when clicking navigation links
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            toggleMenu(false);
        });
    });

    // Close with Escape key
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            toggleMenu(false);
        }
    });

    // Close when switching to desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth >= 768) {
            toggleMenu(false);
        }
    });

});
