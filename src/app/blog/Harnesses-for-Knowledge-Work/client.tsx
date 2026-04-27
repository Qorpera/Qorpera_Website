"use client";

import { BlogPostShell, Lead, Para, H2, B } from "@/components/blog-post-shell";
import { HarnessHero } from "@/components/harness-hero";
import { getPost, POSTS } from "@/lib/blog-posts";

const post = getPost("Harnesses-for-Knowledge-Work")!;
const relatedPosts = POSTS.filter((p) => p.slug !== post.slug && !p.draft).slice(0, 3);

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
        The conversation around AI has been dominated by chat assistants. The AI works with a human in front of it, who&rsquo;s paying attention to the model in real time. As a result, the model&rsquo;s response latency has become a primary cost metric to optimize for.
      </Para>

      <Para>
        A harness built for knowledge work is different. Most knowledge work isn&rsquo;t a user sitting at a prompt waiting for an answer. It&rsquo;s a stream of situations that someone has to notice, think about, and act on. The bottleneck doesn&rsquo;t become how fast the model can reply. It becomes how well it detects and reasons about situations before anyone else even sees them. For the developer, this means the real challenge of building such systems lies in the memory frameworks. When detecting a new assignment, the system has to remember the situation you resolved successfully last week.
      </Para>

      <Para>
        The knowledge work harness cares about what changes when you stop optimizing for the user&rsquo;s attention and start optimizing for the quality of the output. It&rsquo;s the shift that defines how we&rsquo;ve built Qorpera, and it leads to an architecture that looks nothing like the AI tools most are familiar with today.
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

      <H2 id="what-thinking-time-unlocks">What thinking time unlocks</H2>

      <Para>
        Without a user waiting, decision quality replaces latency as the scarce resource. And decision quality, unlike latency, benefits from more work, not less. Running three passes of reasoning is three times more expensive per decision, but the marginal compute cost is trivial against the cost of a wrong decision in a business context. A bad invoice-chase email sent to a high-value customer costs more than a hundred multi-pass reasoning cycles. A due-diligence finding that missed a red flag costs more than ten thousand.
      </Para>

      <Para>
        <em>Thinking is cheaper than being wrong.</em> That sentence is the organizing principle of a knowledge-work harness, and the architectural moves below all follow from it.
      </Para>

      <Para>
        <B>The work shifts from write-heavy to read-heavy.</B> Before any proposal reaches the operator, the harness might read hundreds of pages of organisational context, run dozens of retrievals across tools, review resolved situations that look like the current one, and check policies that apply. The operator might receive three paragraphs; underneath those three paragraphs is an entire investigation, extending the read:write ratio toward 100:1. For perspective, the commoditized tools we&rsquo;ve looked at during our research typically run between 2:1 and 6:1. A harness that reads heavily before writing can afford to be careful; one that writes constantly cannot.
      </Para>

      <Para>
        <B>Context becomes a resource to be curated, not a prompt to be stuffed.</B> Most AI systems built on retrieval work the same way: run a vector search, grab the top-K results, stack them into the context window, hope relevance sorting does the work. It&rsquo;s the only pattern that fits under a tight latency budget. With a wider budget, the harness can read more than it will use, evaluate what it read against the current situation, keep the parts that inform the reasoning, and discard the rest. Context is actively shaped across a single reasoning run, rather than pre-assembled and frozen at the start. The longer the reasoning continues, the more deliberate its attention becomes, rather than the more polluted.
      </Para>

      <Para>
        <B>Internal experimentation becomes a tool the harness reaches for.</B> The harness can run work against itself before anything reaches the operator. Generate several candidate proposals, simulate the likely outcome of each using the organisational context, pick the one that survives. Rehearse a plan step by step, predict what happens at each step, flag the steps where the prediction is uncertain. Attack the draft with a critic framing, rewrite incorporating the critique. Run the same proposal with a key assumption assumed-false and see whether the recommendation changes &mdash; divergence reveals which assumptions the answer depends on.
      </Para>

      <Para>
        None of this is visible to the operator. What they see is a better first draft, with the weaker alternatives already discarded. Every one of these patterns costs compute the operator doesn&rsquo;t see; none of them cost the operator&rsquo;s attention.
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
        Frontier models are going to keep getting cheaper, faster, and smarter. The cortex is a commodity. What isn&rsquo;t &mdash; and what compounds with every week of operation inside a specific business &mdash; is the body around it.
      </Para>

      {relatedPosts.length > 0 ? (
        <section className="mx-auto mt-28 max-w-[1020px]">
          <div className="mb-10 flex items-center gap-4">
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--red-soft)]">
              Keep reading
            </p>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
          </div>
          <div
            className={`grid gap-6 ${
              relatedPosts.length === 2
                ? "grid-cols-1 sm:grid-cols-2"
                : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
            }`}
          >
            {relatedPosts.map((related) => (
              <a
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="group relative flex aspect-square flex-col overflow-hidden border border-[var(--border)] bg-[var(--surface-warm)] p-7 no-underline shadow-[0_2px_6px_rgba(15,17,23,0.05)] transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-[var(--ink)]/50 hover:shadow-[0_18px_40px_rgba(15,17,23,0.15),0_2px_6px_rgba(15,17,23,0.08)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.4]"
                  style={{
                    background:
                      "radial-gradient(ellipse 120% 80% at 15% 10%, rgba(255,252,244,0.92) 0%, rgba(255,252,244,0) 55%)",
                  }}
                />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-center gap-3">
                    <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[var(--ink-muted)]">
                      {related.kicker}
                    </span>
                    <span aria-hidden="true" className="h-px w-6 bg-[var(--ink-muted)]/40" />
                    <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[var(--ink-muted)]">
                      {related.readingTime}
                    </span>
                  </div>
                  <h3 className="mt-7 font-serif text-[28px] italic leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
                    {related.title}
                  </h3>
                  <p className="mt-4 line-clamp-3 font-serif text-[15px] leading-[1.5] text-[var(--ink-soft)]">
                    {related.deck}
                  </p>
                  <div className="mt-auto flex items-end justify-end pt-6">
                    <svg
                      aria-hidden="true"
                      width="44"
                      height="12"
                      viewBox="0 0 44 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-[var(--ink)] transition-transform duration-300 ease-out group-hover:translate-x-[5px]"
                    >
                      <line x1="0" y1="6" x2="38" y2="6" />
                      <polyline points="33 1 38 6 33 11" />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      ) : null}
    </BlogPostShell>
  );
}
