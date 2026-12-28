/* =========================
DOM ELEMENTS
========================= */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const themeToggle = document.getElementById("theme-toggle");
const scrollTopButton = document.getElementById("scroll-top");
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");
const yearElement = document.getElementById("year");

/* =========================
MOBILE MENU
========================= */

menuToggle.addEventListener("click", function () {


navMenu.classList.toggle("active");

if (navMenu.classList.contains("active")) {
    menuToggle.textContent = "✕";
} else {
    menuToggle.textContent = "☰";
}


});

/* Close mobile menu when clicking a link */

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {


link.addEventListener("click", function () {

    navMenu.classList.remove("active");

    menuToggle.textContent = "☰";

});


});

/* =========================
DARK / LIGHT MODE
========================= */

themeToggle.addEventListener("click", function () {


document.body.classList.toggle("dark");

if (document.body.classList.contains("dark")) {

    themeToggle.textContent = "☀️";

    localStorage.setItem("theme", "dark");

} else {

    themeToggle.textContent = "🌙";

    localStorage.setItem("theme", "light");

}


});

/* Load saved theme */

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {


document.body.classList.add("dark");

themeToggle.textContent = "☀️";


}

/* =========================
CURRENT YEAR
========================= */

yearElement.textContent = new Date().getFullYear();

/* =========================
SCROLL TO TOP
========================= */

window.addEventListener("scroll", function () {


if (window.scrollY > 400) {

    scrollTopButton.classList.add("show");

} else {

    scrollTopButton.classList.remove("show");

}


});

scrollTopButton.addEventListener("click", function () {


window.scrollTo({
    top: 0,
    behavior: "smooth"
});


});

/* =========================
SKILL BAR ANIMATION
========================= */

const skillBars = document.querySelectorAll(".skill-progress");

const skillObserver = new IntersectionObserver(
function (entries) {


    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            const bar = entry.target;

            bar.style.width =
                getComputedStyle(bar)
                .getPropertyValue("--skill-width");

            skillObserver.unobserve(bar);

        }

    });

},
{
    threshold: 0.5
}


);

skillBars.forEach(function (bar) {

skillObserver.observe(bar);


});

/* =========================
CONTACT FORM
========================= */

contactForm.addEventListener("submit", function (event) {


event.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const message = document.getElementById("message").value.trim();


if (name === "" || email === "" || message === "") {

    formMessage.textContent =
        "Please fill in all fields.";

    formMessage.style.color = "red";

    return;

}


formMessage.textContent =
    `Thank you, ${name}! Your message has been received.`;

formMessage.style.color = "green";


contactForm.reset();


});



const sections = document.querySelectorAll("section");

const sectionObserver = new IntersectionObserver(
function (entries) {


    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

        }

    });

},
{
    threshold: 0.15
}


);

sections.forEach(function (section) {


sectionObserver.observe(section);


});

/* =========================
WINDOW RESIZE EVENT
========================= */

window.addEventListener("resize", function () {

if (window.innerWidth > 700) {

    navMenu.classList.remove("active");

    menuToggle.textContent = "☰";

}
});
