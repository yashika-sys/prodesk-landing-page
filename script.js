
/* =====================================
   PRODESK IT - JAVASCRIPT
===================================== */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


/* CLOSE MOBILE MENU AFTER CLICKING */

document.querySelectorAll(".nav-link, .dropdown-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

        document.querySelector(".dashboard-dropdown").classList.remove("open");
        document.getElementById("dashboardBtn").setAttribute("aria-expanded", "false");

    });

});


/* DASHBOARD DROPDOWN */

const dashboardBtn = document.getElementById("dashboardBtn");
const dashboardDropdown = document.querySelector(".dashboard-dropdown");

dashboardBtn.addEventListener("click", (event) => {

    event.stopPropagation();

    const isOpen = dashboardDropdown.classList.toggle("open");

    dashboardBtn.setAttribute("aria-expanded", isOpen);

});


/* CLOSE DROPDOWN WHEN CLICKING OUTSIDE */

document.addEventListener("click", (event) => {

    if (!dashboardDropdown.contains(event.target)) {

        dashboardDropdown.classList.remove("open");
        dashboardBtn.setAttribute("aria-expanded", "false");

    }

});


/* DARK / LIGHT MODE */

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function updateThemeIcon() {

    const isDark = document.body.classList.contains("dark-theme");

    themeIcon.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

}


/* LOAD SAVED THEME */

const savedTheme = localStorage.getItem("prodesk-theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-theme");

}

updateThemeIcon();


/* THEME BUTTON CLICK */

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    const currentTheme = document.body.classList.contains("dark-theme")
        ? "dark"
        : "light";

    localStorage.setItem("prodesk-theme", currentTheme);

    updateThemeIcon();

});


/* HORIZONTAL SERVICES SCROLL */

const servicesTrack = document.getElementById("servicesTrack");

const scrollLeft = document.getElementById("scrollLeft");
const scrollRight = document.getElementById("scrollRight");


scrollLeft.addEventListener("click", () => {

    servicesTrack.scrollBy({
        left: -340,
        behavior: "smooth"
    });

});


scrollRight.addEventListener("click", () => {

    servicesTrack.scrollBy({
        left: 340,
        behavior: "smooth"
    });

});


/* CURRENT YEAR */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* NAVBAR ACTIVE LINK ON SCROLL */

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 130;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("formStatus").textContent =
      "Thank you! Your message has been entered successfully.";

    contactForm.reset();
  });
}



