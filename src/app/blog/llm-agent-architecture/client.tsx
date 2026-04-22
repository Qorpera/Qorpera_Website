"use client";

import { BlogPostShell, Lead, Para, H2, H3, List, Figure, B, Link } from "@/components/blog-post-shell";
import { HarnessDiagram } from "@/components/harness-diagram";
import { HarnessHero } from "@/components/harness-hero";
import { getPost } from "@/lib/blog-posts";

const post = getPost("llm-agent-architecture")!;

export function LlmAgentArchitecturePost() {
  return (
    <BlogPostShell
      kicker={post.kicker}
      title={post.title}
      deck={post.deck}
      publishedOn={post.publishedOn}
      hero={<HarnessHero />}
    >
      <Lead>
        When you compare frontier models in 2026 — Opus 4.7, GPT-5.5, Gemini 2.5 Ultra — the gap between them on a hard reasoning task is smaller than the gap between any of them and a human domain expert. The gap between a frontier model and a reliable business AI agent is much larger still. That second gap isn&rsquo;t closed by a better model. It&rsquo;s closed by the body around the model.
      </Lead>

      <Para>
        A frontier LLM is astonishingly good at reasoning, given the right context. It is astonishingly bad at everything that isn&rsquo;t reasoning: remembering what happened yesterday, knowing which of your customers is which, following your company&rsquo;s approval policies, understanding that the invoice it&rsquo;s about to send has implications for a contract it has never seen.
      </Para>

      <Para>
        The interesting engineering, increasingly, lives in the code and state that wraps the model — what Anthropic researchers have been calling{" "}
        <Link href="https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents">
          context engineering
        </Link>
        , what agent builders call <em>harnesses</em>, what we&rsquo;ll call <em>the body</em>. The model is the cortex. Everything else — memory, tools, approval surfaces, feedback loops, governance — is the body we build around it.
      </Para>

      <Para>
        This post is a tour of the body Qorpera runs in production. The diagram below is the map; the rest of the post explains each piece and why it&rsquo;s there. Hover any node in the diagram for detail.
      </Para>

      <Figure wide>
        <HarnessDiagram />
      </Figure>

      <H2 id="why-the-model-isnt-enough">Why the model isn&rsquo;t enough</H2>

      <Para>
        A frontier model call, on its own, has four properties that make it unfit to operate in a business context:
      </Para>

      <List>
        <li>
          <B>It&rsquo;s amnesiac.</B> It has no memory of what happened in the previous call — or, for that matter, in any previous call, for any previous user.
        </li>
        <li>
          <B>It&rsquo;s unsituated.</B> It doesn&rsquo;t know which company it&rsquo;s working for, who the customers are, what the current priorities are, what&rsquo;s been decided, what&rsquo;s been tried.
        </li>
        <li>
          <B>It&rsquo;s ungoverned.</B> It will happily take an action that violates your approval policies, compliance rules, or writing style, unless something external stops it.
        </li>
        <li>
          <B>It hallucinates under pressure.</B> When it doesn&rsquo;t have the information it needs, it generates plausible-sounding text rather than surfacing the uncertainty.
        </li>
      </List>

      <Para>
        Each of these is a solved problem — but not by the model. They&rsquo;re solved by the harness around it.
      </Para>

      <H2 id="memory">Memory: the moat</H2>

      <Para>
        Memory, not reasoning, is the moat.
      </Para>

      <Para>
        This claim is not intuitive. Most of what makes AI <em>look</em> impressive from the outside is reasoning. But reasoning is what the model companies are racing to commoditize — every frontier release closes the gap on the last. The thing that doesn&rsquo;t get commoditized is what your AI knows about <em>your</em> business, specifically, that no model could have been trained on.
      </Para>

      <Para>
        Qorpera&rsquo;s memory lives in five layers, each with a different time horizon and a different update rule. When you hear &ldquo;AI memory,&rdquo; there&rsquo;s a tendency to imagine one big vector database; in practice, five different memories with different write paths and different retrieval paths is what distinguishes a useful agent from a demo.
      </Para>

      <H3>Operator Wiki</H3>
      <Para>
        The semantic knowledge layer. A living organizational encyclopedia synthesized from actual company data — seventeen page types covering person profiles, domain hubs, company overviews, processes, projects, external relationships. Every claim is cited. Pages are versioned with trust levels (provisional, established, authoritative, challenged, quarantined). This is structured, self-updating company knowledge — something that exists nowhere else at SMB scale.
      </Para>

      <H3>Situation History</H3>
      <Para>
        The episodic experience layer. Every situation the agent has resolved is kept as a complete wiki page: trigger, investigation, action plan, step results, timeline, outcomes, and a learnings section typically 500 to 1,500 words long. Not a two-hundred-character summary. That length matters — it&rsquo;s the raw material from which heuristics are later distilled.
      </Para>

      <H3>Investigation State</H3>
      <Para>
        The working context layer. A persistent section on each active situation page, updated across reasoning cycles rather than rebuilt each time. This is the only coherent coordination medium for multi-invocation reasoning — there&rsquo;s no way to hand over a context window between LLM API calls, so the coordination has to live somewhere durable.
      </Para>

      <H3>Learned Preferences</H3>
      <Para>
        Per (person, situation-type), updated via exponential moving average from every deliberation decision. Recipient communication patterns, sender voice samples, approach bias. Most AI products are static after deployment — what you got at launch is what you get. Qorpera&rsquo;s preferences compound with use.
      </Para>

      <H3>System Intelligence</H3>
      <Para>
        The third knowledge layer. Curated practitioner reference — <em>would Claude get this right without this book?</em> — delta-extracted from professional literature, plus empirical patterns aggregated across operators. Activated as the primary anchor when operator-scope confidence is low. Exists nowhere else at SMB scale.
      </Para>

      <H2 id="skills">Skills: how it acts</H2>

      <Para>
        Memory is what the agent knows. Skills are what it does with what it knows.
      </Para>

      <H3>Playbooks</H3>
      <Para>
        Each situation type has a playbook wiki page with detection criteria, resolution patterns, known failure modes, and learned preferences. These aren&rsquo;t static SOPs sitting in a Confluence tab — they update automatically from every resolved situation, and they&rsquo;re structured as templated wiki sections so that retrieval follows the same pattern as every other page.
      </Para>

      <H3>Decision Heuristics</H3>
      <Para>
        Confidence-scored rules distilled from resolved situations. <em>Phone calls beat email for late invoices from Nordisk Partners</em> — with the evidence trail, reinforcements, contradictions, last-seen timestamp. EMA-updated: reinforced by recurring pattern, decayed by contradiction or time. This is the mechanism by which Qorpera actually improves; without it, the agent is just reading the same playbook every time.
      </Para>

      <H3>Governance Policies</H3>
      <Para>
        Closed-world reasoning. The agent cannot hallucinate its way out of missing context — every claim is cited to retrieved evidence, and missing context surfaces explicitly rather than quietly. Policies evaluate before reasoning begins and re-verify after the plan is written, so a bad plan can&rsquo;t sneak through between the check and the action. Safety isn&rsquo;t an add-on; it&rsquo;s the foundation the plan sits on.
      </Para>

      <H2 id="protocols">Protocols: how it interfaces</H2>

      <Para>
        Three rings in, we have the edges — where the harness meets the world. Four edges, each with a different counterparty.
      </Para>

      <H3>Operator Approval (agent-to-user)</H3>
      <Para>
        Every proposed action has a proposal-leading surface: here&rsquo;s what I want to do, here&rsquo;s why, here&rsquo;s the evidence. Step-level approval on action plans. Deliberation clarifications capped at two per situation. Accept or reject, no defer. The review surface is where trust compounds, one situation at a time.
      </Para>

      <H3>Connectors (agent-to-tools)</H3>
      <Para>
        OAuth to the stack your company already runs on: Google Workspace, Microsoft 365, HubSpot, Stripe, Slack, Salesforce, e-conomic, Intercom — and the Nordic-specific connectors your European competitors won&rsquo;t have: Fortnox, Visma.net, Exact Online, Sage, DATEV. Domain-wide delegation and application permissions, so admin setup is one conversation, not one per seat.
      </Para>

      <H3>Speculative-Search (agent-to-agent)</H3>
      <Para>
        The model-to-model interface. Opus accumulates candidate investigation paths, then parallel Haiku instances explore them and return short structured findings. Opus integrates and prunes. This inverts the cost profile — the frontier model stays focused on primary reasoning, breadth is handled in the cheap phase. Findings discipline: report nothing if nothing relevant emerged, rather than filling space.
      </Para>

      <H3>Async Invocations (signal ingestion)</H3>
      <Para>
        The input edge — what runs before the reasoning loop ever begins. Continuous background detection reads incoming communications batched by person, writes summaries to person and domain pages, triggers situation candidates when patterns fire. Initiative detection runs on its own cadence, identifying proactive opportunities across organizational activity. A surprising amount of &ldquo;AI being helpful&rdquo; is actually about what the system notices when nobody asked it to look.
      </Para>

      <H2 id="harness-ring">The harness ring</H2>

      <Para>
        Six cross-cutting capabilities live at the center, coordinating everything the outer rings contribute. They&rsquo;re what make the harness actually <em>a harness</em>, rather than three piles of components that happen to coexist.
      </Para>

      <H3>Focused Invocations</H3>
      <Para>
        The coordination pattern for multi-invocation reasoning. A templated wiki section <em>is</em> a specialist, by virtue of being a templated wiki section — the section defines what&rsquo;s produced, the template defines shape, retrieval follows from both. No need to build specialized sub-agents for every task; structure does the specialization work.
      </Para>

      <H3>Citation &amp; Audit</H3>
      <Para>
        Every reasoning claim cites its wiki source. The full investigation, action plan, step results, and timeline render on a single page — no separate audit store. This doubles as the EU AI Act deployer-transparency substrate for Article 26. By-design observability matters most the moment you need it most, which is also the moment it&rsquo;s too late to bolt it on.
      </Para>

      <H3>Context Triage</H3>
      <Para>
        Retrieval returns heterogeneous candidate sets; the reasoner explicitly triages with chain-of-thought — <em>given this situation involves X, Y, and Z, which of these candidates inform the reasoning?</em> Threshold-activated at around 70% context fill, and always at logical boundaries rather than mid-thought. The pruning patterns themselves become a learned retrieval signal over time.
      </Para>

      <H3>Adversarial Challenge</H3>
      <Para>
        An independent verification engine attacks investigation findings. Critical challenges reduce a page&rsquo;s trust level. Cross-page contradictions are logged and surfaced. A biological defense, so errors are caught before they compound into plans that then get executed.
      </Para>

      <H3>Supervised Operation</H3>
      <Para>
        Every situation flows through detect &rarr; investigate &rarr; propose &rarr; human approves &rarr; execute. There is no automatic promotion to autonomy; operators review their own approval history and make explicit delegation decisions per situation type. Data-driven, never threshold-triggered. The philosophy is <em>observe, then propose, then act</em> — in that order, always.
      </Para>

      <H3>Sandbox</H3>
      <Para>
        Multi-pass internal experimentation before anything is shown to a human. Counterfactual proposals, self-critique, dry-run execution, ablation, shadow-mode drafts. Activated when at least two of {"{"}uncertainty high, urgency low, impact high{"}"} hold. Economically rational for async business workflows; prohibitive for anyone serving keystrokes. The point is to make <em>thinking harder</em> an explicit, selectable mode rather than something that just happens — or doesn&rsquo;t happen — based on luck.
      </Para>

      <H2 id="the-product-is-the-body">The product is the body</H2>

      <Para>
        Frontier models are going to keep getting cheaper, faster, and smarter. Any defensibility claim that depends on access to a particular model is going to erode on a quarterly release cycle. The model is the cortex, and the cortex is a commodity.
      </Para>

      <Para>
        What isn&rsquo;t a commodity — what compounds with use, what&rsquo;s impossible to copy from the outside, and what gets better the longer the agent has lived inside a specific business — is the body. Memory that knows what your people have decided and how. Skills that have been shaped by the actual situations your team has encountered. Protocols that route actions through your company&rsquo;s real approval structure rather than a generic one. A harness that binds the whole thing together, coordinates model calls, and earns trust one approved proposal at a time.
      </Para>

      <Para>
        This is why <em>just put an LLM in front of the CRM</em> doesn&rsquo;t work, and why it won&rsquo;t work next year either. The LLM isn&rsquo;t the product. The body is.
      </Para>

      <Para>
        That body is what Qorpera is.
      </Para>

      <div className="mx-auto mt-20 max-w-[720px] border-t border-[var(--border)] pt-8">
        <p className="font-sans text-[13px] leading-[1.65] text-[var(--ink-muted)]">
          Further reading:{" "}
          <Link href="https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents">
            Effective context engineering for AI agents
          </Link>
          {" · "}
          <Link href="https://www.anthropic.com/research/building-effective-agents">
            Building effective agents
          </Link>
          {" · "}
          <Link href="/platform">See Qorpera&rsquo;s platform</Link>.
        </p>
        <p className="mt-5 font-sans text-[13px] text-[var(--ink-muted)]">
          Written by the Qorpera team.
        </p>
      </div>
    </BlogPostShell>
  );
}
