// Welcome Message
console.log("Welcome to Venkat Sai Portfolio!");

// Navbar Scroll Effect
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#020617";
    } else {
        header.style.background = "#111827";
    }
});

// Contact Email Click Message
console.log("Portfolio website loaded successfully!");
const roles = [
    "Aspiring Software Engineer",
    "Python Developer",
    "Full Stack Developer",
    "Data Analytics Enthusiast"
];

let i = 0;
let j = 0;
let deleting = false;

function typeEffect() {
    const element = document.getElementById("typing");
    const text = roles[i];

    element.textContent = text.substring(0, j);

    if (!deleting) {
        j++;

        if (j > text.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    } else {
        j--;

        if (j < 0) {
            deleting = false;
            j = 0;
            i = (i + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();