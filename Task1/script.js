// ── Hamburger ──
const ham = document.getElementById("hamburger");
const menu = document.getElementById("mobileMenu");
ham.addEventListener("click", () => {
    ham.classList.toggle("open");
    menu.classList.toggle("open");
});
document.querySelectorAll(".mob-link").forEach((a) =>
    a.addEventListener("click", () => {
        ham.classList.remove("open");
        menu.classList.remove("open");
    }),
);

// ── Navbar shadow ──
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () =>
    navbar.classList.toggle("scrolled", window.scrollY > 20),
);

// ── Active nav on scroll (IntersectionObserver) ──
const sections = document.querySelectorAll("section[id]");
const allLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                allLinks.forEach((a) => {
                    a.classList.remove("active");
                    if (a.getAttribute("href") === "#" + id)
                        a.classList.add("active");
                });
            }
        });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
);

sections.forEach((s) => observer.observe(s));

// ── Pause gallery on hover ──
const row = document.getElementById("galleryRow");
if (row) {
    row.addEventListener(
        "mouseenter",
        () => (row.style.animationPlayState = "paused"),
    );
    row.addEventListener(
        "mouseleave",
        () => (row.style.animationPlayState = "running"),
    );
}