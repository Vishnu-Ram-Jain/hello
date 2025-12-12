// ==========================================
// GLOBAL DARK MODE TOGGLE (used on ALL pages)
// ==========================================

// Create toggle button
const toggleBtn = document.createElement("button");
toggleBtn.id = "themeToggle";
document.body.appendChild(toggleBtn);

// Load saved theme
let isDark = localStorage.getItem("theme") === "dark";

if (isDark) {
    document.documentElement.classList.add("dark");
    toggleBtn.innerHTML = "☀️";
} else {
    toggleBtn.innerHTML = "🌙";
}

// Toggle theme
toggleBtn.onclick = () => {
    isDark = !isDark;

    if (isDark) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
        toggleBtn.innerHTML = "☀️";
    } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
        toggleBtn.innerHTML = "🌙";
    }
};
