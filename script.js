
// Mobile Menu

const menuButton = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const menuLinks = navMenu.querySelectorAll("a");

menuButton.addEventListener("click", function() {

    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
        menuButton.textContent = "×";
    } else {
        menuButton.textContent = "☰";
    }

});

menuLinks.forEach(function(link) {

    link.addEventListener("click", function() {
        navMenu.classList.remove("active");
        menuButton.textContent = "☰";
    });

});


// Contact Form

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || subject === "" || message === "") {

        formStatus.textContent = "لطفاً تمام فیلدها را تکمیل کنید.";
        formStatus.style.color = "#ff5555";

        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formStatus.textContent = "لطفاً یک ایمیل معتبر وارد کنید.";
        formStatus.style.color = "#ff5555";

        return;
    }

    formStatus.textContent = "اطلاعات با موفقیت بررسی شد.";
    formStatus.style.color = "#0ac031";

    contactForm.reset();

});

// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    ".about, .projects, .skills, .contact"
);

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});
