import { CaretRight, MagnifyingGlass, Monitor, Play, Plus, X } from "@phosphor-icons/react";
import { useState } from "react";
import { AgentAvatar } from "./AgentAvatar.jsx";
import { PersonAvatar } from "./PersonAvatar.jsx";
import { NAME } from "./brand.js";

const AGENTS = [
  {
    id: "rocket",
    name: "Project Lead",
    activity: "Planlægger næste skridt",
    message:
      "Jeg samler research, produkt og udvikling i Første lancering, så vi kan følge arbejdet ét sted.",
  },
  {
    id: "flame",
    name: "Research Analyst",
    activity: "Skriver signalrapport",
    message: "Jeg sammenligner signalerne og samler en shortlist. I kan følge med på min computer.",
  },
  {
    id: "acorn",
    name: "Copywriter",
    activity: "Arbejder med produktets sprog",
    message: "Jeg bruger de samme indsigter til at gøre produktets budskab præcist og forståeligt.",
  },
  {
    id: "planet",
    name: "Marketing Lead",
    activity: "Forbereder lanceringen",
    message: "Jeg holder lanceringen klar, mens Product finder det første bevis på, at idéen virker.",
  },
  {
    id: "heart",
    name: "Customer Success",
    activity: "Kortlægger kundernes behov",
    message: "Jeg samler det, vi lærer af kunderne, og gør det til næste skridt for teamet.",
  },
  {
    id: "ghost",
    name: "Web Developer",
    activity: "Bygger prototypen",
    message: "Jeg arbejder videre fra produktbriefet og holder prototypen klar til gennemgang.",
  },
];

const DEPARTMENTS = [
  {
    id: "product",
    name: "Product",
    lead: "Product Lead",
    members: ["rocket", "flame"],
    responsibility: "Produktretning, research og levering.",
    tasks: ["Strategi & vision", "Research & udvikling", "Roadmap & levering"],
  },
  {
    id: "business",
    name: "Business",
    lead: "Business Lead",
    members: ["acorn", "planet"],
    responsibility: "Positionering, lancering og kunder.",
    tasks: ["Positionering", "Lancering", "Kundernes næste skridt"],
  },
];

function DepartmentIdentity({ department }) {
  return (
    <span className="department-identity">
      <AgentAvatar name={department.id} size={70} />
      <span className="department-ownership" title={`${department.lead} har ansvaret for afdelingen`}>
        {department.members.map((id) => (
          <AgentAvatar key={id} name={id} size={24} />
        ))}
        <span>+2</span>
      </span>
    </span>
  );
}

function Message({ agent, person, name, children }) {
  return (
    <div className="preview-message">
      {person ? (
        <PersonAvatar name={name} photo={person} size={32} />
      ) : (
        <AgentAvatar name={agent} size={34} />
      )}
      <div className="preview-message__body">
        <strong>{name}</strong>
        <div className="preview-message__bubble">{children}</div>
      </div>
    </div>
  );
}

function ProductPreview({ selectedWorker, onSelectWorker, onPlayFilm }) {
  const [search, setSearch] = useState("");
  const department = DEPARTMENTS.find((item) => item.id === selectedWorker);
  const agent = AGENTS.find((item) => item.id === selectedWorker);
  const title =
    department?.name ?? agent?.name ?? (selectedWorker === "crown" ? "Co-Founder" : "Første lancering");
  const visibleAgents = AGENTS.filter((item) =>
    `${item.name} ${item.activity}`.toLocaleLowerCase("da").includes(search.toLocaleLowerCase("da")),
  );

  return (
    <section className="product-shell v24-shell" aria-label={`Interaktiv produktvisning af ${NAME}`}>
      <aside className="shell-rail v24-rail" aria-label="Agenter og afdelinger">
        <div className="rail-top">
          <span className="rail-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <button
            type="button"
            className="rail-add"
            aria-label="Se oprettelse af en agent i traileren"
            onClick={onPlayFilm}
          >
            <Plus size={18} />
          </button>
        </div>
        <label className="rail-search">
          <MagnifyingGlass size={16} aria-hidden="true" />
          <input
            aria-label="Søg blandt agenter"
            placeholder="Søg"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search ? (
            <button type="button" aria-label="Ryd søgning" onClick={() => setSearch("")}>
              <X size={14} aria-hidden="true" />
            </button>
          ) : null}
        </label>

        <button
          className={`cofounder${selectedWorker === "crown" ? " is-selected" : ""}`}
          type="button"
          aria-pressed={selectedWorker === "crown"}
          onClick={() => onSelectWorker("crown")}
        >
          <AgentAvatar name="crown" size={82} status />
          <strong>Co-Founder</strong>
          <small>Følger Første lancering</small>
        </button>
        <div className="department-switcher">
          {DEPARTMENTS.map((item) => (
            <button
              key={item.id}
              className={`department-switcher__item${selectedWorker === item.id ? " is-selected" : ""}`}
              aria-pressed={selectedWorker === item.id}
              type="button"
              onClick={() => onSelectWorker(item.id)}
              title={`${item.lead} · Afdelingsleder`}
            >
              <DepartmentIdentity department={item} />
              <strong>{item.name}</strong>
              <small>Afdelingsleder</small>
            </button>
          ))}
        </div>
        <button
          type="button"
          className={`launch-row${selectedWorker === "launch" ? " is-selected" : ""}`}
          aria-pressed={selectedWorker === "launch"}
          onClick={() => onSelectWorker("launch")}
        >
          <span className="launch-row__cast" aria-hidden="true">
            <AgentAvatar name="crown" size={25} />
            <AgentAvatar name="flame" size={25} />
            <AgentAvatar name="ghost" size={24} />
          </span>
          <span>
            <strong>Første lancering</strong>
            <small>Research, produkt og udvikling</small>
          </span>
        </button>
        <div className="worker-list">
          {visibleAgents.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`worker-row${item.id === selectedWorker ? " is-selected" : ""}`}
              aria-pressed={item.id === selectedWorker}
              onClick={() => onSelectWorker(item.id)}
            >
              <AgentAvatar name={item.id} size={37} status />
              <span className="worker-row__body">
                <strong>{item.name}</strong>
                <span>{item.activity}</span>
              </span>
            </button>
          ))}
          {visibleAgents.length === 0 ? (
            <output className="preview-empty">Ingen agenter matcher søgningen.</output>
          ) : null}
        </div>
        <div className="shell-rail__footer">
          <PersonAvatar name="Daniel Mayers" photo="daniel" size={25} />
          <span>Daniel Mayers</span>
          <span className="preview-owner">Ejer</span>
        </div>
      </aside>

      <div className="shell-thread v24-thread">
        <header className="thread-head">
          <AgentAvatar name={department?.id ?? agent?.id ?? "crown"} size={32} />
          <span className="thread-head__identity">
            <strong>{title}</strong>
            <small>{department ? "Afdeling" : "Produktvisning"}</small>
          </span>
          <button
            type="button"
            className="preview-film-button"
            onClick={onPlayFilm}
            aria-label="Se agentens computer i traileren"
          >
            <Monitor size={19} aria-hidden="true" />
            <span>Se traileren</span>
          </button>
        </header>
        <label className="preview-mobile-select">
          <span>Vis arbejdsrum</span>
          <select
            aria-label="Vælg produktvisning"
            value={selectedWorker}
            onChange={(event) => onSelectWorker(event.target.value)}
          >
            <option value="launch">Første lancering</option>
            <option value="crown">Co-Founder</option>
            <optgroup label="Afdelinger">
              {DEPARTMENTS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} · {item.lead}
                </option>
              ))}
            </optgroup>
            <optgroup label="Agenter">
              {AGENTS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </optgroup>
          </select>
        </label>

        <div className="preview-content" key={selectedWorker}>
          {department ? (
            <div className="department-preview">
              <div className="department-preview__owner">
                <AgentAvatar name={department.id} size={58} />
                <span>
                  <small>Ansvarlig for afdelingen</small>
                  <strong>{department.lead}</strong>
                  <p>{department.responsibility}</p>
                </span>
              </div>
              <h3>Ansvarsområder</h3>
              <div className="responsibility-list">
                {department.tasks.map((task) => (
                  <div key={task}>
                    <span>{task}</span>
                    <CaretRight size={15} aria-hidden="true" />
                  </div>
                ))}
              </div>
              <h3>Aktivitet</h3>
              <Message agent="crown" name="Co-Founder">
                {department.id === "product"
                  ? "Bevis én vigtig arbejdsgang fra start til slut. Begynd med det, kunderne fortæller os."
                  : "Hold lanceringen klar. Vi tager Business med, når det første produktbevis giver os noget konkret at sælge."}
              </Message>
              <Message agent={department.id} name={department.lead}>
                {department.id === "product"
                  ? "Jeg omsætter briefet til fokuseret research og levering."
                  : "Jeg samler positionering, lancering og kundernes næste skridt."}
              </Message>
            </div>
          ) : agent ? (
            <div className="agent-thread-preview">
              <div className="agent-thread-preview__intro">
                <AgentAvatar name={agent.id} size={78} />
                <h3>{agent.name}</h3>
                <p>{agent.activity}</p>
              </div>
              <Message agent="crown" name="Co-Founder">
                Vi samler arbejdet i Første lancering. Her har du din egen tråd, så vi kan følge dit arbejde
                tæt.
              </Message>
              <Message agent={agent.id} name={agent.name}>
                {agent.message}
              </Message>
              <button className="preview-watch-inline" type="button" onClick={onPlayFilm}>
                <Play size={15} weight="fill" aria-hidden="true" />
                Se arbejdet i traileren
                <CaretRight size={16} aria-hidden="true" />
              </button>
            </div>
          ) : selectedWorker === "crown" ? (
            <div className="agent-thread-preview">
              <div className="agent-thread-preview__intro">
                <AgentAvatar name="crown" size={94} />
                <h3>Co-Founder</h3>
                <p>Følger arbejdet på tværs</p>
              </div>
              <Message person="daniel" name="Daniel Mayers">
                Lad os begynde med den første lancering.
              </Message>
              <Message agent="crown" name="Co-Founder">
                Jeg har givet hver agent en fokuseret tråd, så du kan gå ind i det arbejde, der betyder noget,
                uden at følge alle samtaler.
              </Message>
              <div className="preview-department-links">
                {DEPARTMENTS.map((item) => (
                  <button type="button" key={item.id} onClick={() => onSelectWorker(item.id)}>
                    <AgentAvatar name={item.id} size={44} />
                    <span className="department-link__copy">
                      <strong>{item.name}</strong>
                      <small>{item.lead} · Ansvarlig</small>
                    </span>
                    <CaretRight size={16} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="launch-conversation">
              <p className="preview-day">Første lancering · Eksempel fra traileren</p>
              <Message person="maya" name="Maya Chen">
                Jeg har tilføjet teamene fra vores samtaler. Skal vi starte med dem, der mærker problemet
                mest?
              </Message>
              <Message person="alex" name="Alex Morgan">
                Enig. Lad os holde den første pilot lille nok til at lære noget i denne uge.
              </Message>
              <Message agent="flame" name="Research Analyst">
                Jeg sammenligner signalerne og samler en shortlist. I kan følge med, mens jeg arbejder.
              </Message>
              <button
                type="button"
                className="preview-delivery"
                onClick={onPlayFilm}
                aria-label="Se Pilot shortlist.xlsx blive leveret i traileren"
              >
                <img src="/v24/files/xlsx.png" width="34" height="34" alt="" />
                <span>
                  <strong>Pilot shortlist.xlsx</strong>
                  <small>5 teams · 3 anbefalede piloter</small>
                </span>
                <Play size={17} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
        <button
          type="button"
          className="preview-composer"
          onClick={onPlayFilm}
          aria-label={`Se samtalen med ${title} i traileren`}
        >
          <Play size={15} weight="fill" aria-hidden="true" />
          <span>Se samtalen i traileren</span>
          <span className="preview-composer__send">
            <CaretRight size={17} aria-hidden="true" />
          </span>
        </button>
      </div>
    </section>
  );
}

export { ProductPreview };
