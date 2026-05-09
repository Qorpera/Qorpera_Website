export type InspirationShot = {
  start: number;
  end: number;
  label: string;
  sceneType: string;
  motion: string;
  ui: string;
  reuseForAtlas: string;
  tags: string[];
  avoid?: string;
};

export type InspirationItem = {
  provider: string;
  title: string;
  date: string;
  type: string;
  url: string;
  videoId?: string;
  videoStart?: number;
  videoSrc?: string;
  poster?: string;
  focus: string;
  cues: string[];
  accent: string;
  shots?: InspirationShot[];
};

export type InspirationSection = {
  title: string;
  eyebrow: string;
  items: InspirationItem[];
};

export const inspirationSections: InspirationSection[] = [
  {
    title: "Claude Platform Demos",
    eyebrow: "Anthropic",
    items: [
      {
        provider: "Anthropic",
        title: "Claude Design",
        date: "Apr 2026",
        type: "Visual creation demo",
        url: "https://www.anthropic.com/news/claude-design-anthropic-labs",
        videoId: "t_LBECIQQqs",
        focus: "Prompt to polished visual artifact with a collaborative design canvas.",
        cues: ["artifact-first reveal", "visual iteration", "creator workflow"],
        accent: "#d97757",
        shots: [
          {
            start: 0,
            end: 5,
            label: "Mode cue into prompt",
            sceneType: "cold open",
            motion: "A single product mode is selected, the cursor confirms it, and the prompt surface arrives without an explanatory title card.",
            ui: "The chosen mode and prompt card do the framing; the viewer understands what is about to be made from the controls themselves.",
            reuseForAtlas: "Open on Atlas mode, attach Logo Land ApS as live context, and let the prompt define the task.",
            tags: ["mode-cue", "prompt-card", "no-prelude"],
          },
          {
            start: 5,
            end: 13,
            label: "Output appears under the request",
            sceneType: "instant artifact reveal",
            motion: "The send click is followed by an immediate generated surface behind the prompt, then the interface resolves into the working canvas.",
            ui: "The value is the artifact showing up instantly; status cards sit on top without stealing the scene.",
            reuseForAtlas: "Make the company map and first artifact appear as the result of the request, not as setup steps.",
            tags: ["send-click", "artifact-under-prompt", "instant-result"],
          },
          {
            start: 13,
            end: 24,
            label: "Artifact changes in-place",
            sceneType: "artifact reveal",
            motion: "The artifact remains stable while local changes create the sense of progress.",
            ui: "The output is not a chat response; it is a working object with visible state changes.",
            reuseForAtlas: "Model the account brief and outreach email as durable panels that update in-place.",
            tags: ["artifact-reveal", "state-change", "working-object"],
          },
          {
            start: 24,
            end: 36,
            label: "Dense capability montage",
            sceneType: "fast montage",
            motion: "Quick cuts move across features without fully explaining each one.",
            ui: "Multiple design surfaces and controls flash by, connected by consistent product chrome.",
            reuseForAtlas: "Save this for the later 55-second showcase; it is too compressed for the first task scene.",
            tags: ["fast-cut", "capability-montage", "consistent-chrome"],
            avoid: "Do not use this density before the viewer understands the task.",
          },
        ],
      },
      {
        provider: "Anthropic",
        title: "Claude Code on the web",
        date: "Oct 2025",
        type: "Parallel task UI",
        url: "https://www.anthropic.com/news/claude-code-on-the-web",
        videoId: "s-avRazvmLg",
        focus: "Browser-based coding tasks that run in parallel while the user supervises progress.",
        cues: ["parallel cards", "background progress", "review handoff"],
        accent: "#6f86c8",
        shots: [
          {
            start: 0,
            end: 7,
            label: "Task list establishes parallel work",
            sceneType: "workspace overview",
            motion: "Calm framing shows multiple tasks as separate work units before diving into one.",
            ui: "A left-side task/session list makes background work legible.",
            reuseForAtlas: "Useful for later when Atlas shows multiple company tasks or artifacts running side by side.",
            tags: ["parallel-work", "session-list", "overview"],
          },
          {
            start: 7,
            end: 18,
            label: "One task opens into progress",
            sceneType: "task drilldown",
            motion: "The view shifts from list to active detail, keeping the work item anchored.",
            ui: "Status, file/activity updates, and conversational notes appear in the same surface.",
            reuseForAtlas: "Use this logic for the Atlas working strip before the first artifact appears.",
            tags: ["drilldown", "progress-state", "status-visible"],
          },
          {
            start: 18,
            end: 31,
            label: "Background agent produces evidence",
            sceneType: "agent progress",
            motion: "Progress accumulates through visible steps rather than a generic spinner.",
            ui: "The agent writes, checks, and reports progress in discrete rows.",
            reuseForAtlas: "Replace generic loading with specific steps like 'reading company map' and 'ranking outreach criteria'.",
            tags: ["agent-steps", "evidence", "no-spinner"],
          },
          {
            start: 31,
            end: 44,
            label: "Review handoff",
            sceneType: "human review",
            motion: "The pacing slows as work becomes inspectable.",
            ui: "Output lands as something the user can review and accept, not a one-off answer.",
            reuseForAtlas: "Good model for artifact one becoming inspectable before split view opens artifact two.",
            tags: ["review-handoff", "inspectable-output", "artifact"],
          },
        ],
      },
      {
        provider: "Claude",
        title: "Claude in Chrome",
        date: "Aug 2025",
        type: "Browser agent demo",
        url: "https://claude.com/blog/claude-for-chrome",
        videoId: "rBJnWMD0Pho",
        focus: "An agent that sees a webpage, asks for permissions, and acts inside the browser.",
        cues: ["sidecar control", "permissions", "browser context"],
        accent: "#7b8a63",
      },
    ],
  },
  {
    title: "Microsoft Copilot Demos",
    eyebrow: "Microsoft",
    items: [
      {
        provider: "Microsoft 365 Copilot",
        title: "Meet Copilot",
        date: "Mar 2026",
        type: "Product tutorial",
        url: "https://support.microsoft.com/en-us/topic/copilot-tutorial-meet-microsoft-365-copilot-31a8881d-1a1e-4574-83df-2cbcc24e89ac",
        videoSrc: "https://videoencodingpublic-hgeaeyeba8gycee3.b01.azurefd.net/public-0089ee2f-25b3-41ad-8cf1-e19a0c437aac/Meet_Microsoft_365_Copilot_V4_1773037035272_1920x1080.mp4",
        poster: "https://videoencodingpublic-hgeaeyeba8gycee3.b01.azurefd.net/public-0089ee2f-25b3-41ad-8cf1-e19a0c437aac/Thumbnail_Meet_Microsoft_365_Copilot_w800.png",
        focus: "A compact Microsoft walkthrough of the current Microsoft 365 Copilot home, chat, and app-connected work surface.",
        cues: ["app carousel", "work context", "native app cuts"],
        accent: "#5b8dd6",
        shots: [
          {
            start: 0,
            end: 8,
            label: "Clear role framing",
            sceneType: "product framing",
            motion: "The tutorial starts broad and simple before moving into the interface.",
            ui: "Copilot is positioned as a work surface tied to Microsoft 365 context.",
            reuseForAtlas: "Use only a very short equivalent line: public Atlas first, then company-connected context.",
            tags: ["framing", "work-context", "intro"],
            avoid: "Do not let narration slow the Atlas opening; our demo needs faster visual proof.",
          },
          {
            start: 8,
            end: 20,
            label: "Home surface and prompt entry",
            sceneType: "main workspace",
            motion: "The camera stays steady while UI affordances explain where to start.",
            ui: "Prompt field and suggested work entry points are immediately visible.",
            reuseForAtlas: "Aligns with our zoom into the Atlas chatbox and send button lighting up.",
            tags: ["home-surface", "prompt-entry", "steady-camera"],
          },
          {
            start: 20,
            end: 36,
            label: "App-native context",
            sceneType: "connected apps",
            motion: "Cuts move between Microsoft surfaces to imply one shared work graph.",
            ui: "Documents, chat, meetings, and app context appear as connected inputs.",
            reuseForAtlas: "Good later-showcase pattern for 'connect tools' after the public Atlas sequence.",
            tags: ["connected-tools", "work-graph", "native-apps"],
          },
          {
            start: 36,
            end: 54,
            label: "Output becomes work product",
            sceneType: "artifact output",
            motion: "The sequence moves from request to generated work with restrained transitions.",
            ui: "The result looks like business output, not a novelty response.",
            reuseForAtlas: "Use for the two-artifact task: account brief first, outreach email second.",
            tags: ["business-output", "artifact", "task-completion"],
          },
        ],
      },
      {
        provider: "Copilot Studio",
        title: "Computer use",
        date: "Sep 2025",
        type: "UI automation demo",
        url: "https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/computer-use-is-now-in-public-preview-in-microsoft-copilot-studio/",
        videoId: "lWCbtGHlw9I",
        focus: "Hosted browser and desktop app automation for workflows without APIs.",
        cues: ["visible actions", "credential gates", "run monitor"],
        accent: "#c37d58",
      },
      {
        provider: "Microsoft Mechanics",
        title: "Copilot Wave Two video",
        date: "Sep 2024",
        type: "Long-form walkthrough",
        url: "https://www.youtube.com/watch?v=u7RtGa0erU8",
        videoId: "u7RtGa0erU8",
        focus: "Business Chat, Copilot Pages, Excel analysis, OneDrive compare, and agent creation.",
        cues: ["chaptered demo", "screen narration", "feature sequence"],
        accent: "#4f8bc7",
      },
    ],
  },
  {
    title: "Other AI Workspace References",
    eyebrow: "Broader field",
    items: [
      {
        provider: "OpenAI",
        title: "ChatGPT agent",
        date: "Jul 2025",
        type: "Research to action",
        url: "https://openai.com/blog/introducing-chatgpt-agent/",
        videoId: "1jn_RpbPbEc",
        focus: "Unified browser, research, code, and artifact creation in one agentic flow.",
        cues: ["tool switching", "editable outputs", "end-to-end task"],
        accent: "#8c7a68",
        shots: [
          {
            start: 0,
            end: 9,
            label: "One request sets a full task",
            sceneType: "task setup",
            motion: "The opening frames compress intent into one clear user request.",
            ui: "The system is framed as an agent that can plan and act across tools.",
            reuseForAtlas: "Use this for our task wording: one concrete request with two expected artifacts.",
            tags: ["single-request", "agent-task", "clear-goal"],
          },
          {
            start: 9,
            end: 24,
            label: "Tool switching montage",
            sceneType: "agent tool use",
            motion: "Fast cuts imply cross-tool competence without dwelling on each surface.",
            ui: "Browser, analysis, and document-like surfaces appear as parts of one flow.",
            reuseForAtlas: "Strong model for the later 'connect your tools' section, not the first quiet desktop zoom.",
            tags: ["tool-switching", "fast-cut", "multi-surface"],
          },
          {
            start: 24,
            end: 42,
            label: "Visible intermediate work",
            sceneType: "agent reasoning trace",
            motion: "The demo shows enough intermediate state to make the final output credible.",
            ui: "Progress is represented through concrete actions and artifacts.",
            reuseForAtlas: "Use in Atlas working state: show steps that explain why the output is grounded.",
            tags: ["intermediate-work", "credibility", "progress"],
          },
          {
            start: 42,
            end: 58,
            label: "Final answer as deliverable",
            sceneType: "deliverable reveal",
            motion: "The pacing resolves into the created output.",
            ui: "The result reads as a completed work item rather than a chat reply.",
            reuseForAtlas: "Directly maps to the second artifact reveal in split-screen.",
            tags: ["deliverable", "artifact-reveal", "completion"],
          },
        ],
      },
      {
        provider: "Google",
        title: "NotebookLM Video Overviews",
        date: "Jul 2025",
        type: "Generated media artifact",
        url: "https://blog.google/technology/google-labs/notebooklm-video-overviews-studio-upgrades/",
        videoId: "t_xK7QG4ews",
        focus: "Source material becomes narrated slides and multiple reusable study artifacts.",
        cues: ["source-to-artifact", "studio panel", "artifact variants"],
        accent: "#8d7bd3",
      },
      {
        provider: "Perplexity",
        title: "Comet",
        date: "Current",
        type: "AI browser",
        url: "https://www.perplexity.ai/comet",
        videoId: "P0Wi0koXy3Y",
        focus: "A browser with a sidecar assistant that understands pages and can work across tabs.",
        cues: ["assistant sidecar", "tab context", "browser-native actions"],
        accent: "#4c9fa6",
      },
      {
        provider: "Notion",
        title: "Custom Agents",
        date: "Feb 2026",
        type: "Team automation",
        url: "https://www.notion.com/blog/introducing-custom-agents",
        videoId: "mpRR6zu5LDw",
        focus: "Recurring work handled by shared agents across Notion, Slack, Mail, Calendar, Figma, Linear, and MCP.",
        cues: ["night-shift metaphor", "trigger setup", "team-scale automations"],
        accent: "#a77568",
      },
      {
        provider: "GitHub",
        title: "Copilot coding agent",
        date: "Sep 2025",
        type: "Async developer agent",
        url: "https://github.blog/changelog/2025-09-25-copilot-coding-agent-is-now-generally-available",
        videoId: "S1ch_6fjp5M",
        focus: "Issue assignment to draft pull request with review loops and background execution.",
        cues: ["assign task", "draft PR", "review feedback"],
        accent: "#687db5",
      },
    ],
  },
];

export const playableItems = inspirationSections.flatMap((section) => section.items).filter((item) => item.videoId || item.videoSrc);
