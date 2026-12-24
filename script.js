
// ========================================
// P.V DEVELOPERS - PROFESSIONAL JAVASCRIPT
// ========================================

// 1. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.textContent = isOpen ? "✕" : "☰";
});

// Close mobile menu after clicking a link

navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
    });
});

// 2. AUTOMATIC FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section, .service-card, .project-card, .stat-card, .hero-content, .hero-card"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(function (element) {
    observer.observe(element);
});

// 4. NAVBAR SCROLL EFFECT

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 30);
});

// 5. ACTIVE NAVIGATION HIGHLIGHT

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            navigationLinks.forEach(function (link) {
                link.classList.toggle(
                    "active-link",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, {
    threshold: 0.35
});

sections.forEach(function (section) {
    sectionObserver.observe(section);
});

// 6. BACK TO TOP BUTTON

const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";
backToTop.className = "back-to-top";
backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

window.addEventListener("scroll", function () {
    backToTop.classList.toggle("show", window.scrollY > 400);
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// 7. WEBSITE LOADED MESSAGE

console.log("P.V Developers Website Loaded Successfully!");
console.log("Professional features activated!");

// ==================================
// CONTACT FORM VALIDATION
// ==================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const message = document.getElementById("contactMessage").value.trim();
        const formStatus = document.getElementById("formStatus");

        if (!name || !email || !message) {
            formStatus.textContent = "Please complete all fields.";
            formStatus.style.color = "#ff7626";
            return;
        }

        formStatus.textContent =
            "Form validated successfully! Message sending is not connected yet.";

        formStatus.style.color = "#69d99a";

        contactForm.reset();

    });

}
