import "@landing/bricks/bricks.css";
import "@landing/story/kit.css";
import "@landing/story/story.css";
import "@landing/story/living.css";
import "@landing/story/precise.css";
import "@landing/story/stepout.css";
import "@landing/story/whole.css";
import "./style.css";
import "@landing/story/story.js";

const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const reveal = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add("is-in"); reveal.unobserve(e.target); }
}, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
$$(".k-reveal").forEach((el) => reveal.observe(el));

const figs = $$("#quote figure"), qdots = $$("#quote-dots button");
let qi = 0, qt;
function quote(i) {
  qi = (i + figs.length) % figs.length;
  figs.forEach((f, k) => f.classList.toggle("is-on", k === qi));
  qdots.forEach((d, k) => { d.classList.toggle("is-on", k === qi); d.setAttribute("aria-selected", String(k === qi)); });
}
function qplay() { clearInterval(qt); if (!quiet) qt = setInterval(() => quote(qi + 1), 5200); }
qdots.forEach((d, k) => d.addEventListener("click", () => { quote(k); qplay(); }));
qplay();

const track = $("#track");
const prev = $('[data-film="-1"]'), next = $('[data-film="1"]');
function filmState() {
  prev.disabled = track.scrollLeft < 8;
  next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
}
$$("[data-film]").forEach((b) => b.addEventListener("click", () => {
  const card = $(".k-card", track);
  track.scrollBy({ left: Number(b.dataset.film) * (card.offsetWidth + 22), behavior: quiet ? "auto" : "smooth" });
}));
track.addEventListener("scroll", filmState, { passive: true });
addEventListener("resize", filmState);
filmState();

const STOPS = [0, 50000, 150000, 500000, 2000000];
const TIERS = [[100000, 0.1], [250000, 0.05], [500000, 0.02], [1000000, 0.01], [Infinity, 0.002]];
const kr = (n) => `${Math.round(n).toLocaleString("da-DK")} kr.`;
function fromPos(p) {
  const seg = Math.min(3, Math.floor(p / 250)), t = (p - seg * 250) / 250;
  const v = STOPS[seg] + (STOPS[seg + 1] - STOPS[seg]) * t;
  const q = v < 50000 ? 500 : v < 150000 ? 1000 : v < 500000 ? 5000 : 25000;
  return Math.round(v / q) * q;
}
function shareOf(v) {
  let left = v, prevCap = 0, sum = 0;
  for (const [cap, rate] of TIERS) {
    const part = Math.max(0, Math.min(left, cap - prevCap));
    sum += part * rate;
    left -= part;
    prevCap = cap;
    if (left <= 0) break;
  }
  return sum;
}
const range = $("#range"), stepEls = $$("#steps .k-step");
function price() {
  const p = Number(range.value), v = fromPos(p), s = shareOf(v);
  $("#sales").textContent = kr(v);
  $("#keep").textContent = kr(v - s);
  $("#share").textContent = kr(s);
  $("#pct").textContent = v ? `${(s / v * 100).toLocaleString("da-DK", { maximumFractionDigits: 1 })} % af dit salg` : "Intet salg, intet at dele";
  range.style.setProperty("--fill", `${p / 10}%`);
  range.setAttribute("aria-valuetext", kr(v));
  const caps = [0, 100000, 250000, 500000, 1000000];
  stepEls.forEach((el, i) => el.classList.toggle("is-hit", v > caps[i]));
}
range.addEventListener("input", price);
price();

const dock = $("#dock");
let pastHero = false, atEnd = false;
const sync = () => dock.classList.toggle("is-on", pastHero && !atEnd);
new IntersectionObserver((es) => {
  const e = es[0];
  pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
  sync();
}).observe($(".k-hero .k-ctas"));
new IntersectionObserver((es) => { atEnd = es.some((e) => e.isIntersecting); sync(); }, { threshold: 0.05 }).observe($("#slut"));

const lightZones = new Map();
const lightObs = new IntersectionObserver((es) => {
  es.forEach((e) => lightZones.set(e.target, e.isIntersecting));
  document.documentElement.classList.toggle("is-light-nav", [...lightZones.values()].some(Boolean));
}, { rootMargin: "0px 0px -92% 0px" });
$$("[data-light]").forEach((el) => lightObs.observe(el));

$("#note [data-close]").addEventListener("click", () => $("#note").remove());
if (!quiet) document.documentElement.classList.add("k-smooth");
