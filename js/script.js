
// DARK MODE / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "🌙";
}

if (themeToggle) {
    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("light-theme");

        if (document.body.classList.contains("light-theme")) {
            localStorage.setItem("portfolioTheme", "light");
            themeToggle.textContent = "🌙";
        } else {
            localStorage.setItem("portfolioTheme", "dark");
            themeToggle.textContent = "☀️";
        }

    });
}


// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function() {

        navLinks.classList.toggle("show");

        menuBtn.textContent =
            navLinks.classList.contains("show") ? "✕" : "☰";

    });

    document.querySelectorAll(".nav-links a").forEach(function(link) {

        link.addEventListener("click", function() {
            navLinks.classList.remove("show");
            menuBtn.textContent = "☰";
        });

    });
}


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email || !message) {
            formMessage.textContent = "Please fill in all fields.";
            return;
        }

        if (!emailPattern.test(email)) {
            formMessage.textContent = "Enter a valid email address.";
            return;
        }

        formMessage.textContent =
            "Thank you, " + name + "! Your form is validated successfully.";

        contactForm.reset();

    });

}
