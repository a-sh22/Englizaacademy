// ==========================================================
// تقدّم الطالب في كل مستوى (صفحة المستويات)
// ==========================================================
import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

const LEVELS = {
 "beginner": [
  "letters-part1.html",
  "letters-part2.html",
  "letters-part3.html",
  "compound-letters.html",
  "pronouns.html",
  "is-am-are-part1.html",
  "is-am-are-part2.html",
  "is-am-are-part3.html",
  "was-were-part1.html",
  "was-were-negative.html",
  "was-were-questions.html",
  "Beginner-practice.html",
  "adjectives-part1.html",
  "demonstratives-part1.html",
  "demonstratives-part2.html",
  "family-members-part1.html",
  "numbers-part1.html",
  "numbers-part2.html",
  "numbers-part3.html",
  "question-words.html",
  "places.html",
  "things.html",
  "colours.html",
  "time-words.html",
  "last-lesson.html",
  "have-has-part1.html",
  "have-has-part2.html",
  "have-has-part3.html",
  "had-part1.html",
  "had-part2.html",
  "had-part3.html",
  "week-days.html",
  "adjectives-part2.html",
  "very-so.html",
  "day-parts.html",
  "let's-practice.html",
  "conversation-part1.html",
  "conversation-part2.html",
  "reading-part1.html",
  "comparing.html",
  "conversation-part3.html",
  "adjectives-part3.html",
  "house-parts.html",
  "jobs.html"
 ],
 "pre": [
  "verbs.html",
  "regular-verbs.html",
  "Irregular-verbs.html",
  "present-simple1.html",
  "present-simple2.html",
  "present-simple3.html",
  "present-practice.html",
  "present-qw.html",
  "frequency-words.html",
  "present-continuous.html",
  "continuous2.html",
  "continuous3.html",
  "practice2.html",
  "different-words.html",
  "Countable1.html",
  "countable2.html",
  "articles-part1.html",
  "articles-part2.html",
  "a-an-practice.html",
  "how-many.html",
  "some-afew.html",
  "in-on.html",
  "in-on2.html",
  "in-on3.html",
  "in-on-reading.html",
  "past-simple.html",
  "past-simple2.html",
  "past-simple3.html",
  "practice1.html",
  "past-continuous1.html",
  "past-continuous2.html",
  "past-continuous3.html",
  "past-continuous-practice.html",
  "past-simple-wh.html",
  "should.html",
  "good-well.html",
  "adverbs.html",
  "reading-adverbs.html",
  "months.html",
  "read-days1.html",
  "read-days2.html",
  "years.html",
  "read-time.html",
  "reading1.html",
  "reading2.html",
  "which-any.html"
 ],
 "intermediate": [
  "verb-ing.html",
  "sequencing1.html",
  "sequencing2.html",
  "sequencing-practice.html",
  "future1.html",
  "future2.html",
  "future3.html",
  "future-simple-practice.html",
  "will-going.html",
  "can.html",
  "comparing-part1.html",
  "comparing-part2.html",
  "to-that.html",
  "wait.html",
  "of-and-s.html",
  "of-s-practice.html",
  "forever.html",
  "ago-before.html",
  "left.html",
  "present-perfect1.html",
  "present-perfect2.html",
  "present-perfect-practice.html",
  "already.html",
  "relative-words1.html",
  "relative-words2.html",
  "look-after.html",
  "care-for.html",
  "spend.html",
  "if-part1.html",
  "if-part2.html",
  "if-part3.html",
  "if-part4.html",
  "present-perfect-continuous1.html",
  "Present-Perfect-Continuous2.html",
  "present-perfect-continuous-practice.html",
  "with.html"
 ],
 "upper": [
  "b2-past-perfect.html",
  "b2-past-perfect-continuous.html",
  "b2-u1-practice.html",
  "b2-used-to.html",
  "b2-phrasal-verbs-1.html",
  "b2-future-continuous-perfect.html",
  "b2-u2-practice-future.html",
  "b2-passive-1.html",
  "b2-passive-2.html",
  "b2-u2-practice-passive.html",
  "b2-collocations.html",
  "b2-reported-speech-1.html",
  "b2-reported-speech-2.html",
  "b2-u3-practice-reported.html",
  "b2-third-conditional.html",
  "b2-wish-if-only.html",
  "b2-u3-practice-conditionals.html",
  "b2-past-deduction.html",
  "b2-linking-words.html",
  "b2-work-study-vocabulary.html",
  "b2-phrasal-verbs-2.html",
  "b2-formal-email.html"
 ],
 "advanced": [
  "c1-cleft-sentences.html",
  "c1-inversion.html",
  "c1-u1-practice.html",
  "c1-idioms-1.html",
  "c1-reporting-passive.html",
  "c1-have-something-done.html",
  "c1-u2-practice.html",
  "c1-formal-informal.html",
  "c1-should-have-needn-t-have.html",
  "c1-participle-clauses.html",
  "c1-u3-practice.html",
  "c1-idioms-2.html",
  "c1-hedging.html",
  "c1-discourse-markers.html",
  "c1-opinion-essay.html",
  "c1-discussion.html"
 ]
};
const IDS = { beginner: "beginnerLevel", pre: "preLevel", intermediate: "intermediateLevel", upper: "upperLevel", advanced: "advancedLevel" };

const NAMES = { beginner: "Beginner", preIntermediate: "Pre-Intermediate", intermediate: "Intermediate", upper: "Upper-Intermediate", advanced: "Advanced" };

onAuthStateChanged(auth, async (user) => {
    if (!user) return;
    try {
        const snap = await getDoc(doc(db, "users", user.uid));
        if (!snap.exists()) return;
        const data = snap.data();
        const opened = new Set(data.opened || []);
        let all = 0, done = 0;
        Object.entries(LEVELS).forEach(([key, list]) => {
            const n = list.filter((p) => opened.has(p)).length;
            all += list.length; done += n;
            const card = document.getElementById(IDS[key]);
            if (!card) return;
            const bar = card.querySelector(".mini5 i");
            const label = card.querySelector(".lv-done");
            if (bar) bar.style.width = Math.round(n / list.length * 100) + "%";
            if (label) label.textContent = n;
        });
        // مستوى قبل المستوى الحالي وما فتح الطالب دروسه = تجاوزه باختبار تحديد المستوى
        const ORDER = ["beginner", "pre", "intermediate", "upper", "advanced"];
        const RANK = { beginner: 0, preIntermediate: 1, intermediate: 2, upper: 3, advanced: 4 };
        const curRank = RANK[data.currentLevel] ?? 0;
        ORDER.forEach((key, i) => {
            if (i >= curRank) return;
            const list = LEVELS[key];
            if (list.some((p) => opened.has(p))) return;
            const card = document.getElementById(IDS[key]);
            if (!card) return;
            const badge = card.querySelector(".completed-badge");
            if (badge) badge.textContent = "تجاوزته";
            card.querySelectorAll(".mini5, .meta5").forEach((el) => { el.style.display = "none"; });
        });
        const pct = all ? Math.round(done / all * 100) : 0;
        const ring = document.getElementById("allRing");
        const pctEl = document.getElementById("allPct");
        const heroLevel = document.getElementById("heroLevel");
        const heroSub = document.getElementById("heroSub");
        if (ring && pct) ring.style.strokeDasharray = pct + " 100";
        if (pctEl) pctEl.textContent = pct + "%";
        if (heroLevel) heroLevel.textContent = NAMES[data.currentLevel] || "Beginner";
        if (heroSub) heroSub.textContent = "مستواك الحالي · " + done + " من " + all + " درس";
    } catch (e) {
        console.error("level progress error:", e);
    }
});
