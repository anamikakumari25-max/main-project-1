// =========================
// MOBILE MENU
// =========================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});


// Close menu after clicking a link

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });

});


// =========================
// QUOTE FORM
// =========================

const quoteForm = document.getElementById("quoteForm");
const quoteMessageBox = document.getElementById("quoteMessageBox");

quoteForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    quoteMessageBox.textContent = "Submitting...";

    const formData = new FormData(quoteForm);

    const data = Object.fromEntries(formData.entries());

    console.log("Quote Form Data:", data);

    try {

        const response = await fetch("/api/quote", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        quoteMessageBox.textContent = result.message;

        quoteForm.reset();

    } catch (error) {

        console.error(error);

        quoteMessageBox.textContent =
            "Something went wrong. Please try again.";

    }

});


// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");
const contactMessage = document.getElementById("contactMessage");

contactForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    contactMessage.textContent = "Sending...";

    const formData = new FormData(contactForm);

    const data = Object.fromEntries(formData.entries());

    console.log("Contact Form Data:", data);

    try {

        const response = await fetch("/api/contact", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        contactMessage.textContent = result.message;

        contactForm.reset();

    } catch (error) {

        console.error(error);

        contactMessage.textContent =
            "Something went wrong. Please try again.";

    }

});