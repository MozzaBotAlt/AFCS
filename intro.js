const intro = document.querySelector(".intro");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (intro) {
    if (prefersReducedMotion) {
        window.location.replace("index.html");
    } else {
        intro.addEventListener("animationend", (event) => {
            if (event.target === intro && event.animationName === "intro-exit") {
                window.location.replace("index.html");
            }
        }, { once: true });
    }
}
