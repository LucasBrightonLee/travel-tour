document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");

    if (!menuToggle || !navbar) return;

    // Open and close dropdown menu
    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("show");

        const isOpen = navbar.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    // Close dropdown after clicking a navigation link
    const navLinks = navbar.querySelectorAll(".nav_link");

    navLinks.forEach(function (link) {
        
        link.addEventListener(function () {

                navbar.classList.remove("show");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

        });

    });

});