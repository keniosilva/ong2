document.addEventListener("DOMContentLoaded", () => {
    const navToggle = document.querySelector(".nav-toggle");
    const navMenuMobile = document.querySelector(".nav-menu-mobile");

    if (navToggle && navMenuMobile) {
        navToggle.addEventListener("click", () => {
            const isVisible = navMenuMobile.style.display === "block";
            navMenuMobile.style.display = isVisible ? "none" : "block";
        });
    }
});
