
// ===== ORANGE FLOATING PARTICLES =====

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let width, height;

const particleCount = 65;
const orange = "255, 117, 24";

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.speedY = (Math.random() - 0.5) * 0.6;
        this.opacity = Math.random() * 0.6 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > width) {
            this.speedX *= -1;
        }

        if (this.y < 0 || this.y > height) {
            this.speedY *= -1;
        }
    }

    draw() {
        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(${orange}, ${this.opacity})`;

        ctx.shadowBlur = 12;
        ctx.shadowColor = "#ff7518";

        ctx.fill();

        ctx.shadowBlur = 0;
    }
}

function createParticles() {
    particles = [];

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animateParticles);
}

resizeCanvas();
createParticles();

window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
});

// Respect reduced-motion settings
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    animateParticles();
} else {
    particles.forEach(particle => particle.draw());
}

/* SKILL BAR ANIMATION */

const skillSection = document.querySelector("#skills");

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const skillBars = skillSection.querySelectorAll(".skill-progress");

            skillBars.forEach((bar) => {
                bar.style.width = bar.dataset.width;
            });

            skillObserver.unobserve(skillSection);
        }
    });
}, { threshold: 0.3 });

if (skillSection) {
    skillObserver.observe(skillSection);
}

/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(
    ".section-title, .education-card, .skill-box, .project-card"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// ACTIVE NAVIGATION ON SCROLL

const links = document.querySelectorAll("nav ul li a");
const sections = document.querySelectorAll("section[id]");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            links.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, {
    rootMargin: "-25% 0px -60% 0px"
});

sections.forEach(section => observer.observe(section));


// DARK / LIGHT MODE

const themeButton = document.getElementById("theme-toggle");

if (themeButton) {
    themeButton.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        themeButton.textContent =
            document.body.classList.contains("light-mode")
                ? "🌙"
                : "☀️";
    });
}


// BACK TO TOP

const topButton = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (topButton) {
        topButton.classList.toggle("show", window.scrollY > 350);
    }
});

if (topButton) {
    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// WEBSITE LOADER

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    if (loader) {
        loader.classList.add("hide");

        setTimeout(() => {
            loader.remove();
        }, 600);
    }
});
