const navbar = document.getElementById("navbar");
const collapse = document.getElementById("navbarNavAltMarkup");

collapse.addEventListener("show.bs.collapse", () => {
    navbar.classList.add("nav-open");
});

collapse.addEventListener("hide.bs.collapse", () => {
    navbar.classList.remove("nav-open");
});