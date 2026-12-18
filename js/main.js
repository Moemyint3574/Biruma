document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // Hero Slideshow
    // =========================

    const images = document.querySelectorAll(".image__animation img");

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

    // =========================
    // Introduction & Scroll Animations
    // =========================

    const slideRight = document.querySelector('.slide-right');

    if (slideRight) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-show");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        observer.observe(slideRight);
    }

    const fadeUp = document.querySelectorAll(".fade-up");

    if (fadeUp.length > 0) {
        const fadeUpObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-show");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        fadeUp.forEach((item) => {
            fadeUpObserver.observe(item);
        });
    }

    const menuPic = document.querySelector(".menu__pic");

    if (menuPic) {
        const menuObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-show");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        menuObserver.observe(menuPic);
    }

    // =====================================
    // Hamburger Menu
    // =====================================

    const hamburger = document.querySelector(".header__hamburger");
    const gnav = document.querySelector(".gnav");
    const navLinks = document.querySelectorAll(".gnav__list a");

    if (hamburger && gnav) {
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

        hamburger.addEventListener("click", () => {
            const isOpen = hamburger.getAttribute("aria-expanded") === "true";
            toggleMenu(!isOpen);
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                toggleMenu(false);
            });
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                toggleMenu(false);
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth >= 768) {
                toggleMenu(false);
            }
        });
    }

    // =====================================
    // Menu Page (Category Filter & Modal)
    // =====================================

    const tabButtons = document.querySelectorAll(".menu-filter__tab");
    const menuGroups = document.querySelectorAll(".menu-group");
    const recToggle = document.getElementById("recToggle");
    const dishItems = document.querySelectorAll(".dish-item");
    const textLists = document.querySelectorAll(".menu-textlist");

    if (tabButtons.length > 0 && menuGroups.length > 0) {
        let activeCategory = "all";
        let onlyRecommended = false;

        const filterMenu = () => {
            menuGroups.forEach((group) => {
                const secCat = group.dataset.section;
                const matchesCat = activeCategory === "all" || activeCategory === secCat;
                group.classList.toggle("is-hidden", !matchesCat);
            });

            dishItems.forEach((item) => {
                const isRec = item.dataset.rec === "true";
                const showItem = !onlyRecommended || isRec;
                item.classList.toggle("is-hidden", !showItem);
            });

            textLists.forEach((list) => {
                list.classList.toggle("is-hidden", onlyRecommended);
            });
        };

        tabButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                tabButtons.forEach((b) => b.classList.remove("is-active"));
                btn.classList.add("is-active");
                activeCategory = btn.dataset.category;
                filterMenu();
            });
        });

        if (recToggle) {
            recToggle.addEventListener("click", () => {
                onlyRecommended = !onlyRecommended;
                recToggle.classList.toggle("is-active", onlyRecommended);
                filterMenu();
            });
        }
    }

    // Dish Detail Modal
    const modal = document.getElementById("dishModal");
    const modalImg = document.getElementById("modalImg");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");
    const modalPrice = document.getElementById("modalPrice");
    const closeModal = document.getElementById("closeModal");

    if (modal && dishItems.length > 0) {
        const hideModal = () => {
            modal.classList.remove("is-open");
            document.body.style.overflow = "";
        };

        dishItems.forEach((item) => {
            item.addEventListener("click", () => {
                const imgEl = item.querySelector(".dish-item__pic img");
                if (imgEl) {
                    modalImg.src = imgEl.src;
                    modalImg.alt = item.dataset.title || "";
                }
                modalTitle.textContent = item.dataset.title || "";
                modalDesc.textContent = item.dataset.desc || "";
                modalPrice.textContent = item.dataset.price || "";
                modal.classList.add("is-open");
                document.body.style.overflow = "hidden";
            });
        });

        if (closeModal) {
            closeModal.addEventListener("click", hideModal);
        }

        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                hideModal();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && modal.classList.contains("is-open")) {
                hideModal();
            }
        });
    }

});
