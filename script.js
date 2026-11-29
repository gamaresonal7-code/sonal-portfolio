
/* =====================================
   SONAL GAMARE PORTFOLIO
   JAVASCRIPT INTERACTIONS
===================================== */

// ELEMENTS
const menuBtn = document.getElementById("menuBtn");
const dropdown = document.getElementById("dropdown");
const closeMenu = document.getElementById("closeMenu");
const overlay = document.getElementById("menuOverlay");
const preloader = document.getElementById("preloader");


// PRELOADER
window.addEventListener("load", () => {
    setTimeout(() => {
        if (preloader) {
            preloader.classList.add("finished");
            preloader.style.display = "none";
        }
    }, 1100);
});


// OPEN MENU
function openMenu() {
    dropdown.classList.add("active");
    overlay.classList.add("active");

    document.body.classList.add("menu-open");

    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.setAttribute("aria-label", "Close navigation");
}


// CLOSE MENU
function hideMenu() {
    dropdown.classList.remove("active");
    overlay.classList.remove("active");

    document.body.classList.remove("menu-open");

    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation");
}


// MENU BUTTON
menuBtn.addEventListener("click", () => {
    if (dropdown.classList.contains("active")) {
        hideMenu();
    } else {
        openMenu();
    }
});


// CLOSE BUTTON
closeMenu.addEventListener("click", hideMenu);


// CLICK OUTSIDE MENU
overlay.addEventListener("click", hideMenu);


// CLOSE AFTER SELECTING A SECTION
document.querySelectorAll(".dropdown a").forEach(link => {
    link.addEventListener("click", hideMenu);
});


// CLOSE WITH ESCAPE KEY
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        hideMenu();
    }
});

// UPDATE AUTOMATICALLY //
document.getElementById("year").textContent = new Date().getFullYear();

// SCROLL REVEAL ANIMATIONS
const revealElements = document.querySelectorAll(
    ".section, .quote-section, .experience-card"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});


// ACTIVATE REVEAL
revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});


// CURRENT YEAR IN FOOTER
const footerText = document.querySelector(".footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} SONAL GAMARE. ALL RIGHTS RESERVED.`;
}


// CLOSE MENU WHEN WINDOW RESIZES TO DESKTOP
window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        hideMenu();
    }
});

