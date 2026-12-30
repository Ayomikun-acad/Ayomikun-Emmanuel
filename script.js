// Ayomikun Emmanuel — say it with symbols.
// A natural greeting, with mathematical wishes woven in.

const WISHES = [
  ["∑", "may good things add up for you, term by term"],
  ["∏", "may your efforts multiply"],
  ["∫", "may peace be part of every day, not just the good ones"],
  ["√", "may every problem show you its root"],
  ["Δ", "may change always move you forward"],
  ["θ", "may you find the right angle on whatever you're facing"],
  ["λ", "may your wavelength attract good people"],
  ["π", "may your joy be a little irrational"],
  ["∞", "and may the good parts last"],
];

const OPENERS = [
  "Hello", "Hey", "Hi there", "Warm greetings", "Good to see you",
];

function greet(name) {
  const opener = OPENERS[name.length % OPENERS.length];
  const border = "∑ ∏ ∫ √ Δ θ λ π ∞ ".repeat(3).trim();
  return [
    border, "",
    `   ${opener}, ${name}! 👋`, "",
    "   Just wanted to say hello — and wish you well,",
    "   the mathematical way:", "",
    ...WISHES.map(([s, w]) => `   ${s}  ${w}.`), "",
    "   Take care, and keep going. You're doing better",
    "   than you think. ✨", "",
    "   — Olugbodi Ayomikun Emmanuel ", "", border,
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
