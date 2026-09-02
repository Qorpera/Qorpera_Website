/* The 2026-09-02 polish pass: the job picker and the FAQ, which give the page
 * a narrative between the product shell and the pricing table. The shapes
 * borrow from the Grok Bot page, the material is V24's own: the approved
 * avatars at scale, the product's warm greys, the Danish deadpan voice.
 * Nothing here animates work completing. The three "Sådan virker det" scenes
 * that used to open this file were dropped on Jonas's word, and the agents
 * took their place in the page order. */

import { CaretDown, Check } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Character } from "./characters/Character.jsx";

/* Reveal once on entry. The doctrine is "fires once": a section fades and
 * lifts into place the first time it is scrolled to, then holds still. Under
 * reduced motion, or without IntersectionObserver, everything is simply shown. */
export function useReveal() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-reveal]"));
    if (targets.length === 0) return undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
      return undefined;
    }
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        seen.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    targets.forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
}

/* -------------------------------------------------------------------------
   JOBS — give each agent a job. One picker, one agent at scale, three example
   tasks. Names and roles are the V24 roster; the descriptions stay in the
   register of drafts and follow-ups, never finished outcomes.
   ------------------------------------------------------------------------- */

const JOBS = [
  {
    id: "rocket",
    name: "Projektleder",
    summary: "Samler arbejdet. Holder styr på, hvem der gør hvad, og hvad der er næste skridt — så du ikke behøver at følge hver samtale.",
    tasks: ["Deler en stor opgave op til de andre agenter", "Følger op, når noget går i stå", "Skriver ugens status, klar til dig mandag morgen"],
  },
  {
    id: "flame",
    name: "Markedsanalytiker",
    summary: "Læser markedet, før I beslutter noget. Sammenligner signaler og samler dem til en kort liste, du kan handle på.",
    tasks: ["Kortlægger konkurrenter og priser", "Finder de kunder, der mærker problemet mest", "Leverer et regneark, ikke en mening"],
  },
  {
    id: "acorn",
    name: "Bogholder",
    summary: "Holder styr på bilag og tal. Bogfører løbende, så du altid kan se, hvad der går ind og ud — i stedet for at samle det hele til sidst.",
    tasks: ["Bogfører bilag, når de kommer ind", "Sender fakturaer og følger op på dem, der mangler", "Gør momsen klar før fristen"],
  },
  {
    id: "planet",
    name: "Marketingansvarlig",
    summary: "Holder lanceringen klar. Planlægger, hvad der skal ud, hvornår og hvor — og holder resten af holdet orienteret.",
    tasks: ["Lanceringsplan med datoer og ansvar", "Opslag og annoncer klar til gennemsyn", "Opsamling på, hvad der virkede"],
  },
  {
    id: "heart",
    name: "Kundeansvarlig",
    summary: "Lytter til kunderne og gør det til næste skridt for holdet. Ingen henvendelse bliver liggende.",
    tasks: ["Samler tilbagemeldinger ét sted", "Udkast til svar på henvendelser", "Siger til, når en kunde bliver stille"],
  },
  {
    id: "ghost",
    name: "Webudvikler",
    summary: "Bygger prototypen og holder den klar til gennemgang. Retter det, testen fandt, før du når at spørge.",
    tasks: ["Landingsside ud fra en kort beskrivelse", "Prototype til den første kunde", "Retter fejl og viser dig ændringen"],
  },
];

export function Jobs() {
  const [selected, setSelected] = useState(JOBS[0].id);
  const job = JOBS.find((item) => item.id === selected) ?? JOBS[0];
  return (
    <section className="jobs p-section" id="jobs" aria-labelledby="jobs-title">
      <div className="section-inner">
        <div className="p-head" data-reveal="">
          <p className="p-eyebrow">Agenter</p>
          <h2 id="jobs-title">Giv hver agent et job.</h2>
          <p>Start med én. Tilføj flere, når arbejdet vokser. Hver agent har sin egen tråd, sin egen computer og et ansvar, du kan læse.</p>
        </div>
        <div className="jobs__chips" role="tablist" aria-label="Vælg en agent" data-reveal="">
          {JOBS.map((item) => (
            <button
              type="button"
              role="tab"
              key={item.id}
              className="chip"
              aria-selected={item.id === selected}
              aria-controls="jobs-panel"
              onClick={() => setSelected(item.id)}
            >
              <Character figure={item.id} size={26} state="still" />
              {item.name}
            </button>
          ))}
        </div>
        <div className="jobs__panel" id="jobs-panel" role="tabpanel" key={job.id}>
          <div className="jobs__figure">
            <Character figure={job.id} size={320} state="working" interactive enter label={job.name} />
          </div>
          <div className="jobs__copy">
            <h3>{job.name}</h3>
            <p>{job.summary}</p>
            <span className="jobs__label">Eksempler på opgaver</span>
            <ul className="jobs__tasks">
              {job.tasks.map((task) => (
                <li key={task}><Check size={15} weight="bold" aria-hidden="true" /><span>{task}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------
   FAQ — the six questions a Danish founder asks before downloading anything.
   Every answer restates something the page already claims; nothing new is
   promised here.
   ------------------------------------------------------------------------- */

const FAQ = [
  {
    q: "Hvad er forskellen på Qorpera og en chatbot?",
    a: "En chatbot svarer. En agent i Qorpera har sin egen computer, logger ind i jeres programmer og kommer tilbage med færdigt arbejde som udkast. Flere agenter arbejder samtidig — også når din egen computer er slukket.",
  },
  {
    q: "Skal jeg vide, hvordan man starter et selskab?",
    a: "Nej. Beskriv forretningen med én sætning. Co-Founder fordeler arbejdet i afdelinger og agenter, og du følger med i ét arbejdsrum.",
  },
  {
    q: "Hvem bestemmer?",
    a: "Du gør. Agenter arbejder i udkast, og du ser arbejdet, før det forlader virksomheden. Du kan rette, godkende eller sende det tilbage.",
  },
  {
    q: "Hvor kører agenterne, og hvor ligger min virksomhed?",
    a: "På maskiner i Danmark. Hele virksomheden ligger i én delt fil i skyen, og kun de mennesker, du har inviteret, kan åbne den.",
  },
  {
    q: "Hvad koster det?",
    a: "Du betaler for computertimer, ikke per agent. Alle planer kan prøves gratis uden betalingskort, og der er ingen binding. Priserne er ekskl. moms.",
  },
  {
    q: "Hvilken computer skal jeg bruge?",
    a: "Qorpera er et program til Mac med Apple Silicon. Arbejdsrummet kan du også følge fra mobilen, og agenterne arbejder videre, når din computer er lukket.",
  },
];

export function Faq() {
  return (
    <section className="faq p-section" id="faq" aria-labelledby="faq-title">
      <div className="section-inner">
        <div className="p-head" data-reveal="">
          <p className="p-eyebrow">Spørgsmål</p>
          <h2 id="faq-title">Det, folk spørger om først.</h2>
        </div>
        <div className="faq__list" data-reveal="">
          {FAQ.map((item) => (
            <details className="faq__item" key={item.q}>
              <summary>
                <span>{item.q}</span>
                <CaretDown size={18} aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
