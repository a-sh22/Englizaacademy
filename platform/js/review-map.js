// خريطة مراحل المراجعة: تبرز المرحلة اللي يقرأها الطالب الحين
const dots = Array.from(document.querySelectorAll(".stage-map .sm-dot"));
const links = Array.from(document.querySelectorAll(".stage-map .sm-link"));
const stages = dots.map((d) => document.querySelector(d.getAttribute("href")));
function update() {
    let cur = 0;
    stages.forEach((s, i) => { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.5) cur = i; });
    dots.forEach((d, i) => { d.classList.toggle("is-past", i < cur); d.classList.toggle("is-now", i === cur); });
    links.forEach((l, i) => l.classList.toggle("is-past", i < cur));
}
window.addEventListener("scroll", update, { passive: true });
update();
