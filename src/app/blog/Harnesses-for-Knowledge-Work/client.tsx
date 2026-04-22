"use client";

import { BlogPostShell, Lead, Para, H2, Figure, B, Link } from "@/components/blog-post-shell";
import { HarnessDiagram } from "@/components/harness-diagram";
import { HarnessHero } from "@/components/harness-hero";
import { getPost } from "@/lib/blog-posts";

const post = getPost("Harnesses-for-Knowledge-Work")!;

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
        The first principle of a knowledge-work harness is proactivity. In this post, we explore what that unlocks &mdash; and what it demands.
      </Lead>

      <Para>
        For a few years the conversation around AI has been dominated by two shapes: the general-purpose chat assistant, where the user is watching the token-spend live, and the coding harness, where the developer is in front of the code, waiting for the diff. Both are keystroke-bound. Both optimize for a user who&rsquo;s paying attention to the model in real time. Both treat the model&rsquo;s response latency as the primary cost curve.
      </Para>

      <Para>
        The Knowledge work harness is neither of those. A late invoice doesn&rsquo;t need to be chased in six seconds. A due-diligence finding doesn&rsquo;t need to be drafted minutes after a possible deal becomes viable. A compliance check doesn&rsquo;t have to happen inside a single conversation turn. The work is asynchronous by nature &mdash; detected in the background, proposed when ready, reviewed when the user has the attention for it. Minutes of latency between a &ldquo;situation needs your attention&rdquo;, and &ldquo;proposed response ready&rdquo; would be invisible. Hours of dedicated thinking before a drafted proposal is often fine.
      </Para>

      <Para>
        This post is about what changes when you stop optimizing for the user&rsquo;s attention and start optimizing for the quality of the decision. It&rsquo;s the shift that defines how we&rsquo;ve built Qorpera, and it leads to an architecture that looks nothing like the AI tools most are familiar with today.
      </Para>

      <H2 id="how-work-arrives">How the work arrives</H2>

      <Para>
        To understand why latency doesn&rsquo;t matter in the way other harness designs assume, it helps to understand where the work comes from in the first place.
      </Para>

      <Para>
        In a keystroke-bound harness, the user is the source of work. They type a query, phrase a task, describe an edit &mdash; and the harness responds. The session is the unit of work, and the user is the one triggering each cycle.
      </Para>

      <Para>
        A knowledge-work harness inverts this. The work arrives on its own. The harness is connected to the tools a company already runs on &mdash; email, calendar, CRM, accounting, ticketing, document storage &mdash; and watches continuously, reading the signals that cross those tools. A payment sixty days late. A customer conversation that shifts tone. A contract up for renewal. A deal that hasn&rsquo;t moved in weeks. Most of what a knowledge worker does all day is spotting these patterns; a harness connected to the same tools can spot them too, and it doesn&rsquo;t stop at 6 p.m.
      </Para>

      <Para>
        Spotting is the easy part. Making sense of what you&rsquo;ve spotted is harder, and it&rsquo;s where the second piece of the architecture comes in: the harness maintains a living model of the organisation it works inside. Who the customers are, which ones matter, how this team writes, what&rsquo;s been decided about this account, what&rsquo;s worked before in situations that look like this one. Without this context, a detected signal is noise &mdash; any competent model can tell you an invoice is overdue, and none of them can tell you whether this specific customer gets a phone call or an email and which of your team&rsquo;s people should be the one to make it. That judgement lives in the company, not in the model, and the harness has to have a structured way to keep that knowledge up to date on its own, or every proposal becomes generic.
      </Para>

      <Para>
        Put the two together &mdash; continuous detection against a live organisational model &mdash; and the workflow that emerges looks very different from what a keystroke-bound harness produces. The harness spots a situation, assembles the context, reasons about what to do, and drafts a proposal. Minutes or hours later, the operator reviews it. Approve, reject, edit. The harness learns from the decision and resumes watching. The user is never waiting because the user was never asking. They&rsquo;re reviewing work that arrived on its own.
      </Para>

      <Para>
        That&rsquo;s the loop the rest of this post is about. Every architectural decision downstream follows from this shape &mdash; from the fact that the harness is upstream of the user&rsquo;s attention, not downstream of it.
      </Para>

      <H2 id="why-latency">Why latency is the wrong thing to minimize</H2>

      <Para>
        The keystroke-bound harness has a dominant cost function: the user is waiting. Every additional model call is a direct tax on the user experience. Every extra second of reasoning is a second the user isn&rsquo;t working. The optimizer is clear &mdash; minimize latency, maximize per-pass quality.
      </Para>

      <Para>
        A knowledge-work harness has no such constraint. The user isn&rsquo;t waiting; the user will see the output when the output is ready. This changes the cost function entirely. Latency is no longer the scarce resource &mdash; decision quality is. And decision quality, unlike latency, benefits from more work, not less.
      </Para>

      <Para>
        This inversion has a second-order consequence that most AI architectures never get to explore: thinking harder becomes economically rational. Running three passes of reasoning is three times more expensive per decision, but the marginal compute cost is trivial against the cost of a wrong decision in a business context. A bad invoice-chase email sent to a high-value customer costs more than a hundred multi-pass reasoning cycles. A due-diligence finding that missed a red flag costs more than ten thousand.
      </Para>

      <Para>
        When the work is asynchronous and the stakes are per-decision rather than per-second, the right design pressure is the opposite of what keystroke-bound systems face. You want the harness to take its time. You want it to second-guess itself. You want it to explore paths that might not pan out. You want it to do the expensive thing because the expensive thing is what gets the decision right.
      </Para>

      <Para>
        <em>Thinking is cheaper than being wrong.</em> That sentence is the organizing principle of a knowledge-work harness, and everything else in this post follows from it.
      </Para>

      <H2 id="what-changes">What changes when the harness isn&rsquo;t waiting</H2>

      <Para>
        Once you accept that the user is reviewing output rather than driving input, a set of architectural moves becomes not just possible but obvious. Each of these is economically irrational in a keystroke-bound system and becomes natural when it isn&rsquo;t.
      </Para>

      <Para>
        <B>The work shifts from write-heavy to read-heavy.</B> A chat assistant is under pressure to produce text quickly; the reader is waiting. A coding harness is under pressure to produce code quickly; the developer is watching. In both cases the ratio of &ldquo;model reads&rdquo; to &ldquo;model writes&rdquo; per user-facing output skews toward writing &mdash; the harness is constantly generating, because generation is what the user asked for.
      </Para>

      <Para>
        A knowledge-work harness inverts this. Before any proposal reaches the operator, the harness might read hundreds of pages of organisational context, run dozens of retrievals across tools, review resolved situations that look like the current one, and check policies that apply. The operator might receive three paragraphs; underneath those three paragraphs is an entire investigation, extending the read:write ratios towards 50:1. To put this into perspective, the usual ratios of the commoditized tools we have come across during our research usually have a read:write ratio between 2:1 and 4:1.
      </Para>

      <Para>
        This is the shape that makes every other decision in the architecture possible. A harness that reads heavily before writing can afford to be careful; a harness that writes constantly cannot.
      </Para>

      <Para>
        <B>Context becomes a resource to be curated, not a prompt to be stuffed.</B> Most AI systems built on retrieval work the same way: run a vector search, grab the top-K results, stack them into the context window, hope relevance sorting does the work. It&rsquo;s the only pattern that fits under a tight latency budget.
      </Para>

      <Para>
        With a wider budget, the harness can do something else: read more than it will use, evaluate what it read explicitly against the current situation, keep the parts that inform the reasoning, and discard the rest. Context is actively shaped across a single reasoning run, rather than pre-assembled and frozen at the start. The longer the reasoning continues, the more deliberate its attention becomes, rather than the more polluted.
      </Para>

      <Para>
        <B>Internal experimentation becomes a tool the harness reaches for.</B> The most distinctive move the async shape unlocks is the harness running work against itself before anything reaches the operator. Generate several candidate proposals, simulate the likely outcome of each using the organisational context, pick the one that survives. Rehearse a plan step by step, predict what happens at each step, flag the steps where the prediction is uncertain. Attack the draft with a critic framing, rewrite incorporating the critique. Run the same proposal with a key assumption assumed-false and see whether the recommendation changes &mdash; divergence reveals which assumptions the answer depends on.
      </Para>

      <Para>
        None of this is visible to the operator. What they see is a better first draft, with the weaker alternatives already discarded. This is the clearest expression of what the async shape actually unlocks: the harness thinks harder than it has to, because thinking is cheaper than being wrong. Every one of these patterns costs compute the operator doesn&rsquo;t see; none of them cost the operator&rsquo;s attention.
      </Para>

      <H2 id="what-this-demands">What this demands</H2>

      <Para>
        None of these moves work without a substrate to support them. A harness that reads fifty pages for every proposal, triages context mid-reasoning, explores paths in parallel, and runs experiments against its own drafts is generating state the whole time &mdash; and that state has to live somewhere durable, or every pass starts from zero.
      </Para>

      <Para>
        This is where memory stops being a side feature and becomes load-bearing. There&rsquo;s no way to hand over a context window between model calls; the only coherent coordination medium between passes is a durable artifact the first pass produces. Which means a knowledge-work harness isn&rsquo;t a reasoning engine with memory bolted on &mdash; it&rsquo;s a memory system with reasoning running on top of it.
      </Para>

      <Para>
        The further consequence: because the memory persists across time, it accumulates. Every decision the operator approves teaches the harness something about this company&rsquo;s specific reality &mdash; the way this team writes, the customers who respond to phone calls rather than email, the situations where a particular approach has historically worked. Frontier labs will close the reasoning gap quarterly. The memory gap widens the longer the harness is in service.
      </Para>

      <Para>
        <em>Reasoning is commoditized. Memory is not.</em> The durable value of a knowledge-work harness is built from what it has learned about a specific business over months of operation &mdash; something no model weight can be trained on, and no competitor can copy from the outside.
      </Para>

      <Para>
        Qorpera is the knowledge-work harness we&rsquo;ve been building for the last year. It connects to the tools a company already uses, maintains a living model of how that company operates, and proposes the operational decisions that knowledge workers would otherwise be making manually. The operator approves or rejects; the harness learns from both. Over time, situation types the operator has consistently approved can be delegated to autonomous execution &mdash; when, and only when, the operator decides so.
      </Para>

      <Para>
        The architecture is below. Hover any node for what it does and why it&rsquo;s there.
      </Para>

      <Figure wide>
        <HarnessDiagram />
      </Figure>

      <Para>
        Frontier models are going to keep getting cheaper, faster, and smarter. The cortex is a commodity. What isn&rsquo;t &mdash; and what compounds with every week of operation inside a specific business &mdash; is the body around it.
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
