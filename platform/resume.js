// ==========================================================
// "كمّل من حيث وقفت" — يحفظ آخر صفحة درس فتحها الطالب
// الاستخدام: <body data-resume-title="Had · Part One" data-resume-meta="Beginner · Unit 3">
// ثم: <script type="module" src="js/resume.js"></script>
// ==========================================================
import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";
import { doc, updateDoc, arrayUnion } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {
    if (!user) return;
    const b = document.body.dataset;
    const page = location.pathname.split("/").pop() || "";
    if (!page) return;
    try {
        await updateDoc(doc(db, "users", user.uid), {
            resume: {
                url: page,
                title: b.resumeTitle || document.title,
                meta: b.resumeMeta || "",
                at: Date.now()
            },
            opened: arrayUnion(page)
        });
    } catch (e) {
        console.error("resume save error:", e);
    }
});
