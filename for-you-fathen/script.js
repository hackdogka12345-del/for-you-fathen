const revealItems = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => revealObserver.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add("visible"));
}

const letterCard = document.getElementById("letterCard");
const letterToggle = document.getElementById("letterToggle");
const letterBody = document.getElementById("letterBody");

letterToggle.addEventListener("click", () => {
    const isOpen = letterToggle.getAttribute("aria-expanded") === "true";
    letterToggle.setAttribute("aria-expanded", String(!isOpen));
    letterBody.setAttribute("aria-hidden", String(isOpen));
    letterCard.classList.toggle("is-open", !isOpen);
    letterToggle.querySelector("span").textContent = isOpen
        ? "Open your letter"
        : "Close your letter";
});

const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

musicToggle.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
        try {
            await backgroundMusic.play();
        } catch {
            musicToggle.setAttribute("aria-label", "Music could not be played");
            musicToggle.title = "Music could not be played";
        }
    } else {
        backgroundMusic.pause();
    }
});

backgroundMusic.addEventListener("play", () => {
    musicToggle.setAttribute("aria-label", "Pause background music");
    musicToggle.title = "Pause background music";
});

backgroundMusic.addEventListener("pause", () => {
    musicToggle.setAttribute("aria-label", "Play background music");
    musicToggle.title = "Play background music";
});
