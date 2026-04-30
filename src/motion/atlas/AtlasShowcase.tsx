import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ATLAS_BEATS, type AtlasBeatId } from "./config";
import { currentBeat, frameProgress } from "./timing";

type AtlasShowcaseProps = {
  debug?: boolean;
};

type AtlasShowcaseFrameProps = AtlasShowcaseProps & {
  frame: number;
};

type CursorPoint = {
  frame: number;
  x: number;
  y: number;
  opacity: number;
  scale?: number;
};

const cream = "#fbfaf6";
const ink = "#111111";
const accent = "#d25845";
const green = "#57a773";
const teal = "#56c7b8";
const taskText =
  "Build a sales-ready outreach plan for the new logo designs. Include direct personalized emails to each outreach prospect. Additionally, draft a brief with the sales approach you've taken.";
const taskFirstSentenceLength = taskText.indexOf(".") + 1;
const taskSecondSentenceLength = taskText.indexOf(".", taskFirstSentenceLength) + 1;
const typingCharsPerFrame = 2.75;
const typingSentencePauseFrames = 12;
const firstTypingStart = 112;
const firstTypingEnd = firstTypingStart + Math.ceil(taskFirstSentenceLength / typingCharsPerFrame);
const secondTypingStart = firstTypingEnd + typingSentencePauseFrames;
const secondTypingEnd = secondTypingStart + Math.ceil((taskSecondSentenceLength - taskFirstSentenceLength) / typingCharsPerFrame);
const thirdTypingStart = secondTypingEnd + typingSentencePauseFrames;
const thirdTypingEnd = thirdTypingStart + Math.ceil((taskText.length - taskSecondSentenceLength) / typingCharsPerFrame);

const processingTasks = [
  {
    label: "Define best-fit customer groups",
    detail: "Signage buyers, packaging teams, venue operators",
    start: 570,
    end: 625,
  },
  {
    label: "Prioritize reachable accounts",
    detail: "Rank by fit, urgency, and likely response",
    start: 625,
    end: 690,
  },
  {
    label: "Write personalized emails",
    detail: "Direct hooks, proof points, and next-step CTA",
    start: 690,
    end: 760,
  },
  {
    label: "Build execution dashboard",
    detail: "Tasks, owners, timing, and sign-up forecast",
    start: 760,
    end: 830,
  },
];

const customers = [
  {
    name: "Nordic Signage Co.",
    segment: "regional signage team",
    score: 96,
    angle: "Multi-site retail launches need faster brand asset handoffs",
    status: "Priority",
  },
  {
    name: "PackLab Copenhagen",
    segment: "packaging producer",
    score: 91,
    angle: "New product runs create repeat design coordination",
    status: "Ready",
  },
  {
    name: "Event Graphics CPH",
    segment: "event production",
    score: 88,
    angle: "Seasonal campaigns need short-turnaround visual systems",
    status: "Ready",
  },
  {
    name: "Wayfinding Works",
    segment: "facility graphics",
    score: 84,
    angle: "Public-space projects benefit from reliable brand standards",
    status: "Review",
  },
];

const emailLines = [
  "Hi Maja — noticed Nordic Signage is supporting more retail rollout work across Copenhagen.",
  "Logo Land helps teams keep signs, campaign graphics, and brand files aligned when launches move quickly.",
  "Worth comparing notes on one upcoming rollout where handoffs are currently slowing the team down?",
];

const executionSteps = [
  "Send 42 first-touch emails to highest-fit accounts",
  "Follow up on opens after 3 business days",
  "Route positive replies into a founder review queue",
  "Update the forecast from reply and meeting data",
];

const forecastBars = [
  { label: "Week 1", value: 36 },
  { label: "Week 2", value: 58 },
  { label: "Week 3", value: 74 },
  { label: "Week 4", value: 88 },
];

export function AtlasShowcase({ debug = false }: AtlasShowcaseProps) {
  const frame = useCurrentFrame();
  return (
    <>
      <AtlasShowcaseFrame frame={frame} debug={debug} />
      <Audio src={staticFile("demos/atlas-showcase-audio.wav")} volume={0.9} />
    </>
  );
}

export function AtlasShowcaseFrame({ frame, debug = false }: AtlasShowcaseFrameProps) {
  const beat = currentBeat(frame);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        backgroundColor: cream,
        color: ink,
        fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <OpeningScene frame={frame} />
      <DemoCursor frame={frame} />
      {debug ? <DebugOverlay frame={frame} beat={beat} /> : null}
    </AbsoluteFill>
  );
}

function OpeningScene({ frame }: { frame: number }) {
  const workspaceIn = frameProgress(frame, 414, 442, Easing.out(Easing.cubic));

  return (
    <div style={styles.stage}>
      <SoftField frame={frame} />
      <PromptBackdrop frame={frame} />
      <PromptCard frame={frame} />
      <AtlasWorkspace frame={frame} progress={workspaceIn} />
      <FloatingStatus frame={frame} />
      <DirectionCaption frame={frame} />
    </div>
  );
}

function SoftField({ frame }: { frame: number }) {
  const warm = frameProgress(frame, 184, 520, Easing.out(Easing.cubic));
  const sweep = interpolate(frame, [0, 1600], [-16, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <div
        style={{
          ...styles.baseGlow,
          opacity: 0.34 + warm * 0.26,
          transform: `translate(-50%, -50%) rotate(${sweep}deg) scale(${0.94 + warm * 0.1})`,
        }}
      />
      <div
        style={{
          ...styles.resultWash,
          opacity: warm,
        }}
      />
    </>
  );
}

function PromptBackdrop({ frame }: { frame: number }) {
  const inProgress = frameProgress(frame, 52, 66, Easing.out(Easing.cubic));
  const outProgress = frameProgress(frame, 400, 414, Easing.in(Easing.cubic));
  const energy = frameProgress(frame, 112, 356, Easing.out(Easing.quad));
  const sendFlash = frameProgress(frame, 238, 248, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, 248, 270));

  return (
    <div
      style={{
        ...styles.promptBackdrop,
        opacity: inProgress * (1 - outProgress),
        background:
          `radial-gradient(circle at 62% 48%, rgba(210,88,69,${0.16 + energy * 0.2 + sendFlash * 0.22}), rgba(210,88,69,0) 34%), ` +
          `radial-gradient(circle at 36% 68%, rgba(86,199,184,${0.06 + energy * 0.12}), rgba(86,199,184,0) 32%), #050505`,
      }}
    />
  );
}

function PromptCard({ frame }: { frame: number }) {
  const surfaceIn = frameProgress(frame, 0, 18, Easing.out(Easing.cubic));
  const morph = frameProgress(frame, 50, 60, Easing.out(Easing.cubic));
  const modeOut = frameProgress(frame, 50, 56, Easing.out(Easing.cubic));
  const contentIn = frameProgress(frame, 56, 68, Easing.out(Easing.cubic));
  const placeholderOut = frameProgress(frame, 106, 112, Easing.out(Easing.cubic));
  const typedLength = getTypedLength(frame);
  const typedProgress = typedLength / taskText.length;
  const typed = taskText.slice(0, typedLength);
  const hasText = typed.length > 0 || frame >= 179;
  const clickPulse = frameProgress(frame, 42, 50, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, 50, 64));
  const compact = frameProgress(frame, 238, 248, Easing.out(Easing.cubic));
  const promptExit = frameProgress(frame, 238, 242, Easing.out(Easing.cubic));
  const statusShrink = frameProgress(frame, 248, 356, Easing.out(Easing.cubic));
  const square = frameProgress(frame, 360, 374, Easing.out(Easing.cubic));
  const buttonWiggle = frame >= 374 && frame < 394 ? Math.sin((frame - 374) / 3.2) : 0;
  const jump = frameProgress(frame, 386, 400, Easing.out(Easing.cubic));
  const collapse = frameProgress(frame, 400, 414, Easing.in(Easing.cubic));
  const chatWidth = interpolate(morph, [0, 1], [1300, 1480]);
  const workWidth = interpolate(statusShrink, [0, 1], [690, 520]);
  const compactWidth = interpolate(compact, [0, 1], [chatWidth, workWidth]);
  const width = interpolate(square, [0, 1], [compactWidth, 136]);
  const chatHeight = interpolate(morph, [0, 1], [430, 600]);
  const workHeight = interpolate(statusShrink, [0, 1], [156, 120]);
  const compactHeight = interpolate(compact, [0, 1], [chatHeight, workHeight]);
  const minHeight = interpolate(square, [0, 1], [compactHeight, 136]);
  const chatRadius = interpolate(morph, [0, 1], [96, 40]);
  const workRadius = interpolate(statusShrink, [0, 1], [30, 24]);
  const compactRadius = interpolate(compact, [0, 1], [chatRadius, workRadius]);
  const borderRadius = interpolate(square, [0, 1], [compactRadius, 34]);
  const padding = interpolate(square, [0, 1], [interpolate(compact, [0, 1], [54, 24]), 18]);
  const cardScale = (0.96 + surfaceIn * 0.04 + clickPulse * 0.018 + square * buttonWiggle * 0.012) * (1 - collapse * 0.42);
  const statusRise = compact * statusShrink * 74;
  const cardY = interpolate(morph, [0, 1], [-22, 0]) - statusRise - Math.sin(jump * Math.PI) * 42 - collapse * 74;
  const sendFlash = frameProgress(frame, 238, 248, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, 248, 270));
  const energy = Math.max(typedProgress * 0.88, sendFlash);
  const morphSheen = frameProgress(frame, 50, 60, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, 60, 78));
  const sendSheen = sendFlash;
  const sheen = Math.max(morphSheen, sendSheen);
  const sheenX = interpolate(frame, [50, 78], [-360, 1120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        ...styles.promptCard,
        width,
        height: minHeight,
        minHeight,
        padding,
        borderRadius,
        opacity: surfaceIn * (1 - collapse),
        transform: `translate(-50%, -50%) translateY(${cardY}px) scale(${cardScale})`,
        borderWidth: interpolate(morph, [0, 1], [4, 1]),
        borderColor: `rgba(${Math.round(150 + (255 - 150) * morph)},${Math.round(150 + (255 - 150) * morph)},${Math.round(150 + (255 - 150) * morph)},${0.14 + energy * 0.18})`,
        background: "#fff",
        boxShadow: `0 ${44 * morph}px ${140 * morph}px -48px rgba(0,0,0,${0.92 * morph}), 0 0 0 ${10 + 10 * clickPulse}px rgba(17,17,17,${(1 - morph) * 0.1}), 0 0 0 ${22 + 24 * clickPulse}px rgba(17,17,17,${(1 - morph) * 0.045}), 0 0 ${50 + energy * 80}px rgba(210,88,69,${energy * 0.2})`,
      }}
    >
      <div
        style={{
          ...styles.promptSheen,
          opacity: sheen,
          transform: `translateX(${sheenX}px) rotate(11deg)`,
        }}
      />
      <div
        style={{
          ...styles.modeInside,
          opacity: (1 - modeOut) * (1 - compact),
          transform: `translate(-50%, -50%) scale(${1 - modeOut * 0.08})`,
        }}
      >
        <span>Qorpera Atlas</span>
      </div>
      <div
        style={{
          ...styles.clickBloom,
          opacity: clickPulse,
          transform: `translate(-50%, -50%) scale(${0.68 + clickPulse * 0.92})`,
        }}
      />
      <div
        style={{
          ...styles.promptContent,
          opacity: contentIn * (1 - promptExit),
          transform: `translateY(${18 * (1 - contentIn) - promptExit * 18}px) scale(${1 - promptExit * 0.035})`,
        }}
      >
        <div style={styles.extensionHeader}>
          <span style={styles.extensionHeaderLabel}>Company profile:</span>
          <span style={styles.extensionHeaderName}>Logo Land ApS</span>
        </div>
        <div style={styles.promptText}>
          {typed ? (
            <>
              {typed}
              {frame < 238 ? <span style={styles.caret}>|</span> : null}
            </>
          ) : (
            <DancingPlaceholder frame={frame} out={placeholderOut} />
          )}
        </div>
        <div style={styles.promptActions}>
          <ToolButton>
            <PaperclipGlyph />
          </ToolButton>
          <ToolButton>
            <FolderGlyph />
          </ToolButton>
          <ToolButton>
            <TaskGlyph />
          </ToolButton>
          <span
            style={{
              ...styles.sendButton,
              backgroundColor: hasText ? "rgba(214,96,72,.98)" : "rgba(17,17,17,.08)",
              color: hasText ? "#fff" : "rgba(17,17,17,.34)",
              boxShadow: "none",
              transform: `scale(${1 + sendFlash * 0.04})`,
            }}
          >
            <SendArrow />
            Send
          </span>
        </div>
      </div>
      <WorkingStatusContent frame={frame} compact={compact} square={square} collapse={collapse} />
    </div>
  );
}

function DancingPlaceholder({ frame, out }: { frame: number; out: number }) {
  const words = "Ask Atlas to help on your work with company context...".split(" ");

  return (
    <span
      style={{
        ...styles.placeholderText,
        opacity: 1 - out,
        transform: `translateY(${-out * 8}px)`,
        textShadow: "0 0 14px rgba(17,17,17,.05)",
      }}
    >
      {words.map((word, index) => {
        const crestIn = frameProgress(frame, 88 + index * 0.75, 92 + index * 0.75, Easing.out(Easing.cubic));
        const crestOut = frameProgress(frame, 92 + index * 0.75, 100 + index * 0.75, Easing.inOut(Easing.cubic));
        const wave = crestIn * (1 - crestOut) * (1 - out);
        const lift = -6 * wave;

        return (
          <span
            key={`${word}-${index}`}
            style={{
              display: "inline-block",
              marginRight: index === words.length - 1 ? 0 : 10,
              opacity: 0.92 + wave * 0.08,
              transform: `translateY(${lift}px)`,
            }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}

function getTypedLength(frame: number) {
  if (frame < firstTypingStart) return 0;
  if (frame < firstTypingEnd) return Math.min(taskFirstSentenceLength, Math.ceil((frame - firstTypingStart) * typingCharsPerFrame));
  if (frame < secondTypingStart) return taskFirstSentenceLength;
  if (frame < secondTypingEnd) {
    return Math.min(taskSecondSentenceLength, taskFirstSentenceLength + Math.ceil((frame - secondTypingStart) * typingCharsPerFrame));
  }
  if (frame < thirdTypingStart) return taskSecondSentenceLength;
  if (frame < thirdTypingEnd) {
    return Math.min(taskText.length, taskSecondSentenceLength + Math.ceil((frame - thirdTypingStart) * typingCharsPerFrame));
  }
  return taskText.length;
}

function WorkingStatusContent({ frame, compact, square, collapse }: { frame: number; compact: number; square: number; collapse: number }) {
  const statuses = [
    { start: 248, end: 275, label: "Reading Logo Land", mode: "reading" },
    { start: 275, end: 302, label: "Mapping customers", mode: "mapping" },
    { start: 302, end: 329, label: "Writing outreach", mode: "writing" },
    { start: 329, end: 356, label: "Briefing sales", mode: "briefing" },
  ];
  const current = statuses.find((status) => frame >= status.start && frame < status.end) ?? statuses[statuses.length - 1];
  const statusProgress = frameProgress(frame, current.start, current.end, Easing.inOut(Easing.cubic));
  const statusIn = frameProgress(frame, current.start, current.start + 4, Easing.out(Easing.cubic));
  const statusOut = frameProgress(frame, current.end - 4, current.end, Easing.in(Easing.cubic));
  const contentOpacity = compact * (1 - collapse);
  const textOpacity = contentOpacity * (1 - square) * statusIn * (1 - statusOut);
  const checkIn = frameProgress(frame, 364, 374, Easing.out(Easing.cubic)) * (1 - collapse);

  return (
    <div
      style={{
        ...styles.workingContent,
        opacity: contentOpacity,
        transform: `translate(-50%, -50%) scale(${0.96 + compact * 0.04 + square * 0.04})`,
      }}
    >
      <div style={styles.workingStatusGroup}>
        <span
          style={{
            ...styles.workingStatusText,
            opacity: textOpacity,
            maxWidth: 520 * (1 - square),
            transform: `translateY(${(1 - statusIn) * 12 - statusOut * 8}px) scale(${0.97 + statusIn * 0.03})`,
          }}
        >
          <AnimatedStatusText label={current.label} mode={current.mode as WorkingStatusMode} progress={statusProgress} frame={frame} />
        </span>
        <span
          style={{
            ...styles.squareCheck,
            opacity: contentOpacity * checkIn,
            transform: `translate(-50%, -50%) scale(${0.62 + checkIn * 0.38})`,
          }}
        >
          <CheckGlyph color="rgba(17,17,17,.84)" size={62} strokeWidth={2.5} />
        </span>
      </div>
    </div>
  );
}

type WorkingStatusMode = "reading" | "mapping" | "writing" | "briefing";

function AnimatedStatusText({
  label,
  mode,
  progress,
  frame,
}: {
  label: string;
  mode: WorkingStatusMode;
  progress: number;
  frame: number;
}) {
  const dotCount = Math.min(3, Math.max(1, Math.floor(progress * 4)));
  const text = `${label}${".".repeat(dotCount)}`;
  const chars = text.split("");

  return (
    <span style={styles.animatedStatusText}>
      {chars.map((char, index) => {
        const isDot = char === ".";
        const charIn = frameProgress(progress, index * 0.012, 0.18 + index * 0.012, Easing.out(Easing.cubic));
        const spread = mode === "mapping" ? Math.sin(progress * Math.PI) : 0;
        const writeHop = isDot && mode === "writing" ? Math.sin(Math.min(1, Math.max(0, progress * 4 - (dotCount - 1))) * Math.PI) : 0;
        const briefingSettle = mode === "briefing" ? Math.sin((1 - progress) * Math.PI) : 0;
        const hash = Math.sin((index + 1) * 23.17);
        const centerOffset = index - (chars.length - 1) / 2;
        const x = hash * (1 - charIn) * 10 + (mode === "mapping" ? centerOffset * spread * 0.45 : 0);
        const y = (1 - charIn) * 10 - writeHop * 5 + briefingSettle * hash * 2.2 + (mode === "mapping" ? Math.sin(progress * Math.PI * 2 + index * 0.34) * spread * 0.8 : 0);
        const scale = 0.94 + charIn * 0.06 + spread * 0.018 + (mode === "reading" ? Math.sin(frame / 5 + index * 0.28) * 0.006 : 0);
        const opacity = charIn;

        return (
          <span
            key={`${char}-${index}`}
            style={{
              display: "inline-block",
              opacity,
              transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(${hash * briefingSettle * 2}deg)`,
            }}
          >
            {char === " " ? "\u00a0" : char}
          </span>
        );
      })}
    </span>
  );
}

function AtlasWorkspace({ frame, progress }: { frame: number; progress: number }) {
  const surfaceScale = 0.96 + progress * 0.04;
  const dashboardIn = frameProgress(frame, 700, 790, Easing.out(Easing.cubic));
  const ribbonIn = frameProgress(frame, 1240, 1320, Easing.out(Easing.cubic));

  return (
    <div
      style={{
        ...styles.workspaceShell,
        opacity: progress,
        transform: `translate(-50%, -50%) translateY(${34 * (1 - progress)}px) scale(${surfaceScale})`,
      }}
    >
      <AtlasChrome frame={frame} />
      <div style={styles.workspaceCanvas}>
        <ProcessingBoard frame={frame} />
        <div
          style={{
            ...styles.dashboardGrid,
            opacity: dashboardIn,
            transform: `translateY(${36 * (1 - dashboardIn)}px)`,
          }}
        >
          <CustomerOutreachPanel frame={frame} />
          <EmailPanel frame={frame} />
          <ForecastPanel frame={frame} />
          <ExecutionPlanPanel frame={frame} />
        </div>
        <div
          style={{
            ...styles.outcomeRibbon,
            opacity: ribbonIn,
            transform: `translateX(-50%) translateY(${18 * (1 - ribbonIn)}px)`,
          }}
        >
          <span style={styles.ribbonMetric}>42 customers</span>
          <span>direct outreach plan ready</span>
          <span style={styles.ribbonMetric}>18-27 expected sign-ups</span>
        </div>
      </div>
    </div>
  );
}

function AtlasChrome({ frame }: { frame: number }) {
  const dashboardTab = frameProgress(frame, 690, 780, Easing.out(Easing.cubic));

  return (
    <div style={styles.atlasChrome}>
      <span style={styles.atlasWordmark}>
        Qorpera Atlas
      </span>
      <span style={styles.chromeButton}>
        <SquareGlyph />
      </span>
      <span style={styles.chromeButton}>
        <GridGlyph />
      </span>
      <span style={styles.activeTab}>
        <ChatBubbleGlyph />
        Outreach plan
      </span>
      <span
        style={{
          ...styles.darkTab,
          opacity: dashboardTab,
          width: 164 * dashboardTab,
          paddingLeft: 14 * dashboardTab,
          paddingRight: 14 * dashboardTab,
        }}
      >
        <GridGlyph />
        Dashboard
      </span>
      <span style={{ ...styles.newPlus, transform: `translateX(${-132 * (1 - dashboardTab)}px)` }}>New +</span>
      <span style={{ flex: 1 }} />
      <span style={styles.statusOrb} />
      <span style={styles.companyPill}>Logo Land ApS</span>
      <span style={styles.loginPill}>Use company email</span>
    </div>
  );
}

function ProcessingBoard({ frame }: { frame: number }) {
  const boardIn = frameProgress(frame, 548, 586, Easing.out(Easing.cubic));
  const progress = frameProgress(frame, 548, 830, Easing.out(Easing.cubic));
  const shimmer = interpolate(frame % 120, [0, 120], [-260, 980]);

  return (
    <section
      style={{
        ...styles.processingBoard,
        opacity: boardIn,
        transform: `translateY(${22 * (1 - boardIn)}px) scale(${0.99 + boardIn * 0.01})`,
      }}
    >
      <div style={{ ...styles.processingShimmer, transform: `translateX(${shimmer}px) rotate(12deg)` }} />
      <div style={styles.processingHeader}>
        <div>
          <div style={styles.kicker}>Processing plan</div>
          <h2 style={styles.processingTitle}>Turning company context into outreach work</h2>
        </div>
        <div style={styles.processingProgress}>
          <span>{Math.round(progress * 100)}%</span>
          <div style={styles.progressTrack}>
            <span style={{ ...styles.progressFill, width: `${progress * 100}%` }} />
          </div>
        </div>
      </div>
      <div style={styles.taskGrid}>
        {processingTasks.map((task, index) => (
        <TaskCard key={task.label} frame={frame} index={index} {...task} />
        ))}
      </div>
    </section>
  );
}

function TaskCard({
  frame,
  index,
  label,
  detail,
  start,
  end,
}: {
  frame: number;
  index: number;
  label: string;
  detail: string;
  start: number;
  end: number;
}) {
  const inProgress = frameProgress(frame, 570 + index * 20, 612 + index * 20, Easing.out(Easing.cubic));
  const taskProgress = frameProgress(frame, start, end, Easing.out(Easing.cubic));
  const complete = frame >= end;
  const active = frame >= start && frame < end;
  const pulse = active ? 0.5 + Math.sin(frame / 7) * 0.5 : 0;

  return (
    <div
      style={{
        ...styles.taskCard,
        opacity: inProgress,
        transform: `translateY(${18 * (1 - inProgress)}px)`,
        borderColor: active ? "rgba(86,199,184,.38)" : complete ? "rgba(87,167,115,.28)" : "rgba(255,255,255,.12)",
      }}
    >
      <div style={styles.taskStatusLine}>
        <span
          style={{
            ...styles.taskIcon,
            background: complete ? green : active ? teal : "rgba(255,255,255,.12)",
            boxShadow: active ? `0 0 0 ${6 + pulse * 8}px rgba(86,199,184,.08)` : "none",
          }}
        >
          {complete ? <CheckGlyph /> : active ? <SpinnerGlyph color="#fff" /> : index + 1}
        </span>
        <span style={{ color: complete ? green : active ? teal : "rgba(255,255,255,.48)" }}>{complete ? "Completed" : active ? "Working" : "Queued"}</span>
      </div>
      <h3 style={styles.taskTitle}>{label}</h3>
      <p style={styles.taskDetail}>{detail}</p>
      <div style={styles.taskProgressTrack}>
        <span style={{ ...styles.taskProgressFill, width: `${taskProgress * 100}%` }} />
      </div>
    </div>
  );
}

function CustomerOutreachPanel({ frame }: { frame: number }) {
  const panelIn = frameProgress(frame, 700, 790, Easing.out(Easing.cubic));

  return (
    <Panel
      style={{
        gridColumn: "1",
        gridRow: "1 / 3",
        opacity: panelIn,
        transform: `translateY(${28 * (1 - panelIn)}px)`,
      }}
      label="Customer outreach list"
      status="42 ready"
      title="Highest-fit customers"
    >
      <div style={styles.customerRows}>
        {customers.map((customer, index) => {
                const rowIn = frameProgress(frame, 750 + index * 28, 820 + index * 28, Easing.out(Easing.cubic));
          return (
            <div
              key={customer.name}
              style={{
                ...styles.customerRow,
                opacity: rowIn,
                transform: `translateX(${-18 * (1 - rowIn)}px)`,
              }}
            >
              <div>
                <div style={styles.customerName}>{customer.name}</div>
                <div style={styles.customerSegment}>{customer.segment}</div>
              </div>
              <div style={styles.scoreCell}>
                <span>{customer.score}</span>
                <div style={styles.scoreTrack}>
                  <span style={{ ...styles.scoreFill, width: `${customer.score * rowIn}%` }} />
                </div>
              </div>
              <span style={styles.customerStatus}>{customer.status}</span>
              <div style={styles.customerAngle}>{customer.angle}</div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function EmailPanel({ frame }: { frame: number }) {
  const panelIn = frameProgress(frame, 840, 940, Easing.out(Easing.cubic));

  return (
    <Panel
      style={{
        gridColumn: "2",
        gridRow: "1",
        opacity: panelIn,
        transform: `translateY(${26 * (1 - panelIn)}px)`,
      }}
      label="Personalized email"
      status="Generated"
      title="Nordic Signage Co."
    >
      <div style={styles.emailSubject}>Subject: one rollout workflow idea for Nordic Signage</div>
      <div style={styles.emailBody}>
        {emailLines.map((line, index) => {
          const lineIn = frameProgress(frame, 910 + index * 34, 980 + index * 34, Easing.out(Easing.cubic));
          return (
            <p
              key={line}
              style={{
                opacity: lineIn,
                transform: `translateY(${12 * (1 - lineIn)}px)`,
              }}
            >
              {line}
            </p>
          );
        })}
      </div>
      <div style={styles.emailFooter}>
        <span>tone: direct</span>
        <span>personalization: high</span>
        <span>CTA: 15 min</span>
      </div>
    </Panel>
  );
}

function ForecastPanel({ frame }: { frame: number }) {
  const panelIn = frameProgress(frame, 990, 1100, Easing.out(Easing.cubic));
  const metricIn = frameProgress(frame, 1070, 1180, Easing.out(Easing.cubic));
  const signups = Math.round(interpolate(metricIn, [0, 1], [0, 24]));

  return (
    <Panel
      style={{
        gridColumn: "3",
        gridRow: "1",
        opacity: panelIn,
        transform: `translateY(${26 * (1 - panelIn)}px)`,
      }}
      label="Expected sign-ups"
      status="+18-27"
      title={`${signups || 1} projected`}
    >
      <div style={styles.forecastChart}>
        {forecastBars.map((bar, index) => {
          const barIn = frameProgress(frame, 1070 + index * 28, 1145 + index * 28, Easing.out(Easing.cubic));
          return (
            <div key={bar.label} style={styles.forecastBarWrap}>
              <span style={{ ...styles.forecastBar, height: `${bar.value * barIn}%` }} />
              <span>{bar.label}</span>
            </div>
          );
        })}
      </div>
      <div style={styles.forecastStats}>
        <span>42 sent</span>
        <span>34% open</span>
        <span>11% reply</span>
      </div>
    </Panel>
  );
}

function ExecutionPlanPanel({ frame }: { frame: number }) {
  const panelIn = frameProgress(frame, 1040, 1150, Easing.out(Easing.cubic));

  return (
    <Panel
      style={{
        gridColumn: "2 / 4",
        gridRow: "2",
        opacity: panelIn,
        transform: `translateY(${24 * (1 - panelIn)}px)`,
      }}
      label="Execution brief"
      status="Ready for review"
      title="Next 14 days"
    >
      <div style={styles.executionList}>
        {executionSteps.map((step, index) => {
          const stepIn = frameProgress(frame, 1120 + index * 30, 1180 + index * 30, Easing.out(Easing.cubic));
          return (
            <div
              key={step}
              style={{
                ...styles.executionStep,
                opacity: stepIn,
                transform: `translateY(${10 * (1 - stepIn)}px)`,
              }}
            >
              <span style={styles.executionCheck}>
                <CheckGlyph />
              </span>
              {step}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

function Panel({
  label,
  status,
  title,
  children,
  style,
}: {
  label: string;
  status: string;
  title: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <section style={{ ...styles.panel, ...style }}>
      <div style={styles.panelHeader}>
        <span style={styles.panelLabel}>{label}</span>
        <span style={styles.panelStatus}>{status}</span>
      </div>
      <div style={styles.panelBody}>
        <h2 style={styles.panelTitle}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function FloatingStatus({ frame }: { frame: number }) {
  const defining = frameProgress(frame, 590, 630, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, 720, 770));
  const writing = frameProgress(frame, 780, 830, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, 960, 1020));
  const ready = frameProgress(frame, 1180, 1250, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, 1300, 1360));

  return (
    <>
      <StatusPill value={defining} top={512}>
        <SpinnerGlyph />
        Defining outreach tasks
      </StatusPill>
      <StatusPill value={writing} top={226}>
        <SpinnerGlyph />
        Generating customer-specific drafts
      </StatusPill>
      <StatusPill value={ready} top={206}>
        <CheckGlyph color={green} />
        Sales-ready outreach plan created
      </StatusPill>
    </>
  );
}

function StatusPill({ value, top, children }: { value: number; top: number; children: ReactNode }) {
  return (
    <div
      style={{
        ...styles.statusPill,
        top,
        opacity: value,
        transform: `translate(-50%, -50%) scale(${0.94 + value * 0.06})`,
      }}
    >
      {children}
    </div>
  );
}

function DirectionCaption({ frame }: { frame: number }) {
  const captions = [
    { start: 590, end: 720, text: "Atlas breaks the request into executable work." },
    { start: 760, end: 940, text: "Customer targets, personalized emails, and next actions appear as objects." },
    { start: 1080, end: 1260, text: "The plan is ready to review, send, and measure." },
  ];
  const active = captions.find((caption) => frame >= caption.start && frame < caption.end);

  if (!active) return null;

  const fadeIn = frameProgress(frame, active.start, active.start + 26, Easing.out(Easing.cubic));
  const fadeOut = 1 - frameProgress(frame, active.end - 32, active.end, Easing.in(Easing.cubic));
  const opacity = fadeIn * fadeOut;

  return (
    <div
      style={{
        ...styles.directionCaption,
        opacity,
        transform: `translateX(-50%) translateY(${14 * (1 - opacity)}px)`,
      }}
    >
      {active.text}
    </div>
  );
}

function ToolButton({ children }: { children: ReactNode }) {
  return <span style={styles.toolButton}>{children}</span>;
}

function DemoCursor({ frame }: { frame: number }) {
  const cursor = interpolateCursor(frame);
  const modeClick = Math.abs(frame - 50) < 7;
  const sendClick = Math.abs(frame - 238) < 8;
  const clicking = modeClick || sendClick;
  const cursorSize = interpolate(frame, [0, 238, 536], [112, 98, 76], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        ...styles.cursor,
        opacity: cursor.opacity,
        transform: `translate(${cursor.x}px, ${cursor.y}px) scale(${clicking ? 0.9 : cursor.scale ?? 1})`,
      }}
    >
      {sendClick ? <HandCursor size={cursorSize * 0.94} /> : <ArrowCursor size={cursorSize} />}
    </div>
  );
}

function interpolateCursor(frame: number) {
  const points: CursorPoint[] = [
    { frame: 0, x: 1094, y: 1134, opacity: 0, scale: 0.96 },
    { frame: 12, x: 1094, y: 1134, opacity: 0, scale: 0.96 },
    { frame: 18, x: 1094, y: 1010, opacity: 1, scale: 0.98 },
    { frame: 40, x: 1090, y: 666, opacity: 1, scale: 1 },
    { frame: 62, x: 1090, y: 666, opacity: 1, scale: 1 },
    { frame: 76, x: 1128, y: 760, opacity: 0, scale: 0.96 },
    { frame: 224, x: 1486, y: 1050, opacity: 0, scale: 0.96 },
    { frame: 238, x: 1514, y: 704, opacity: 1, scale: 1 },
    { frame: 246, x: 1514, y: 704, opacity: 1, scale: 1 },
    { frame: 262, x: 1528, y: 774, opacity: 0, scale: 0.98 },
    { frame: 360, x: 1528, y: 774, opacity: 0, scale: 0.98 },
    { frame: 500, x: 470, y: 282, opacity: 0, scale: 1 },
    { frame: 700, x: 1160, y: 282, opacity: 0, scale: 1 },
    { frame: 860, x: 370, y: 530, opacity: 0, scale: 1 },
    { frame: 1030, x: 1012, y: 590, opacity: 0, scale: 1 },
    { frame: 1210, x: 1490, y: 540, opacity: 0, scale: 1 },
    { frame: 1320, x: 1080, y: 858, opacity: 0, scale: 1 },
    { frame: 1400, x: 1080, y: 858, opacity: 0, scale: 1 },
  ];

  const nextIndex = points.findIndex((point) => frame <= point.frame);
  if (nextIndex <= 0) return points[0];
  if (nextIndex === -1) return points[points.length - 1];
  const from = points[nextIndex - 1];
  const to = points[nextIndex];
  const progress = interpolate(frame, [from.frame, to.frame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return {
    x: from.x + (to.x - from.x) * progress,
    y: from.y + (to.y - from.y) * progress,
    opacity: from.opacity + (to.opacity - from.opacity) * progress,
    scale: (from.scale ?? 1) + ((to.scale ?? 1) - (from.scale ?? 1)) * progress,
  };
}

function ArrowCursor({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 56"
      aria-hidden="true"
      style={{ display: "block", filter: "drop-shadow(0 3px 1px rgba(0,0,0,.18))" }}
    >
      <path
        d="M7.5 5.5 43 34.2 28.8 36.4 35.2 51 28.5 54 21.9 39.5 9.2 48.8Z"
        fill="#fff"
        stroke="#111"
        strokeLinejoin="round"
        strokeLinecap="round"
        strokeWidth="3.1"
      />
    </svg>
  );
}

function HandCursor({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 74 86"
      aria-hidden="true"
      style={{ display: "block", filter: "drop-shadow(0 3px 1px rgba(0,0,0,.18))" }}
    >
      <path
        d="M24 46V21.8c0-4.1 2.7-6.9 6.3-6.9s6.3 2.8 6.3 6.9v18.4c.3-3.7 2.8-6.1 6.1-6.1 3.5 0 5.9 2.5 5.9 6.2v3.2c.6-3.2 2.9-5.2 5.9-5.2 3.4 0 5.8 2.4 5.8 5.8v4.1c.8-2.4 2.9-3.8 5.5-3.8 3.1 0 5.3 2.3 5.3 5.6v9.2c0 13.8-8.8 22.1-23.4 22.1H38c-8.3 0-13.8-3.2-18.2-10.4L8.3 52.2c-1.8-2.9-1-6.2 1.7-7.9 2.7-1.7 5.7-.9 7.8 1.8l6.2 7.9Z"
        fill="#fff"
        stroke="#111"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4.2"
      />
      <path d="M36.6 40.2v15.6M48.6 43.5v13.4M60.3 48.2v10.4" fill="none" stroke="#111" strokeLinecap="round" strokeWidth="3.1" />
    </svg>
  );
}

function PaperclipGlyph() {
  return (
    <svg width="31" height="31" viewBox="0 0 24 24" aria-hidden="true" style={{ display: "block" }}>
      <path
        d="m10.8 13.2 4.8-4.8a3 3 0 0 1 4.2 4.2l-6.5 6.5a5 5 0 0 1-7.1-7.1l7.1-7.1a6.8 6.8 0 0 1 9.6 9.6l-6.9 6.9"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.9"
      />
    </svg>
  );
}

function FolderGlyph() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true" style={{ display: "block" }}>
      <path
        d="M3.5 7.4c0-1.1.9-2 2-2h4.4l2 2.1h6.6c1.1 0 2 .9 2 2v7.1c0 1.1-.9 2-2 2h-13c-1.1 0-2-.9-2-2Z"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.9"
      />
      <path d="M4 9.6h16" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
    </svg>
  );
}

function TaskGlyph() {
  return (
    <svg width="31" height="31" viewBox="0 0 24 24" aria-hidden="true" style={{ display: "block" }}>
      <path d="M6 7h12M6 12h12M6 17h12" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.9" />
      <path d="M8.5 5.2v3.6M15.5 10.2v3.6M10.8 15.2v3.6" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.9" />
    </svg>
  );
}

function SendArrow() {
  return (
    <svg width="31" height="31" viewBox="0 0 16 16" aria-hidden="true" style={{ display: "block" }}>
      <path d="M8 12V4m0 0L4.7 7.3M8 4l3.3 3.3" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.25" />
    </svg>
  );
}

function SpinnerGlyph({ color = accent }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" style={{ display: "block" }}>
      <path d="M9 2.2a6.8 6.8 0 1 1-5.3 11.1" fill="none" stroke={color} strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function CheckGlyph({ color = "#fff", size = 16, strokeWidth = 2 }: { color?: string; size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" style={{ display: "block" }}>
      <path d="m3.2 8.3 3 3.1 6.6-7" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} />
    </svg>
  );
}

function SquareGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" style={{ display: "block" }}>
      <rect x="4" y="3.5" width="10" height="11" rx="2.5" fill="none" stroke="rgba(255,255,255,.72)" strokeWidth="1.5" />
    </svg>
  );
}

function GridGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style={{ display: "block" }}>
      {[3, 10.5].map((x) =>
        [3, 10.5].map((y) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="5.5" height="5.5" rx="1" fill="none" stroke="currentColor" strokeWidth="1.3" />
        )),
      )}
    </svg>
  );
}

function ChatBubbleGlyph() {
  return (
    <svg width="17" height="16" viewBox="0 0 17 16" aria-hidden="true" style={{ display: "block" }}>
      <path d="M4.1 3.1h8.1c1 0 1.8.8 1.8 1.8v4.7c0 1-.8 1.8-1.8 1.8H7.4l-3.1 2.1.6-2.1h-.8c-1 0-1.8-.8-1.8-1.8V4.9c0-1 .8-1.8 1.8-1.8Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function DebugOverlay({ frame, beat }: { frame: number; beat: AtlasBeatId }) {
  return (
    <div style={styles.debugOverlay}>
      <div>frame {frame}</div>
      <div>beat {beat}</div>
      <div style={styles.debugBeats}>
        {ATLAS_BEATS.map((item) => (
          <span key={item.id} style={{ opacity: item.id === beat ? 1 : 0.42 }}>
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

const styles = {
  stage: {
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    background:
      "linear-gradient(180deg, rgba(255,255,255,.62), rgba(255,255,255,0) 28%), linear-gradient(130deg, #fbfaf6 0%, #f6f1ea 48%, #f8f6ef 100%)",
  },
  baseGlow: {
    position: "absolute",
    left: "50%",
    top: "50%",
    width: 1380,
    height: 780,
    borderRadius: 999,
    background: "radial-gradient(circle at 50% 50%, rgba(210,88,69,.2), rgba(218,155,108,.09) 34%, rgba(255,255,255,0) 68%)",
    filter: "blur(10px)",
  },
  resultWash: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(180deg, rgba(11,17,17,0) 0%, rgba(11,17,17,.055) 58%, rgba(11,17,17,.11) 100%), radial-gradient(circle at 50% 30%, rgba(86,199,184,.1), rgba(255,255,255,0) 46%)",
  },
  promptBackdrop: {
    position: "absolute",
    inset: 0,
    zIndex: 6,
  },
  modeInside: {
    position: "absolute",
    left: "50%",
    top: "50%",
    zIndex: 3,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: ink,
    fontSize: 112,
    fontWeight: 900,
    letterSpacing: 0,
    whiteSpace: "nowrap",
  },
  promptCard: {
    position: "absolute",
    left: "50%",
    top: "50%",
    zIndex: 8,
    boxSizing: "border-box",
    overflow: "hidden",
    width: 1480,
    minHeight: 600,
    padding: 54,
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 38,
    background: "#fff",
    boxShadow: "0 34px 120px -50px rgba(15,17,23,.92)",
    backdropFilter: "blur(22px)",
  },
  promptSheen: {
    position: "absolute",
    top: -150,
    left: 0,
    zIndex: 1,
    width: 190,
    height: 720,
    background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.74), rgba(255,255,255,0))",
    filter: "blur(9px)",
    mixBlendMode: "screen",
  },
  clickBloom: {
    position: "absolute",
    left: "57%",
    top: "72%",
    zIndex: 1,
    width: 170,
    height: 170,
    border: "2px solid rgba(17,17,17,.2)",
    borderRadius: 999,
    background: "radial-gradient(circle, rgba(17,17,17,.12), rgba(17,17,17,0) 64%)",
  },
  promptContent: {
    position: "relative",
    zIndex: 2,
  },
  extensionHeader: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    height: 66,
    margin: "-54px -54px 38px",
    padding: "0 54px",
    borderBottom: "1px solid rgba(17,17,17,.13)",
    background: "#fff",
    fontWeight: 780,
  },
  extensionHeaderLabel: {
    color: "rgba(17,17,17,.48)",
    fontSize: 17,
    fontWeight: 780,
  },
  extensionHeaderName: {
    color: "rgba(17,17,17,.72)",
    fontSize: 18,
    fontWeight: 780,
  },
  promptTop: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    height: 36,
    marginBottom: 24,
  },
  contextPill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 36,
    padding: "0 13px",
    border: "1px solid rgba(210,88,69,.22)",
    borderRadius: 8,
    background: "rgba(210,88,69,.08)",
    color: "rgba(17,17,17,.72)",
    fontSize: 13,
    fontWeight: 850,
  },
  contextMeta: {
    color: "rgba(17,17,17,.46)",
    fontSize: 13,
    fontWeight: 760,
  },
  promptText: {
    minHeight: 268,
    color: "rgba(17,17,17,.92)",
    fontSize: 46,
    fontWeight: 830,
    lineHeight: 1.18,
  },
  placeholderText: {
    display: "inline-block",
    color: "rgba(17,17,17,.64)",
    willChange: "transform, opacity",
  },
  caret: {
    display: "inline-block",
    marginLeft: 3,
    color: accent,
    fontWeight: 500,
  },
  promptActions: {
    display: "flex",
    alignItems: "center",
    gap: 18,
    marginTop: 38,
  },
  toolButton: {
    display: "grid",
    placeItems: "center",
    width: 106,
    height: 106,
    border: "1px solid rgba(17,17,17,.22)",
    borderRadius: 28,
    background: "#fff",
    color: "rgba(17,17,17,.82)",
    boxShadow: "0 14px 28px -24px rgba(0,0,0,.62)",
    backdropFilter: "blur(12px)",
  },
  importButton: {
    display: "grid",
    placeItems: "center",
    height: 58,
    padding: "0 24px",
    border: "1px solid rgba(17,17,17,.11)",
    borderRadius: 16,
    background: "rgba(17,17,17,.035)",
    color: "rgba(17,17,17,.58)",
    fontSize: 14,
    fontWeight: 800,
  },
  sendButton: {
    marginLeft: "auto",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 18,
    minWidth: 232,
    height: 108,
    padding: "0 62px",
    borderRadius: 28,
    fontSize: 28,
    fontWeight: 900,
  },
  workingContent: {
    position: "absolute",
    left: "50%",
    top: "50%",
    zIndex: 3,
    display: "block",
    whiteSpace: "nowrap",
    overflow: "hidden",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
  },
  workingStatusGroup: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  workingStatusText: {
    display: "inline-block",
    color: "rgba(17,17,17,.88)",
    fontFamily: 'Georgia, "Times New Roman", serif',
    fontSize: 48,
    fontStyle: "italic",
    fontWeight: 760,
    letterSpacing: 0,
    overflow: "hidden",
    textAlign: "center",
  },
  animatedStatusText: {
    display: "inline-block",
    letterSpacing: 0,
    lineHeight: 1,
    whiteSpace: "nowrap",
  },
  squareCheck: {
    position: "absolute",
    left: "50%",
    top: "50%",
    display: "grid",
    placeItems: "center",
    color: "rgba(17,17,17,.84)",
  },
  processingBridge: {
    position: "absolute",
    left: "50%",
    top: "57%",
    zIndex: 12,
    display: "grid",
    gap: 10,
    width: 420,
  },
  processingBridgeItem: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: 46,
    padding: "0 16px",
    border: "1px solid rgba(255,255,255,.14)",
    borderRadius: 999,
    background: "rgba(255,255,255,.08)",
    color: "rgba(255,255,255,.82)",
    fontSize: 13,
    fontWeight: 850,
    boxShadow: "0 18px 54px -30px rgba(0,0,0,.82)",
    backdropFilter: "blur(16px)",
    overflow: "hidden",
  },
  processingBridgeDot: {
    width: 9,
    height: 9,
    borderRadius: 999,
    flex: "0 0 auto",
  },
  workspaceShell: {
    position: "absolute",
    left: "50%",
    top: "50%",
    zIndex: 4,
    width: 1776,
    height: 936,
    overflow: "hidden",
    border: "1px solid rgba(17,17,17,.11)",
    borderRadius: 22,
    background: "#0d0d0d",
    boxShadow: "0 36px 100px -48px rgba(15,17,23,.84)",
  },
  atlasChrome: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    zIndex: 6,
    height: 64,
    display: "flex",
    alignItems: "end",
    gap: 12,
    padding: "0 28px",
    color: "#fff",
    background: "#0d0d0d",
    fontSize: 11,
    fontWeight: 800,
  },
  atlasWordmark: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 11,
    marginRight: 12,
    fontSize: 12,
  },
  chromeButton: {
    display: "grid",
    placeItems: "center",
    width: 32,
    height: 32,
    marginBottom: 8,
    borderRadius: 9,
    background: "rgba(255,255,255,.08)",
    color: "rgba(255,255,255,.64)",
  },
  activeTab: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 42,
    width: 176,
    padding: "0 13px",
    borderRadius: "8px 8px 0 0",
    background: cream,
    color: ink,
  },
  darkTab: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 42,
    overflow: "hidden",
    borderRadius: "8px 8px 0 0",
    background: "rgba(251,250,246,.16)",
    color: "rgba(255,255,255,.64)",
  },
  newPlus: {
    marginBottom: 14,
    marginLeft: 2,
  },
  statusOrb: {
    width: 20,
    height: 20,
    marginBottom: 11,
    border: "3px solid rgba(255,255,255,.55)",
    borderRadius: 999,
    boxShadow: "inset 0 0 0 4px #0d0d0d",
  },
  companyPill: {
    marginBottom: 7,
    padding: "8px 14px",
    border: "1px solid rgba(255,255,255,.18)",
    borderRadius: 999,
    background: "rgba(255,255,255,.04)",
    color: "rgba(255,255,255,.78)",
  },
  loginPill: {
    marginBottom: 7,
    padding: "8px 16px",
    border: "1px solid rgba(255,255,255,.22)",
    borderRadius: 999,
  },
  workspaceCanvas: {
    position: "absolute",
    inset: "64px 0 0",
    overflow: "hidden",
    background: cream,
    backgroundImage: "linear-gradient(rgba(17,17,17,.025) 1px, transparent 1px), linear-gradient(90deg, rgba(17,17,17,.025) 1px, transparent 1px)",
    backgroundSize: "42px 42px",
  },
  processingBoard: {
    position: "absolute",
    left: 34,
    right: 34,
    top: 34,
    height: 252,
    overflow: "hidden",
    border: "1px solid rgba(17,17,17,.12)",
    borderRadius: 18,
    background: "linear-gradient(130deg, #111a1a, #101113 54%, #1d1715)",
    color: "#fff",
    boxShadow: "0 30px 80px -52px rgba(0,0,0,.9)",
  },
  processingShimmer: {
    position: "absolute",
    top: -80,
    width: 180,
    height: 420,
    background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.12), rgba(255,255,255,0))",
    filter: "blur(2px)",
  },
  processingHeader: {
    position: "relative",
    zIndex: 2,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 24,
    padding: "22px 24px 0",
  },
  kicker: {
    color: teal,
    fontSize: 11,
    fontWeight: 950,
    letterSpacing: ".15em",
    textTransform: "uppercase",
  },
  processingTitle: {
    margin: "7px 0 0",
    color: "#fff",
    fontSize: 28,
    lineHeight: 1,
    letterSpacing: 0,
  },
  processingProgress: {
    display: "grid",
    gap: 8,
    justifyItems: "end",
    color: "rgba(255,255,255,.72)",
    fontSize: 13,
    fontWeight: 900,
  },
  progressTrack: {
    width: 210,
    height: 8,
    overflow: "hidden",
    borderRadius: 999,
    background: "rgba(255,255,255,.12)",
  },
  progressFill: {
    display: "block",
    height: "100%",
    borderRadius: 999,
    background: `linear-gradient(90deg, ${accent}, ${teal})`,
  },
  taskGrid: {
    position: "relative",
    zIndex: 2,
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 12,
    padding: "22px 24px",
  },
  taskCard: {
    minHeight: 136,
    padding: 14,
    border: "1px solid rgba(255,255,255,.12)",
    borderRadius: 12,
    background: "rgba(255,255,255,.07)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,.08)",
  },
  taskStatusLine: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    color: "rgba(255,255,255,.48)",
    fontSize: 10,
    fontWeight: 950,
    letterSpacing: ".1em",
    textTransform: "uppercase",
  },
  taskIcon: {
    display: "grid",
    placeItems: "center",
    width: 24,
    height: 24,
    borderRadius: 999,
    color: "#fff",
    fontSize: 11,
    fontWeight: 950,
  },
  taskTitle: {
    margin: "13px 0 0",
    color: "#fff",
    fontSize: 15,
    lineHeight: 1.08,
    letterSpacing: 0,
  },
  taskDetail: {
    minHeight: 32,
    margin: "8px 0 0",
    color: "rgba(255,255,255,.54)",
    fontSize: 11,
    lineHeight: 1.35,
  },
  taskProgressTrack: {
    height: 4,
    marginTop: 12,
    overflow: "hidden",
    borderRadius: 999,
    background: "rgba(255,255,255,.1)",
  },
  taskProgressFill: {
    display: "block",
    height: "100%",
    borderRadius: 999,
    background: teal,
  },
  dashboardGrid: {
    position: "absolute",
    left: 34,
    right: 34,
    top: 316,
    bottom: 34,
    display: "grid",
    gridTemplateColumns: "1.08fr .96fr .82fr",
    gridTemplateRows: "1fr 216px",
    gap: 16,
  },
  panel: {
    overflow: "hidden",
    border: "1px solid rgba(17,17,17,.11)",
    borderRadius: 16,
    background: "rgba(255,255,255,.9)",
    color: ink,
    boxShadow: "0 22px 62px -48px rgba(15,17,23,.78)",
    backdropFilter: "blur(18px)",
  },
  panelHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 52,
    padding: "0 20px",
    borderBottom: "1px solid rgba(17,17,17,.1)",
    background: "rgba(251,250,246,.72)",
  },
  panelLabel: {
    color: accent,
    fontSize: 10,
    fontWeight: 950,
    letterSpacing: ".15em",
    textTransform: "uppercase",
  },
  panelStatus: {
    color: green,
    fontSize: 10,
    fontWeight: 950,
    letterSpacing: ".12em",
    textTransform: "uppercase",
  },
  panelBody: {
    padding: 20,
  },
  panelTitle: {
    margin: 0,
    color: ink,
    fontSize: 28,
    lineHeight: 1,
    letterSpacing: 0,
  },
  customerRows: {
    display: "grid",
    gap: 10,
    marginTop: 18,
  },
  customerRow: {
    display: "grid",
    gridTemplateColumns: "1.1fr 96px 78px",
    gap: 12,
    alignItems: "center",
    padding: "12px 14px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 10,
    background: "rgba(251,250,246,.72)",
  },
  customerName: {
    fontSize: 14,
    fontWeight: 900,
  },
  customerSegment: {
    marginTop: 3,
    color: "rgba(17,17,17,.48)",
    fontSize: 11,
    fontWeight: 760,
  },
  scoreCell: {
    display: "grid",
    gap: 5,
    color: ink,
    fontSize: 13,
    fontWeight: 950,
  },
  scoreTrack: {
    height: 5,
    overflow: "hidden",
    borderRadius: 999,
    background: "rgba(17,17,17,.08)",
  },
  scoreFill: {
    display: "block",
    height: "100%",
    borderRadius: 999,
    background: green,
  },
  customerStatus: {
    justifySelf: "end",
    padding: "6px 8px",
    borderRadius: 999,
    background: "rgba(87,167,115,.1)",
    color: green,
    fontSize: 10,
    fontWeight: 950,
    textTransform: "uppercase",
  },
  customerAngle: {
    gridColumn: "1 / 4",
    color: "rgba(17,17,17,.6)",
    fontSize: 12,
    fontWeight: 720,
    lineHeight: 1.35,
  },
  emailSubject: {
    marginTop: 16,
    padding: "11px 12px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 9,
    background: "rgba(210,88,69,.06)",
    color: "rgba(17,17,17,.74)",
    fontSize: 12,
    fontWeight: 860,
  },
  emailBody: {
    display: "grid",
    gap: 9,
    marginTop: 12,
    color: "rgba(17,17,17,.7)",
    fontSize: 12,
    fontWeight: 700,
    lineHeight: 1.42,
  },
  emailFooter: {
    display: "flex",
    flexWrap: "wrap",
    gap: 7,
    marginTop: 16,
    color: accent,
    fontSize: 10,
    fontWeight: 900,
    textTransform: "uppercase",
  },
  forecastChart: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    alignItems: "end",
    gap: 10,
    height: 150,
    marginTop: 18,
    padding: "8px 8px 0",
    border: "1px solid rgba(17,17,17,.07)",
    borderRadius: 10,
    background: "rgba(251,250,246,.7)",
  },
  forecastBarWrap: {
    display: "grid",
    gridTemplateRows: "1fr auto",
    alignItems: "end",
    gap: 8,
    height: "100%",
    color: "rgba(17,17,17,.46)",
    fontSize: 10,
    fontWeight: 900,
    textAlign: "center",
  },
  forecastBar: {
    display: "block",
    minHeight: 6,
    borderRadius: "8px 8px 3px 3px",
    background: `linear-gradient(180deg, ${teal}, ${green})`,
  },
  forecastStats: {
    display: "flex",
    gap: 7,
    marginTop: 12,
    color: "rgba(17,17,17,.6)",
    fontSize: 11,
    fontWeight: 850,
  },
  executionList: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 8,
    marginTop: 13,
  },
  executionStep: {
    display: "flex",
    alignItems: "center",
    gap: 9,
    minHeight: 34,
    padding: "8px 10px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "rgba(251,250,246,.7)",
    color: "rgba(17,17,17,.66)",
    fontSize: 12,
    fontWeight: 780,
  },
  executionCheck: {
    display: "grid",
    placeItems: "center",
    width: 20,
    height: 20,
    borderRadius: 999,
    background: green,
  },
  outcomeRibbon: {
    position: "absolute",
    left: "50%",
    top: 296,
    zIndex: 9,
    display: "flex",
    alignItems: "center",
    gap: 12,
    height: 42,
    padding: "0 16px",
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 10,
    background: "rgba(255,255,255,.9)",
    color: "rgba(17,17,17,.62)",
    fontSize: 12,
    fontWeight: 850,
    boxShadow: "0 18px 50px -30px rgba(15,17,23,.78)",
    backdropFilter: "blur(18px)",
  },
  ribbonMetric: {
    color: accent,
    fontWeight: 950,
  },
  statusPill: {
    position: "absolute",
    left: "50%",
    zIndex: 11,
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: 56,
    padding: "0 24px",
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 14,
    background: "rgba(255,255,255,.9)",
    color: "rgba(17,17,17,.72)",
    fontSize: 15,
    fontWeight: 850,
    boxShadow: "0 24px 80px -42px rgba(15,17,23,.78)",
    backdropFilter: "blur(18px)",
  },
  directionCaption: {
    position: "absolute",
    left: "50%",
    bottom: 44,
    zIndex: 12,
    maxWidth: 760,
    padding: "12px 16px",
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 10,
    background: "rgba(255,255,255,.86)",
    color: "rgba(17,17,17,.68)",
    fontSize: 14,
    fontWeight: 850,
    textAlign: "center",
    boxShadow: "0 18px 56px -34px rgba(15,17,23,.72)",
    backdropFilter: "blur(16px)",
  },
  cursor: {
    position: "absolute",
    left: 0,
    top: 0,
    zIndex: 30,
    width: 46,
    height: 46,
    pointerEvents: "none",
    transformOrigin: "8px 6px",
  },
  debugOverlay: {
    position: "absolute",
    left: 24,
    bottom: 24,
    zIndex: 40,
    padding: 14,
    borderRadius: 8,
    background: "rgba(0,0,0,.74)",
    color: "#fff",
    fontSize: 12,
    lineHeight: 1.5,
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
  },
  debugBeats: {
    display: "flex",
    gap: 8,
    marginTop: 8,
  },
} satisfies Record<string, CSSProperties>;
