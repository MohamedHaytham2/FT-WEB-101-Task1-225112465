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

/* ---------- hero name: letter by letter ---------- */
const heroTitle = document.querySelector(".hero h1");

if (heroTitle && !reduceMotion) {
    const name = heroTitle.textContent.trim();
    const letters = [];
    let index = 0;

    heroTitle.setAttribute("aria-label", name);
    heroTitle.textContent = "";

    name.split(/\s+/).forEach(function (word, wordIndex, words) {
        const wordEl = document.createElement("span");
        wordEl.className = "word";
        wordEl.setAttribute("aria-hidden", "true");

        Array.from(word).forEach(function (character) {
            const letter = document.createElement("span");
            letter.className = "letter";
            letter.textContent = character;
            letter.style.animationDelay = (0.14 + index * 0.026).toFixed(3) + "s";
            wordEl.appendChild(letter);
            letters.push(letter);
            index += 1;
        });

        heroTitle.appendChild(wordEl);
        if (wordIndex < words.length - 1) {
            heroTitle.appendChild(document.createTextNode(" "));
        }
    });

    heroTitle.classList.add("is-split");

    requestAnimationFrame(function () {
        letters.forEach(function (letter) { letter.classList.add("is-in"); });
    });

    window.setTimeout(function () {
        letters.forEach(function (letter) { letter.classList.add("is-in"); });
    }, 2500);
}

/* ---------- soft parallax on the hero glow ---------- */
const heroHeader = document.querySelector(".site-header");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (heroHeader && !reduceMotion) {
    let frame = null;
    let headerBox = null;
    let targetX = 0;
    let targetY = 0;

    const paint = function () {
        heroHeader.style.setProperty("--glow-x", targetX.toFixed(2));
        heroHeader.style.setProperty("--glow-y", targetY.toFixed(2));
        frame = null;
    };

    if (finePointer) {
        heroHeader.addEventListener("pointerenter", function () {
            headerBox = heroHeader.getBoundingClientRect();
        });

        heroHeader.addEventListener("pointermove", function (event) {
            if (!headerBox) { headerBox = heroHeader.getBoundingClientRect(); }
            targetX = ((event.clientX - headerBox.left) / headerBox.width - 0.5) * 16;
            targetY = ((event.clientY - headerBox.top) / headerBox.height - 0.5) * 11;
            if (!frame) { frame = requestAnimationFrame(paint); }
        });

        heroHeader.addEventListener("pointerleave", function () {
            targetX = 0;
            targetY = 0;
            headerBox = null;
            if (!frame) { frame = requestAnimationFrame(paint); }
        });
    }

    let scrolling = false;
    window.addEventListener("scroll", function () {
        if (scrolling) { return; }
        scrolling = true;
        requestAnimationFrame(function () {
            const distance = Math.min(window.scrollY, 700);
            heroHeader.style.setProperty("--glow-scroll", (distance * 0.1).toFixed(1));
            scrolling = false;
        });
    }, { passive: true });
}
