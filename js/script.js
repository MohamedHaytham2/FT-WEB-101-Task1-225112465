const themeButton = document.getElementById("theme-button");
const themeLabel = themeButton.querySelector(".theme-label");
const STORAGE_KEY = "ft-web-101-theme";

function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    themeButton.setAttribute("aria-pressed", String(isDark));
    if (themeLabel) {
        themeLabel.textContent = isDark ? "Switch to light mode" : "Switch to dark mode";
    }
}

const saved = localStorage.getItem(STORAGE_KEY);
if (saved === "dark" || (saved === null && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    applyTheme(true);
}

themeButton.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("dark");
    applyTheme(isDark);
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
});

const form = document.querySelector("form");
const note = document.getElementById("form-note");
const fields = form ? Array.from(form.querySelectorAll("input")) : [];

fields.forEach(function (field) {
    field.addEventListener("input", function () {
        field.classList.remove("is-invalid");
    });
});

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let firstInvalid = null;
        fields.forEach(function (field) {
            const value = field.value.trim();
            const looksLikeEmail = field.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            const valid = value.length > 0 && looksLikeEmail;
            field.classList.toggle("is-invalid", !valid);
            if (!valid && !firstInvalid) {
                firstInvalid = field;
            }
        });

        if (firstInvalid) {
            note.textContent = "Please fill in your name and a valid email address.";
            firstInvalid.focus();
            return;
        }

        note.textContent = "Thanks! Your message is ready to send.";
        form.reset();
    });
}

/* ---------- scroll reveal ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
    const targets = Array.from(document.querySelectorAll(".about, .section-heading, .card, .contact"));

    targets.forEach(function (el) { el.classList.add("reveal"); });

    document.querySelectorAll(".cards .card").forEach(function (el, index) {
        el.style.setProperty("--reveal-delay", (index * 110) + "ms");
    });

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

    targets.forEach(function (el) { observer.observe(el); });
}
