// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        link.addEventListener("click", event => {
            // Prevent default behavior
            event.preventDefault();

            // Scroll smoothly to the target section
            const targetId = link.getAttribute("href").replace(".html", "");
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: "smooth" });
            } else {
                window.location.href = link.getAttribute("href");
            }
        });
    });

    // Form validation for Contact Page
    const contactForm = document.querySelector(".contact-container form");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                event.preventDefault();
                alert("Please fill out all fields.");
                return;
            }

            // Basic email format validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                event.preventDefault();
                alert("Please enter a valid email address.");
                return;
            }

            alert("Message sent successfully!");
        });
    }
});
