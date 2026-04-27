"use client";

import {
  B,
  BlogPostShell,
  Divider,
  H2,
  H3,
  Lead,
  Link as ArticleLink,
  List,
  Para,
  Quote,
} from "@/components/blog-post-shell";
import { getPost, POSTS, type BlogPost } from "@/lib/blog-posts";

const post = getPost("the-language-tax")!;
const relatedPosts = POSTS.filter((p) => p.slug !== post.slug && !p.comingSoon).slice(0, 2);

const sources = [
  {
    title: "OpenAI, GPT-4 Technical Report",
    href: "https://cdn.openai.com/papers/gpt-4.pdf",
    note: "Translated MMLU results across 26 languages, including the spread between English and lower-scoring languages.",
  },
  {
    title: "Petrov et al., Language Model Tokenizers Introduce Unfairness Between Languages",
    href: "https://proceedings.neurips.cc/paper_files/paper/2023/hash/74bb24dca8334adce292883b4b651eda-Abstract-Conference.html",
    note: "NeurIPS 2023 paper on tokenization premiums, cost, latency, and context-window inequality across languages.",
  },
  {
    title: "Xuan et al., MMLU-ProX",
    href: "https://arxiv.org/abs/2503.10497",
    note: "A 2025 multilingual reasoning benchmark with parallel expert-reviewed questions across 29 languages.",
  },
  {
    title: "OpenAI, GPT-4o System Card",
    href: "https://openai.com/index/gpt-4o-system-card/",
    note: "OpenAI's 2024 system card reports significant improvement on non-English text while matching GPT-4 Turbo on English and code.",
  },
  {
    title: "OpenAI, GPT-4o mini release",
    href: "https://openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/",
    note: "Notes the improved GPT-4o tokenizer and lower cost for non-English text handling.",
  },
  {
    title: "Wendler et al., Do Llamas Work in English?",
    href: "https://aclanthology.org/2024.acl-long.820/",
    note: "ACL 2024 interpretability work on English-like latent concept space in Llama-2 multilingual processing.",
  },
  {
    title: "Shi et al., Language Models are Multilingual Chain-of-Thought Reasoners",
    href: "https://arxiv.org/abs/2210.03057",
    note: "MGSM, a manually translated multilingual math reasoning benchmark that shows both capability and unevenness.",
  },
  {
    title: "Grattafiori et al., The Llama 3 Herd of Models",
    href: "https://arxiv.org/abs/2407.21783",
    note: "Meta's Llama 3 report, useful for understanding how frontier open models now treat multilinguality as a native capability.",
  },
  {
    title: "Schmidt and Hunter, The Validity and Utility of Selection Methods",
    href: "https://doi.org/10.1037/0033-2909.124.2.262",
    note: "Personnel psychology meta-analysis on general mental ability and job-performance prediction.",
  },
  {
    title: "Strenze, Intelligence and Socioeconomic Success",
    href: "https://doi.org/10.1016/j.intell.2006.09.004",
    note: "Meta-analysis of longitudinal research relating measured intelligence to education, occupation, and income.",
  },
];

export function LanguageTaxPost() {
  return (
    <BlogPostShell
      kicker={post.kicker}
      title={post.title}
      deck={post.deck}
      publishedOn={post.publishedOn}
      hero={<LanguageTaxHero />}
    >
      <Lead>
        The language tax is the price a company pays when its operating language is not the language in which its AI system is strongest. It is not only a translation problem. It shows up as extra tokens, weaker retrieval, thinner benchmarks, more review work, and decisions that feel almost right.
      </Lead>

      <Para>
        At Qorpera, we care about this because our product is not a chatbot sitting beside a user. A knowledge-work harness reads the company&rsquo;s email, calendar, files, customer history, and decisions, then proposes work for an operator to approve. That makes language part of the operating system. If the company works in Danish, the harness must understand Danish evidence, Danish tone, Danish meeting notes, Danish invoices, and Danish exceptions. It cannot simply ask everyone to think in English and call the problem solved.
      </Para>

      <Para>
        The naive version of the language-tax argument is easy to overstate: &ldquo;models are better in English, so prompt in English.&rdquo; That is too shallow. Frontier models are already impressively multilingual. In some tasks, translating to English helps. In other tasks, translation destroys the signal that matters. The interesting question is not which language wins in the abstract. It is where a business process should preserve the original language, where it should normalize into another representation, and where it should return to the operator&rsquo;s working language.
      </Para>

      <Quote attribution="Qorpera research note">
        Use English as an instrument of cognition when it helps. Do not let it become the source of truth.
      </Quote>

      <H2 id="what-the-tax-is">What The Tax Is</H2>

      <Para>
        The language tax starts before the model has done any reasoning. Tokenizers turn text into units the model can process, and those units are not distributed equally across languages. In a <ArticleLink href="https://proceedings.neurips.cc/paper_files/paper/2023/hash/74bb24dca8334adce292883b4b651eda-Abstract-Conference.html">NeurIPS 2023 paper</ArticleLink>, Petrov, La Malfa, Torr, and Bibi show that equivalent text can require drastically different numbers of tokens across languages. Their examples include common English-centric tokenizer premiums such as roughly 1.6x for Italian, 2.6x for Bulgarian, 3x for Arabic, and much higher premiums for some low-resource languages.
      </Para>

      <Para>
        In consumer chat, that looks like a pricing nuisance. In a knowledge-work harness, it is more structural. A context window is not just a billable object. It is the working memory of the system during a reasoning run. If the same customer folder costs more tokens in one language than another, the model can read less evidence before it has to decide what matters. Tokenization becomes retrieval pressure, latency pressure, and review pressure.
      </Para>

      <Para>
        Danish is not the worst case in the tokenization literature, and it would be sloppy to treat every non-English language as equivalent. But the same mechanism still matters. Company language is never just national language. It includes product names, customer names, abbreviations, contract phrases, internal nicknames, legacy terminology, and shorthand that only makes sense inside the business. The harness has to carry those terms through retrieval and reasoning without flattening them into a generic English summary.
      </Para>

      <H2 id="benchmark-gap">The Benchmark Gap</H2>

      <Para>
        The capability gap is also visible in public evaluations. OpenAI&rsquo;s <ArticleLink href="https://cdn.openai.com/papers/gpt-4.pdf">GPT-4 Technical Report</ArticleLink> reported very strong performance on translated MMLU: GPT-4 scored 85.5% in English and remained above prior English-language systems in most of the 26 tested languages. That is the optimistic half of the story. The same figure also shows a spread from 84.1% at the top translated languages down to 62.0% for Telugu.
      </Para>

      <Para>
        A 2025 benchmark, <ArticleLink href="https://arxiv.org/abs/2503.10497">MMLU-ProX</ArticleLink>, makes the gap more explicit for newer models and harder reasoning questions. It builds parallel versions of 11,829 questions per language across 29 languages, with expert review, and evaluates 36 state-of-the-art models. The authors report large disparities between high-resource and low-resource languages, with gaps up to 24.3%.
      </Para>

      <Para>
        Benchmarks are not companies. A Danish operations team does not ask multiple-choice biology questions all day. But benchmark gaps tell us where to be suspicious. If a model loses capability when the surface language changes in a clean benchmark, then a real company should not assume the loss disappears inside messy email threads, partial meeting notes, invoice PDFs, and long-running customer history.
      </Para>

      <Para>
        The counterpoint matters too. <ArticleLink href="https://arxiv.org/abs/2210.03057">MGSM</ArticleLink>, the multilingual grade-school math benchmark, showed that large models can perform surprisingly well across underrepresented languages when prompted with reasoning steps. The conclusion is not that multilingual reasoning is broken. The conclusion is that multilingual reasoning is uneven, task-dependent, and sensitive to how the work is represented.
      </Para>

      <H2 id="gap-evolution">How Fast The Gap Is Closing</H2>

      <Para>
        The public evidence does not give us a clean year-by-year curve, because the benchmarks keep changing. What we have instead is a pattern. In 2023, GPT-4&rsquo;s translated MMLU results already showed near-parity for some high-resource languages: English was 85.5%, while the strongest translated results were 84.1%. But the same chart still fell to 62.0% for Telugu, a 23.5 point spread from English. In 2024, OpenAI&rsquo;s <ArticleLink href="https://openai.com/index/gpt-4o-system-card/">GPT-4o system card</ArticleLink> described GPT-4o as matching GPT-4 Turbo on English and code while making a significant improvement on non-English text; the <ArticleLink href="https://openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/">GPT-4o mini release</ArticleLink> also points to a better tokenizer that makes non-English text cheaper to process. The cost side of the tax is shrinking.
      </Para>

      <Para>
        The reasoning side is shrinking more slowly. MMLU-ProX, published in 2025, uses harder parallel questions across 29 languages and still reports gaps up to 24.3% between stronger and weaker language settings. That does not mean the gap grew from GPT-4. It means that once the benchmark becomes harder, more parallel, and more inclusive of low-resource languages, the old weakness reappears. The gap has moved: for common European languages on simple translated tests it is much smaller than it was; for operational reasoning, low-resource languages, mixed-language company memory, and local tone, it remains large enough to matter.
      </Para>

      <Para>
        Over the next year, the frontier model gap will probably keep narrowing. That should not make companies wait. As raw model multilinguality improves, companies will automate more sensitive work, which raises the standard for correctness. The practical tax will move away from &ldquo;can the model understand this language?&rdquo; and toward &ldquo;did the system preserve the local evidence, names, policies, and tone while making a decision?&rdquo; That is why Qorpera treats this as a harness problem even if the model problem is improving quickly.
      </Para>

      <H3 id="iq-analogy">The IQ Analogy</H3>

      <Para>
        It is tempting to say that an English run has a higher IQ than a Danish run. That is not technically correct: benchmark accuracy is not human IQ, and there is no honest conversion from MMLU points to IQ points. But the analogy is useful if handled carefully. In psychometrics, one standard deviation is 15 IQ points. In labor-market research, cognitive ability is not destiny, but it is economically visible: <ArticleLink href="https://doi.org/10.1037/0033-2909.124.2.262">Schmidt and Hunter</ArticleLink> report general mental ability as one of the strongest general predictors of job performance, and <ArticleLink href="https://doi.org/10.1016/j.intell.2006.09.004">Strenze&rsquo;s meta-analysis</ArticleLink> finds meaningful longitudinal correlations between intelligence and education, occupation, and income.
      </Para>

      <Para>
        The operational lesson is not that &ldquo;English equals more IQ.&rdquo; It is that small, persistent cognitive advantages compound in complex work. If an English-normalized pass behaves like a model with a few points more effective reasoning headroom, the difference may not show up in every draft. It shows up at the margin: fewer missed dependencies, fewer reopened source documents, fewer escalations, fewer customer emails that are almost right but not approvable. In a workflow where a harness drafts hundreds of decisions a week, even a small language-linked capability gap can become a measurable productivity gap.
      </Para>

      <H2 id="inside-the-model">Inside The Model</H2>

      <Para>
        There is a second reason Qorpera treats language as an architecture concern rather than a copywriting concern: the model&rsquo;s internal language may not be the user&rsquo;s language. In <ArticleLink href="https://aclanthology.org/2024.acl-long.820/">Do Llamas Work in English?</ArticleLink>, Wendler, Veselovsky, Monea, and West study Llama-2 with non-English prompts and find evidence that middle-layer representations are closer to English than to the input language before moving back toward the output language.
      </Para>

      <Para>
        That result is not a universal statement about every frontier model. It is an interpretability result on a specific model family. But it gives useful shape to the problem. A model can accept a Danish prompt, produce a Danish answer, and still do important parts of the computation in an English-shaped representation. If that bridge is lossy, the operator sees the loss only at the end: a draft that sounds fluent but misses the local detail.
      </Para>

      <Para>
        This is why &ldquo;just translate it&rdquo; is not enough. Translation can help the model reason. It can also erase why the evidence mattered. A customer&rsquo;s phrasing may carry urgency. A Danish legal phrase may have no clean English equivalent. An internal abbreviation may identify a process that no public model could know. A calendar title may look trivial until it is connected to a customer promise three weeks earlier.
      </Para>

      <H2 id="where-companies-pay">Where Companies Pay</H2>

      <Para>
        In our work, the language tax shows up in five practical places.
      </Para>

      <List>
        <li><B>Context cost.</B> More tokens for the same evidence means less room for memory, more retrieval passes, or higher inference cost.</li>
        <li><B>Retrieval drift.</B> The query and the evidence may live in different languages, or in different mixtures of language, abbreviations, and product names.</li>
        <li><B>Reasoning drift.</B> The model may normalize ambiguous local terms into cleaner English concepts that are easier to reason over but less faithful to the business.</li>
        <li><B>Tone drift.</B> A draft can be correct and still sound wrong to the recipient, especially in sales, support, collections, and leadership communication.</li>
        <li><B>Supervision cost.</B> The operator spends more time checking whether the system preserved the local facts, not whether the sentence is grammatical.</li>
      </List>

      <Para>
        The last point is the one most AI products undercount. A company does not pay only for model tokens. It pays for human uncertainty. If the operator has to reopen the original email, inspect the PDF, compare a translated summary with the source, and repair the tone, the system has not automated the task. It has moved the work into verification.
      </Para>

      <H2 id="harness-answer">The Harness Answer</H2>

      <Para>
        A Qorpera-style harness has one advantage over a real-time chat interface: it does not need to pretend that the first pass is enough. Much of the work happens before the operator is watching. That gives the harness permission to spend compute on preserving language fidelity.
      </Para>

      <Para>
        The operating pattern is simple: <B>preserve evidence in the original language, normalize only the reasoning substrate, and localize the final action.</B> The original document remains the source of truth. The harness can translate, summarize, or reason in English if that improves model performance, but every material claim should point back to the original evidence. The operator should never have to trust a translation as the only artifact.
      </Para>

      <Para>
        That design leads to a different architecture than a one-shot multilingual prompt. The system needs language-labeled memory. It needs bilingual retrieval. It needs entity resolution that treats &ldquo;Kunde A,&rdquo; &ldquo;Customer A,&rdquo; and the customer&rsquo;s actual legal name as the same object without merging unrelated entities. It needs drafting policies for local tone. And it needs evaluation data drawn from the company&rsquo;s real work, not only from public benchmark tasks.
      </Para>

      <H3 id="practical-rules">Practical Rules</H3>

      <List>
        <li><B>Do not translate the archive.</B> Keep the original emails, files, and notes intact. Add translations and summaries as derived artifacts.</li>
        <li><B>Evaluate retrieval bilingually.</B> A Danish query should recover English evidence when relevant, and an English query should recover Danish evidence when relevant.</li>
        <li><B>Force citations back to source language.</B> If the model reasons over a translated summary, the final proposal should still cite the original sentence, file, or thread.</li>
        <li><B>Use disagreement as a signal.</B> Run a local-language pass and an English-normalized pass on important decisions. Escalate when they disagree materially.</li>
        <li><B>Test tone separately from facts.</B> A locally acceptable customer email is not only a correct email translated into Danish.</li>
      </List>

      <Para>
        The deeper rule is that English can be a tool inside the harness, not a workplace requirement for the operator. The user should not have to switch languages to get the best version of the system. The system should do the switching internally, with enough traceability that the operator can see what survived the trip.
      </Para>

      <H2 id="research-program">The Research Program</H2>

      <Para>
        For Qorpera, the next useful research paper is not another generic comparison of model scores by language. It is a measurement framework for operational language tax: how much capability, cost, and review burden changes when the same company workflow runs in the language the company actually uses.
      </Para>

      <Para>
        The benchmark would not start with public trivia. It would start with work artifacts: customer emails, invoice disputes, meeting reschedules, CRM updates, vendor questions, policy exceptions, and long project threads. Each task would have three runs: original-language execution, English-normalized execution, and a hybrid harness execution with source-preserving citations. The output would be judged on decision quality, evidence fidelity, tone, review time, and escalation accuracy.
      </Para>

      <Para>
        That is where the language tax becomes concrete. If English-normalized reasoning produces a better decision but worse customer tone, the harness should learn where to split the workflow. If local-language reasoning preserves tone but misses a cross-document dependency, the harness should add a retrieval pass. If both runs agree, the operator can review with more confidence. If they diverge, the system should surface the disagreement rather than hide it behind a fluent final answer.
      </Para>

      <Divider />

      <H2 id="what-changes">What Changes As Models Improve</H2>

      <Para>
        The tax will shrink. Model builders are already treating multilinguality as native capability rather than a side effect. Meta&rsquo;s <ArticleLink href="https://arxiv.org/abs/2407.21783">Llama 3 report</ArticleLink> frames multilinguality, long context, tool use, and reasoning as part of the model family&rsquo;s core design, and the rest of the frontier market is moving the same way. Better tokenizers, better multilingual post-training, larger vocabularies, and stronger evaluation will help.
      </Para>

      <Para>
        But the operational version of the tax will not disappear just because benchmark scores converge. A company&rsquo;s language is partly private. It lives in the relationship between its people, customers, files, and past decisions. No public model is trained on that, and no general benchmark measures whether the system understood that &ldquo;send it the usual way&rdquo; means one process for Customer X and a different process for Customer Y.
      </Para>

      <Para>
        That is why we view the language tax as a harness problem, not only a model problem. The model should keep improving. The harness still has to decide what to preserve, what to translate, what to cite, and when to ask the operator for help.
      </Para>

      <H2 id="conclusion">Conclusion</H2>

      <Para>
        Non-English companies should not accept a weaker AI operating system. They also should not solve the problem by forcing their work into English. The right design is more precise: preserve the company&rsquo;s language where it carries truth, use English or other normalized representations where they improve cognition, and return the work in the language where action happens.
      </Para>

      <Para>
        The language tax is paid in small places: an extra retrieval, a missing context clue, a draft that sounds foreign, a human reviewer who has to check the original document again. Those small costs compound. A serious knowledge-work harness should measure them, design around them, and make the language boundary visible instead of pretending it is gone.
      </Para>

      <ResearchSources />
      <RelatedResearch posts={relatedPosts} />
    </BlogPostShell>
  );
}

function LanguageTaxHero() {
  return (
    <div
      className="mx-auto aspect-[720/380] w-full max-w-[720px] overflow-hidden rounded-[24px]"
      style={{
        boxShadow:
          "0 1px 2px rgba(15,17,23,0.05), 0 14px 32px -8px rgba(15,17,23,0.12)",
      }}
    >
      <svg
        viewBox="0 0 720 380"
        className="block h-full w-full"
        role="img"
        aria-label="Two speech bubbles on warm paper: a large confident English bubble and a smaller faded non-English bubble connected by a dashed thought line."
      >
        <defs>
          <radialGradient id="lt-paper-a" cx="18%" cy="14%" r="62%">
            <stop offset="0%" stopColor="#f8d8d3" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#f8d8d3" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lt-paper-b" cx="85%" cy="90%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="720" height="380" fill="#f1c9c3" />
        <rect width="720" height="380" fill="url(#lt-paper-a)" />
        <rect width="720" height="380" fill="url(#lt-paper-b)" />

        <g>
          <rect
            x="130"
            y="95"
            width="270"
            height="150"
            rx="28"
            ry="28"
            fill="#f5f4f1"
            stroke="#0f1117"
            strokeWidth="2.6"
          />
          <polygon
            points="192,245 200,285 230,245"
            fill="#f5f4f1"
            stroke="#0f1117"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <text
            x="265"
            y="194"
            fontFamily="'Newsreader', Georgia, serif"
            fontSize="78"
            fontStyle="italic"
            fill="#0f1117"
            textAnchor="middle"
          >
            Aa
          </text>
        </g>

        <g opacity="0.42">
          <rect
            x="450"
            y="170"
            width="140"
            height="90"
            rx="18"
            ry="18"
            fill="#f5f4f1"
            stroke="#0f1117"
            strokeWidth="1.8"
          />
          <polygon
            points="488,260 498,288 518,260"
            fill="#f5f4f1"
            stroke="#0f1117"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <text
            x="520"
            y="228"
            fontFamily="'Newsreader', Georgia, serif"
            fontSize="42"
            fill="#0f1117"
            textAnchor="middle"
          >
            ??
          </text>
        </g>

        <g stroke="#0f1117" strokeWidth="1.3" strokeDasharray="2 6" fill="none" opacity="0.4">
          <path d="M 395 190 Q 425 170, 450 195" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

function ResearchSources() {
  return (
    <section className="mx-auto mt-16 max-w-[720px] border-t border-[var(--border)] pt-8">
      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--red-soft)]">
        Research base
      </p>
      <div className="mt-5 space-y-4">
        {sources.map((source) => (
          <div key={source.href}>
            <p className="font-sans text-[15px] font-semibold leading-[1.35] text-[var(--ink)]">
              <ArticleLink href={source.href}>{source.title}</ArticleLink>
            </p>
            <p className="mt-1 font-serif text-[16px] leading-[1.45] text-[var(--ink-soft)]">
              {source.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function RelatedResearch({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="mx-auto mt-24 max-w-[720px]">
      <div className="mb-8 flex items-center gap-4">
        <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--red-soft)]">
          Keep reading
        </p>
        <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {posts.map((related) => (
          <a
            key={related.slug}
            href={`/blog/${related.slug}`}
            className="group block border border-[var(--border)] bg-[var(--surface-warm)] p-6 no-underline shadow-[0_2px_6px_rgba(15,17,23,0.05)] transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-[var(--ink)]/50 hover:shadow-[0_18px_40px_rgba(15,17,23,0.12)]"
          >
            <p className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[var(--ink-muted)]">
              {related.kicker} / {related.readingTime}
            </p>
            <h3 className="mt-5 font-serif text-[25px] italic leading-[1.08] tracking-[-0.02em] text-[var(--ink)] decoration-[var(--ink)]/40 underline-offset-[5px] group-hover:underline">
              {related.title}
            </h3>
            <p className="mt-3 line-clamp-3 font-serif text-[15px] leading-[1.45] text-[var(--ink-soft)]">
              {related.deck}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
