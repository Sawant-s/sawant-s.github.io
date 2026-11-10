
// Mobile navigation menu

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Display current year in footer

const footer = document.querySelector(".footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Shraddha Sawant. All Rights Reserved.`;
}
