// ==========================================================
// صفحة المستوى: تقدّم الطالب في كل وحدة + الوحدة الحالية
// ==========================================================
import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

function paint(opened, current) {
    const rows = Array.from(document.querySelectorAll(".urow"));
    let all = 0, done = 0, cur = null;
    rows.forEach((row) => {
        const list = (row.dataset.lessons || "").split(",").filter(Boolean);
        const n = list.filter((p) => opened.has(p)).length;
        all += list.length; done += n;
        const bar = row.querySelector(".mini5 i");
        if (bar) bar.style.width = (list.length ? Math.round(n / list.length * 100) : 0) + "%";
        const cnt = row.querySelector(".u-done");
        if (cnt) cnt.textContent = n;
        row.classList.toggle("is-done", list.length > 0 && n === list.length);
        if (current && list.includes(current)) cur = row;
    });
    if (!cur) cur = rows.find((r) => !r.classList.contains("is-done")) || null;
    if (cur) cur.classList.add("is-current");
    const ring = document.getElementById("levelRing");
    const label = document.getElementById("levelDone");
    if (ring && all && done) ring.style.strokeDasharray = Math.round(done / all * 100) + " 100";
    if (label) label.textContent = done;
}

onAuthStateChanged(auth, async (user) => {
    if (!user) { paint(new Set(), null); return; }
    try {
        const snap = await getDoc(doc(db, "users", user.uid));
        const data = snap.exists() ? snap.data() : {};
        paint(new Set(data.opened || []), data.resume && data.resume.url);
    } catch (e) {
        console.error("level units error:", e);
        paint(new Set(), null);
    }
});
