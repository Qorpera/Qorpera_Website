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

const live = $("[data-live]"), frame = $("iframe", live);
let liveMode = "";
new ResizeObserver(() => {
  const w = live.clientWidth, mode = w < 640 ? "phone" : "desk";
  const [dw, dh] = mode === "phone" ? [390, 760] : [1440, 860];
  const k = w / dw;
  frame.style.width = `${dw}px`;
  frame.style.height = `${dh}px`;
  frame.style.transform = `scale(${k})`;
  live.style.height = `${dh * k}px`;
  if (liveMode && mode !== liveMode) frame.src = frame.src;
  liveMode = mode;
}).observe(live);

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
