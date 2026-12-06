function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");

    const toggleBtn = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const themeLabel = document.getElementById("themeLabel");

    if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", String(isDark));
    }
    if (themeIcon) {
        themeIcon.textContent = isDark ? "☀️" : "🌙";
    }
    if (themeLabel) {
        themeLabel.textContent = isDark ? "라이트모드" : "다크모드";
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    try {
        localStorage.setItem("theme", nextTheme);
    } catch (e) {}
    applyTheme(nextTheme);

    if (window.DISQUS && typeof window.disqus_config === "function") {
        window.DISQUS.reset({
            reload: true,
            config: window.disqus_config
        });
    }
}

(function initTheme() {
    let savedTheme = null;
    try {
        savedTheme = localStorage.getItem("theme");
    } catch (e) {}
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(savedTheme || (prefersDark ? "dark" : "light"));
})();
