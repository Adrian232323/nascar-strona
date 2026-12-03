export function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggleBtn = document.getElementById("navbar-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    if (!navbar || !toggleBtn || !mobileMenu) return;

    const items = mobileMenu.querySelectorAll(
        ".menu-logo, .menu-item, .social-link"
    );

    // ==========================================
    // DROPDOWN "USŁUGI"
    // ==========================================

    const servicesToggle = mobileMenu.querySelector(
        ".menu-dropdown-toggle"
    );

    const servicesDropdown = mobileMenu.querySelector(
        ".menu-item-dropdown"
    );


    // ==========================================
    // SCROLL NAVBAR
    // ==========================================

    let lastScrollTop = 0;

    const scrollThreshold = 80;

    window.addEventListener('scroll', () => {

        const currentScrollTop =
            window.pageYOffset ||
            document.documentElement.scrollTop;


        // Nie ukrywaj navbara,
        // jeśli menu mobilne jest otwarte

        if (toggleBtn.classList.contains("open")) {
            return;
        }


        // ======================================
        // UKRYWANIE / POKAZYWANIE NAVBARU
        // ======================================

        if (currentScrollTop > scrollThreshold) {

            if (currentScrollTop > lastScrollTop) {

                // Scroll w dół
                navbar.classList.add('sticky-hidden');

            } else {

                // Scroll w górę
                navbar.classList.remove('sticky-hidden');

            }

            navbar.classList.add('scrolled-bg');

        } else {

            navbar.classList.remove('sticky-hidden');

            navbar.classList.remove('scrolled-bg');

        }


        lastScrollTop =
            Math.max(0, currentScrollTop);

    }, {
        passive: true
    });


    // ==========================================
    // MENU MOBILNE
    // ==========================================

    function toggleMenu() {

        const isOpen =
            toggleBtn.classList.toggle("open");

        mobileMenu.classList.toggle("menu-open");


        // ======================================
        // BLOKADA SCROLLA TŁA
        // ======================================

        document.body.style.overflow =
            isOpen ? "hidden" : "";


        // ======================================
        // ARIA
        // ======================================

        toggleBtn.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

        toggleBtn.setAttribute(
            "aria-label",
            isOpen
                ? "Zamknij menu nawigacyjne"
                : "Otwórz menu nawigacyjne"
        );


        // ======================================
        // ANIMACJA ELEMENTÓW MENU
        // ======================================

        if (isOpen) {

            items.forEach((item, index) => {

                setTimeout(() => {

                    item.classList.add("show");

                }, 100 * index);

            });

        } else {

            items.forEach(item => {

                item.classList.remove("show");

            });


            // Zamknij również dropdown

            closeServicesDropdown();

        }

    }


    toggleBtn.addEventListener(
        "click",
        toggleMenu
    );


    // ==========================================
    // DROPDOWN "USŁUGI"
    // ==========================================

    function openServicesDropdown() {

        if (!servicesDropdown || !servicesToggle) {
            return;
        }

        servicesDropdown.classList.add(
            "dropdown-open"
        );

        servicesToggle.setAttribute(
            "aria-expanded",
            "true"
        );

    }


    function closeServicesDropdown() {

        if (!servicesDropdown || !servicesToggle) {
            return;
        }

        servicesDropdown.classList.remove(
            "dropdown-open"
        );

        servicesToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }


    function toggleServicesDropdown() {

        if (!servicesDropdown || !servicesToggle) {
            return;
        }

        const isOpen =
            servicesDropdown.classList.contains(
                "dropdown-open"
            );


        if (isOpen) {

            closeServicesDropdown();

        } else {

            openServicesDropdown();

        }

    }


    // ==========================================
    // KLIKNIĘCIE "USŁUGI"
    // ==========================================

    if (
        servicesToggle &&
        servicesDropdown
    ) {

        servicesToggle.addEventListener(
            "click",
            toggleServicesDropdown
        );

    }


    // ==========================================
    // LINKI W MENU
    // ==========================================

    mobileMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            if (
                toggleBtn.classList.contains("open")
            ) {

                toggleMenu();

            }

        });

    });


    // ==========================================
    // ESC — ZAMKNIĘCIE MENU
    // ==========================================

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                toggleBtn.classList.contains("open")
            ) {

                toggleMenu();

            }

        }
    );

}