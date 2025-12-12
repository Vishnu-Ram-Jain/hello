// ==========================================
//  SKELETON LOADER ONLY FOR WELCOME PAGE
// ==========================================
window.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const original = card.innerHTML;
        card.classList.add("loading");

        card.innerHTML = `
            <div class="skeleton text"></div>
            <div class="skeleton text"></div>
            <div class="skeleton small"></div>

            <div class="skeleton-row">
                <div class="skeleton text"></div>
                <div class="skeleton text"></div>
                <div class="skeleton text"></div>
            </div>
        `;

        setTimeout(() => {
            card.innerHTML = original;
            card.classList.remove("loading");
        }, 900);
    });
});

// ==========================================
//  EMOJI PARTICLE EXPLOSION (welcome only)
// ==========================================
document.addEventListener("click", (e) => {
    if (e.target.tagName === "SPAN" && e.target.parentElement.classList.contains("emoji")) {
        const emoji = e.target.innerText;

        for (let i = 0; i < 6; i++) {
            createParticle(e.pageX, e.pageY, emoji);
        }

        e.target.style.transform = "scale(1.4)";
        setTimeout(() => (e.target.style.transform = "scale(1)"), 180);
    }
});

function createParticle(x, y, emojiChar) {
    const particle = document.createElement("div");
    particle.classList.add("emoji-particle");
    particle.innerText = emojiChar;
    document.body.appendChild(particle);

    particle.style.left = x + "px";
    particle.style.top = y + "px";

    const angle = Math.random() * 2 * Math.PI;
    const distance = 40 + Math.random() * 40;

    const destX = Math.cos(angle) * distance;
    const destY = Math.sin(angle) * distance;

    particle.animate(
        [
            { transform: "translate(0,0) scale(1)", opacity: 1 },
            { transform: `translate(${destX}px, ${destY}px) scale(0.5)`, opacity: 0 }
        ],
        { duration: 700, easing: "ease-out" }
    );

    setTimeout(() => particle.remove(), 700);
}
