// Mikun — the Manuel greeting, interactive edition.
// 2027 is derived, never declared: 45² + 2.

const WISHES = [
  ["∑", "May your blessings add up, term by term."],
  ["∏", "May your successes multiply beyond expectation."],
  ["∫", "May joy be integrated into every single day."],
  ["√", "May every problem reveal its root solution."],
  ["Δ", "May every change move you in a positive direction."],
  ["θ", "May you always find the right angle on life."],
  ["λ", "May your wavelength attract good people and great ideas."],
  ["π", "May your happiness be irrationally abundant..."],
  ["∞", "...and may it last infinitely."],
];

function greet(name) {
  const year = 45 ** 2 + 2;
  const border = "∑ ∏ ∫ √ Δ θ λ π ∞ ".repeat(3).trim();
  return [
    border, "",
    `        ✨  HAPPY NEW YEAR ${year}, ${name}!  ✨`, "",
    "   lim  (worries)  →  0", `   t→${year}`, "",
    "   lim  (joy + success + good health)  →  ∞", `   t→${year}`, "",
    ...WISHES.map(([s, w]) => `   ${s}  ${w}`), "",
    `   ${year} = 45² + 2, and π ≈ ${Math.PI.toFixed(5)} —`,
    "   may your year be well-rounded, too. 🎉", "",
    "   With love, from Mikun", "   (Ayomikun Emmanuel)", "", border,
  ].join("\n");
}

document.getElementById("greet-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("greet-name").value.trim() || "friend";
  document.getElementById("greet-output").textContent = greet(name);
});

// Scroll reveal
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
