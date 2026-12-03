// ==========================================================
// تقدّم الطالب داخل الوحدة: يعلّم الدروس اللي فتحها ويبرز آخر درس
// ==========================================================
import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {
    if (!user) return;
    try {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (!snap.exists()) return;
        const data = snap.data();
        const opened = new Set(data.opened || []);
        const current = data.resume && data.resume.url;
        const rows = document.querySelectorAll(".lesson-row:not(.is-boss)");
        let done = 0;
        rows.forEach((row) => {
            const href = row.getAttribute("href");
            if (opened.has(href)) { row.classList.add("is-done"); done++; }
            if (href === current) row.classList.add("is-current");
        });
        // ما فيه درس حالي في هذي الوحدة: نبرز أول درس ما فتحه الطالب
        if (!document.querySelector(".lesson-row.is-current")) {
            const next = Array.from(rows).find((r) => !r.classList.contains("is-done"));
            if (next) next.classList.add("is-current");
        }
        const bar = document.getElementById("unitProgress");
        const label = document.getElementById("unitProgressLabel");
        if (bar && rows.length) bar.style.width = Math.round(done / rows.length * 100) + "%";
        if (label) label.textContent = done + " / " + rows.length;
    } catch (e) {
        console.error("unit progress error:", e);
    }
});
