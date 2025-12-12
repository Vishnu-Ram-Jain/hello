// Emoji fade-in animation for badges
document.querySelectorAll(".badge-item .emoji").forEach((e, i) => {
    e.style.opacity = "0";
    e.style.transform = "translateY(10px)";

    setTimeout(() => {
        e.style.transition = "0.35s ease";
        e.style.opacity = "1";
        e.style.transform = "translateY(0)";
    }, i * 80);
});
