// =========================
// Typing Animation
// =========================

const typingText = document.getElementById("typing");

const words = [
    "Cloud Enthusiast",
    "AWS Learner",
    "Web Developer",
    "Tech Explorer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();


// =========================
// Scroll Reveal Animation
// =========================

const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .timeline-item, .about-card"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// =========================
// Navbar Active Section
// =========================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href")
            === "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


// =========================
// Navbar Shadow
// =========================

window.addEventListener("scroll", () => {

    const header =
        document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 5px 20px rgba(0,0,0,.3)";

    }

    else {

        header.style.boxShadow = "none";

    }

});


// =========================
// Smooth Fade Hero
// =========================

window.addEventListener("load", () => {

    document.querySelector(".hero")
        .classList.add("loaded");

});


// =========================
// Floating Profile Image
// =========================

const profile =
    document.querySelector(".hero-right img");

let angle = 0;

function floatImage() {

    angle += 0.03;

    profile.style.transform =
        `translateY(${Math.sin(angle) * 10}px)`;

    requestAnimationFrame(floatImage);

}

floatImage();


// =========================
// Mouse Glow Effect
// =========================

const glow = document.createElement("div");

glow.classList.add("mouse-glow");

document.body.appendChild(glow);

document.addEventListener("mousemove", e => {

    glow.style.left = e.clientX + "px";

    glow.style.top = e.clientY + "px";

});


// =========================
// Project Card Hover Tilt
// =========================

const cards =
document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;

        const rotateY =
            (x - rect.width / 2) / 20;

        const rotateX =
            -(y - rect.height / 2) / 20;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             scale(1.05)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";

    });

});


// =========================
// Visitor Greeting
// =========================

const hour = new Date().getHours();

let greeting = "";

if (hour < 12) {

    greeting = "Good Morning ☀️";

}

else if (hour < 18) {

    greeting = "Good Afternoon 🌤️";

}

else {

    greeting = "Good Evening 🌙";

}

console.log(greeting);


// =========================
// Contact Form
// =========================

const form = document.querySelector(".contact-form");

if(form){
    form.addEventListener("submit", () => {
        alert("Sending message...");
    });
}