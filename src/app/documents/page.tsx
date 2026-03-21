import type { Metadata } from "next";
import { P, H2, Note } from "./docs-primitives";
import { QorperaLogo } from "@/components/qorpera-logo";

export const metadata: Metadata = {
  title: "Dokumentation — Platformoverblik",
  description:
    "Forstå hvordan Qorpera forbinder jeres værktøjer, opbygger en vidensgraf, detekterer situationer og optjener AI-autonomi gennem tillidsgradienten.",
};

export default function DocsOverviewPage() {
  return (
    <>
      {/* Header */}
      <div className="mb-10 flex items-start justify-between gap-8">
        <div className="min-w-0">
          <p className="mb-1 font-sans text-[12px] font-medium text-[var(--ink-muted)]">
            Qorpera Platformen &rsaquo; Overblik
          </p>
          <h1 className="font-sans text-[32px] font-bold leading-[1.2] tracking-[-0.5px] text-[var(--ink)]">
            Platformoverblik
          </h1>
        </div>
        <div className="hidden shrink-0 sm:block">
          <QorperaLogo width={100} height={100} className="text-[var(--ink)]" />
        </div>
      </div>

      <P>
        Qorpera bygger en digital tvilling af din virksomhed ved at forbinde jeres eksisterende
        v&aelig;rkt&oslash;jer, forst&aring; jeres organisationsstruktur og overv&aring;ge driften p&aring;
        tv&aelig;rs af systemer.
      </P>

      <Note>
        Denne dokumentation er rettet mod danske SMB-ledere der vil forst&aring; hvordan platformen
        fungerer, inden de forbinder deres v&aelig;rkt&oslash;jer.
      </Note>

      {/* ── 1. Hovedkomponenter ── */}
      <H2 id="hovedkomponenter">Hovedkomponenter</H2>
      <div className="mt-4 space-y-3">
        {[
          { title: "Organisationskortet", desc: "Jeres afdelinger, medarbejdere og dokumenter. I bygger skelettet, AI'en fylder det med operationel data." },
          { title: "Integrationer", desc: "Forbindelser til jeres CRM, bogf\u00f8ring, e-mail, kalender og kommunikation. Data flyder l\u00f8bende ind." },
          { title: "Situationsdetektering", desc: "AI'en overv\u00e5ger signaler p\u00e5 tv\u00e6rs af systemer og opdager m\u00f8nstre der kr\u00e6ver handling." },
          { title: "R\u00e5dgiveren", desc: "En samtaleflade til alt hvad Qorpera ved om jeres virksomhed. Stil sp\u00f8rgsm\u00e5l, f\u00e5 svar med kildeangivelse." },
          { title: "Tillidsgradienten", desc: "AI'en starter med at observere. Efterh\u00e5nden som den beviser sin pr\u00e6cision, kan I gradvist give den mere ansvar." },
        ].map((c) => (
          <div key={c.title} className="rounded-lg border border-[var(--border)] bg-white px-4 py-3">
            <span className="font-sans text-sm font-semibold text-[var(--ink)]">{c.title}</span>
            <span className="text-[var(--ink-muted)]"> &mdash; </span>
            <span className="text-sm text-[var(--ink-soft)]">{c.desc}</span>
          </div>
        ))}
      </div>

      {/* ── 2. Dataflow ── */}
      <H2 id="dataflow">S&aring;dan flyder jeres data</H2>
      <div className="mt-4 space-y-6">
        <div>
          <h3 className="font-sans text-base font-semibold text-[var(--ink)]">Trin 1: Indsamling</h3>
          <P>
            N&aring;r I forbinder et v&aelig;rkt&oslash;j (f.eks. HubSpot), synkroniserer Qorpera data
            p&aring; en fast tidsplan. Kontakter, deals, fakturaer, e-mails og beskeder omdannes til
            entiteter i jeres vidensgraf. Synkronisering k&oslash;rer automatisk &mdash; nye data
            opdateres l&oslash;bende.
          </P>
        </div>
        <div>
          <h3 className="font-sans text-base font-semibold text-[var(--ink)]">Trin 2: Sammenfletning</h3>
          <P>
            Den samme kunde kan eksistere i HubSpot, Stripe og Gmail. Qorpera fletter automatisk
            records p&aring; tv&aelig;rs af systemer til &eacute;n samlet entitet med al information
            fra alle kilder. I ser det fulde billede &mdash; ikke fragmenter fra hvert enkelt system.
          </P>
        </div>
        <div>
          <h3 className="font-sans text-base font-semibold text-[var(--ink)]">Trin 3: Kontekstopbygning</h3>
          <P>
            Hver entitet beriges med relationer, historik og signaler. N&aring;r AI&apos;en skal
            vurdere en situation, samler den al relevant kontekst fra videngrafen &mdash; ikke bare
            data fra &eacute;t v&aelig;rkt&oslash;j, men det samlede billede.
          </P>
        </div>
      </div>
      <Note>
        Qorpera importerer kun metadata og n&oslash;dvendigt indhold (emnelinjer, statusser,
        bel&oslash;b, tidsstempler). R&aring;data forbliver i jeres eksisterende systemer.
      </Note>

      {/* ── 3. Integrationer ── */}
      <H2 id="integrationer">Integrationer</H2>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Personlige integrationer (pr. medarbejder)</h3>
      <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {[
          { name: "Gmail", desc: "e-mails, tr\u00e5de, kontakter" },
          { name: "Google Calendar", desc: "begivenheder, m\u00f8deinvitationer" },
          { name: "Google Drive", desc: "dokumenter, regneark" },
          { name: "Microsoft 365", desc: "Outlook, OneDrive, Teams, Excel" },
        ].map((i) => (
          <div key={i.name} className="rounded-md border border-[var(--border)] bg-white px-3 py-2 text-sm">
            <span className="font-semibold text-[var(--ink)]">{i.name}</span>
            <span className="text-[var(--ink-muted)]"> &mdash; {i.desc}</span>
          </div>
        ))}
      </div>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Virksomhedsintegrationer (delt)</h3>
      <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {[
          { name: "HubSpot", desc: "kontakter, virksomheder, deals, aktiviteter" },
          { name: "Pipedrive", desc: "kontakter, virksomheder, deals, noter" },
          { name: "Salesforce", desc: "kontakter, deals, sager, opgaver" },
          { name: "Stripe", desc: "kunder, betalinger, fakturaer, abonnementer" },
          { name: "e-conomic (Visma)", desc: "fakturaer, kunder, betalinger" },
          { name: "Slack", desc: "beskeder, kanaler, tr\u00e5de" },
          { name: "Intercom", desc: "samtaler, kontakter, virksomheder" },
          { name: "Zendesk", desc: "tickets, brugere, organisationer" },
          { name: "Google Ads", desc: "kampagner, annoncegrupper, metrics" },
          { name: "Meta Ads", desc: "kampagner, annonces\u00e6t, metrics" },
          { name: "LinkedIn", desc: "virksomhedsside, opslag, interaktioner" },
          { name: "Shopify", desc: "ordrer, kunder, produkter" },
          { name: "Google Sheets", desc: "regnearkdata" },
        ].map((i) => (
          <div key={i.name} className="rounded-md border border-[var(--border)] bg-white px-3 py-2 text-sm">
            <span className="font-semibold text-[var(--ink)]">{i.name}</span>
            <span className="text-[var(--ink-muted)]"> &mdash; {i.desc}</span>
          </div>
        ))}
      </div>

      <P>
        <strong>Skriveadgang:</strong> Nogle integrationer underst&oslash;tter handlinger &mdash; f.eks. at
        sende en e-mail, opdatere en deal-status eller oprette en opgave. Skriveadgang er en separat
        tilladelse I aktiverer pr. integration. AI&apos;en kan ikke skrive til jeres systemer medmindre
        I eksplicit aktiverer det.
      </P>
      <P>
        <strong>Kommende:</strong> Asana, monday.com og yderligere regnskabssystemer er planlagt.
      </P>

      {/* ── 4. Situationsdetektering ── */}
      <H2 id="situationsdetektering">Situationsdetektering</H2>
      <P>
        En situation er ikke en enkelt notifikation. Det er et m&oslash;nster sammensat af signaler
        fra flere systemer.
      </P>
      <P>
        <strong>Eksempel:</strong> En faktura der er 14 dage forfalden (Stripe) + to p&aring;mindelser
        uden svar (Gmail) + en fornyelse om 60 dage (HubSpot) = &eacute;n situation med tre signaler
        der tilsammen viser risikoen.
      </P>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">To detekteringsmetoder</h3>
      <P>
        <strong>Regelbaseret overv&aring;gning:</strong> K&oslash;rer p&aring; en tidsplan. Scanner
        entitetsdata for foruddefinerede m&oslash;nstre &mdash; forfaldne fakturaer, stagnerende deals,
        manglende opf&oslash;lgninger. Systemet leverer standardregler; I kan tilpasse og tilf&oslash;je egne.
      </P>
      <P>
        <strong>Indholdsbaseret detektering:</strong> Evaluerer indkommende e-mails, beskeder og
        dokumenter i realtid. AI&apos;en vurderer om indholdet kr&aelig;ver handling &mdash; en utilfreds
        kunde, en hasteanmodning, en glemt deadline.
      </P>
      <P>
        Hver situation tildeles automatisk den relevante afdeling og medarbejder baseret p&aring;
        organisationskortet. Medarbejdere ser kun situationer der vedr&oslash;rer dem.
      </P>

      {/* ── 5. AI-ræsonnering ── */}
      <H2 id="ai-raesonnering">AI-r&aelig;sonnering og forslag</H2>
      <P>
        N&aring;r en situation detekteres, bygger AI&apos;en en handlingsplan.
      </P>
      <P>
        <strong>Lukket r&aelig;sonnering:</strong> AI&apos;en arbejder udelukkende ud fra data den kan
        hente fra jeres vidensgraf. Den g&aelig;tter ikke. Hvis den ikke kan begrunde en handling med
        konkret evidens fra jeres systemer, markerer den det som manglende kontekst &mdash; i stedet for
        at improvisere.
      </P>
      <P>
        <strong>Handlingsplaner:</strong> Hver handling beskrives som en plan med &eacute;t eller flere
        trin. Komplekse situationer kan have flere trin &mdash; f.eks.: (1) tjek betalingsstatus,
        (2) send personlig opf&oslash;lgning, (3) opdat&eacute;r CRM-status.
      </P>
      <P>
        <strong>Hvad I ser:</strong> For hvert forslag viser Qorpera: hvilke signaler der udl&oslash;ste
        situationen, fra hvilke systemer, hvad AI&apos;en anbefaler og hvorfor. I kan godkende, redigere
        eller afvise. Hver beslutning tr&aelig;ner AI&apos;en.
      </P>
      <P>
        <strong>Politikker (governance):</strong> I definerer regler der altid g&aelig;lder &mdash;
        uanset AI&apos;ens autonominiveau. Tre typer: TILLAD, AFVIS, KR&AElig;V GODKENDELSE. Regler
        scopet til afdelinger og handlingstyper. AI&apos;en evaluerer politikker <em>f&oslash;r</em> den
        foresl&aring;r &mdash; ikke efter.
      </P>

      {/* ── 6. Tillidsgradienten ── */}
      <H2 id="tillidsgradienten">Tillidsgradienten</H2>
      <P>
        AI&apos;en starter med nul autonomi og optjener tillid over tid &mdash; &eacute;n opgavetype
        ad gangen.
      </P>
      <div className="mt-4 space-y-4">
        {[
          { level: "Observ\u00e9r (uge 1+)", desc: "AI'en overv\u00e5ger og viser jer hvad der sker. Alle situationer kr\u00e6ver jeres handling. I ser pr\u00e6cis hvad AI'en ville have gjort, men den g\u00f8r intet." },
          { level: "Foresl\u00e5 (uge 2\u20134+)", desc: "AI'en anbefaler konkrete handlinger. I godkender, redigerer eller afviser. Hvert svar l\u00e6rer AI'en hvad I vil have." },
          { level: "Handl (m\u00e5ned 2+)", desc: "N\u00e5r AI'ens forslagsaccuracy n\u00e5r jeres t\u00e6rskelv\u00e6rdi for en given opgavetype, kan I give den lov til at handle autonomt. I s\u00e6tter t\u00e6rsklerne. I kan tilbagetr\u00e6kke autonomi \u00f8jeblikkeligt." },
        ].map((t) => (
          <div key={t.level} className="rounded-lg border border-[var(--border)] bg-white px-4 py-3">
            <div className="font-sans text-sm font-semibold text-[var(--accent)]">{t.level}</div>
            <p className="mt-1 text-sm text-[var(--ink-soft)]">{t.desc}</p>
          </div>
        ))}
      </div>
      <Note>
        Autonomi tildeles pr. opgavetype, ikke globalt. Afvisninger nulstiller optjent tillid
        &oslash;jeblikkeligt. Forfremmelse sker aldrig automatisk &mdash; systemet foresl&aring;r, I
        bekr&aelig;fter.
      </Note>

      {/* ── 7. Sikkerhed ── */}
      <H2 id="sikkerhed">Sikkerhed og databeskyttelse</H2>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Datah&aring;ndtering</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-soft)]">
        <li>&bull; Alle data lagres i EU (PostgreSQL via Neon, EU-region)</li>
        <li>&bull; OAuth-tokens krypteres med AES-256-GCM og dekrypteres kun i det &oslash;jeblik de bruges</li>
        <li>&bull; Ingen legitimationsoplysninger lagres i klartekst</li>
        <li>&bull; AI&apos;en bruger jeres personlige OAuth-tokens &mdash; den handler p&aring; jeres vegne, ikke via en delt konto</li>
      </ul>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">AI-behandling</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-soft)]">
        <li>&bull; AI-r&aelig;sonnering sker via OpenAI og Anthropics enterprise API&apos;er, som ikke tr&aelig;ner p&aring; kundedata</li>
        <li>&bull; Jeres virksomhedsdata bruges aldrig til at tr&aelig;ne AI-modeller</li>
        <li>&bull; Lukket r&aelig;sonnering betyder at AI&apos;en kun ser den kontekst den f&aring;r fra jeres vidensgraf</li>
      </ul>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">Adgangskontrol</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-soft)]">
        <li>&bull; Medarbejdere ser kun situationer og data der er scopet til deres afdeling</li>
        <li>&bull; Admin-roller kontrollerer hvem der kan forbinde v&aelig;rkt&oslash;jer og &aelig;ndre politikker</li>
        <li>&bull; Alle AI-handlinger logges med fuld revisionsspor</li>
      </ul>

      <h3 className="mt-6 font-sans text-base font-semibold text-[var(--ink)]">GDPR</h3>
      <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-soft)]">
        <li>&bull; I ejer jeres data. Sletning af forbindelser fjerner den tilh&oslash;rende synkroniserede data.</li>
        <li>&bull; Dataminimering: vi synkroniserer kun operationelt relevante felter</li>
        <li>&bull; Ret til indsigt og sletning underst&oslash;ttes</li>
      </ul>

      {/* ── 8. Vidensopbygning ── */}
      <H2 id="vidensopbygning">Operationel vidensopbygning</H2>
      <P>
        Qorpera l&aelig;rer fra hver eneste beslutning i jeres organisation.
      </P>
      <P>
        <strong>Personlig AI:</strong> Hver medarbejder f&aring;r en personlig AI-assistent der starter
        med at observere. Den l&aelig;rer medarbejderens m&oslash;nstre, pr&aelig;ferencer og
        beslutningshistorik. Ny medarbejder? Deres AI starter ikke fra nul &mdash; afdelingens
        videnbase bliver automatisk gjort tilg&aelig;ngelig.
      </P>
      <P>
        <strong>Afdelings-AI:</strong> Hver afdeling har en AI der organiserer den samlede viden &mdash;
        fra individuelle indsigter til afdelingsd&aelig;kkende playbooks. Den foresl&aring;r opdateringer
        n&aring;r nye m&oslash;nstre opst&aring;r.
      </P>
      <P>
        <strong>Det der g&oslash;r dette til en voksende fordel:</strong> Jo l&aelig;ngere I bruger
        Qorpera, jo bedre forst&aring;r AI&apos;en jeres virksomhed. Denne akkumulerede viden &mdash;
        beslutningshistorik, m&oslash;nstergenkendelse, kontekstforst&aring;else &mdash; er det der g&oslash;r
        AI&apos;en operationelt kompetent. Det er ikke noget der kan kopieres ved at skifte til et andet
        v&aelig;rkt&oslash;j.
      </P>

      <p className="mt-14 border-t border-[var(--border)] pt-6 text-[13px] leading-relaxed text-[var(--ink-muted)]">
        Qorpera er under aktiv udvikling. Tilg&aelig;ngelighed af funktioner kan &aelig;ndre sig
        efterh&aring;nden som platformen udvikler sig.
      </p>
    </>
  );
}
