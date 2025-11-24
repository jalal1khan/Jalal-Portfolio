// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    nav.classList.toggle("open");
});

// Close nav on link click (mobile)
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        if (window.innerWidth <= 820) {
            menuBtn.classList.remove("active");
            nav.classList.remove("open");
        }
    });
});

// Typing effect
const roles = [
    "Frontend Developer",
    "MERN Stack Learner",
    "Responsive UI Designer",
    "JavaScript Enthusiast"
];
let roleIndex = 0;
let charIndex = 0;
const typingEl = document.getElementById("typing");

function type() {
    if (!typingEl) return;
    const currentRole = roles[roleIndex];
    typingEl.textContent = currentRole.slice(0, charIndex);
    charIndex++;

    if (charIndex <= currentRole.length) {
        setTimeout(type, 90);
    } else {
        setTimeout(erase, 1300);
    }
}

function erase() {
    const currentRole = roles[roleIndex];
    typingEl.textContent = currentRole.slice(0, charIndex);
    charIndex--;

    if (charIndex >= 0) {
        setTimeout(erase, 50);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, 300);
    }
}

type();

// Scroll active link highlight
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 160;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});

// Scroll reveal + skills progress animation
const revealEls = document.querySelectorAll(".reveal");
const skillBars = document.querySelectorAll(".progress-bar");

function handleScroll() {
    const triggerBottom = window.innerHeight * 0.85;

    revealEls.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < triggerBottom) {
            el.classList.add("show");
        }
    });

    skillBars.forEach(bar => {
        const barTop = bar.getBoundingClientRect().top;
        if (barTop < triggerBottom) {
            const value = bar.getAttribute("data-value");
            bar.style.width = value + "%";
        }
    });
}

window.addEventListener("scroll", handleScroll);
window.addEventListener("load", handleScroll);

// Dynamic year
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
