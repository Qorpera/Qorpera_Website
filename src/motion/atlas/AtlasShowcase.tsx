import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { atlasCaptionConfig, atlasLogoMarkConfig, atlasStatusCheckConfig, type AtlasLogoMotion, type AtlasScreenCaptionConfig } from "./component-config";
import { ATLAS_BEATS, ATLAS_MOTION_SPEED, atlasMotionFrame, type AtlasBeatId } from "./config";
import { currentBeat, frameProgress } from "./timing";

type AtlasShowcaseProps = {
  debug?: boolean;
  includeAudio?: boolean;
};

type AtlasShowcaseFrameProps = AtlasShowcaseProps & {
  frame: number;
  playbackFrame?: number;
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
const qorperaMarkTiles = [
  [56, 26],
  [29, 58],
  [85, 46],
  [56, 70],
  [31, 94],
  [84, 94],
] as const;
const qorperaMarkTileClasses = [
  "head",
  "hand-left",
  "hand-right",
  "body",
  "foot-left",
  "foot-right",
] as const;
const atlasFontCss = `
@font-face {
  font-family: 'Archivo';
  font-style: normal;
  font-weight: 400;
  font-stretch: normal;
  font-display: swap;
  src: url('${staticFile("demos/assets/fonts/archivo-400.ttf")}') format('truetype');
}
@font-face {
  font-family: 'Archivo';
  font-style: normal;
  font-weight: 500;
  font-stretch: normal;
  font-display: swap;
  src: url('${staticFile("demos/assets/fonts/archivo-500.ttf")}') format('truetype');
}
@font-face {
  font-family: 'Archivo';
  font-style: normal;
  font-weight: 600;
  font-stretch: normal;
  font-display: swap;
  src: url('${staticFile("demos/assets/fonts/archivo-600.ttf")}') format('truetype');
}
@font-face {
  font-family: 'Archivo';
  font-style: normal;
  font-weight: 700;
  font-stretch: normal;
  font-display: swap;
  src: url('${staticFile("demos/assets/fonts/archivo-700.ttf")}') format('truetype');
}
@font-face {
  font-family: 'Rubik';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url('${staticFile("demos/assets/fonts/rubik-700.ttf")}') format('truetype');
}
@font-face {
  font-family: 'Rubik';
  font-style: normal;
  font-weight: 800;
  font-display: swap;
  src: url('${staticFile("demos/assets/fonts/rubik-800.ttf")}') format('truetype');
}
`;
const taskText =
  "Build a sales-ready outreach plan for the new logo designs. Include direct personalized emails for every prospect.";
const taskFirstSentenceLength = taskText.indexOf(".") + 1;
const taskSecondSentenceLength = taskText.indexOf(".", taskFirstSentenceLength) + 1;
const typingCharsPerFrame = 2.2;
const typingSentencePauseFrames = 27.6;
const caretBlinkHalfCycleFrames = 15;
const firstTypingStart = 112;
const firstTypingEnd = firstTypingStart + Math.ceil(taskFirstSentenceLength / typingCharsPerFrame);
const secondTypingStart = firstTypingEnd + typingSentencePauseFrames;
const secondTypingEnd = secondTypingStart + Math.ceil((taskSecondSentenceLength - taskFirstSentenceLength) / typingCharsPerFrame);
const thirdTypingStart = secondTypingEnd + typingSentencePauseFrames;
const thirdTypingEnd = thirdTypingStart + Math.ceil((taskText.length - taskSecondSentenceLength) / typingCharsPerFrame);
const sendCursorHandStart = atlasMotionFrame(230);
const sendCursorHandEnd = atlasMotionFrame(250);
const sendHoverFrames = 6;
const sendCursorApproachFrames = 28;
const sendHoverFrame = sendCursorHandStart;
const sendClickFrame = sendHoverFrame + sendHoverFrames;
const sendTransitionEnd = sendClickFrame + 10;
const sendFlashEnd = sendTransitionEnd + 22;
const statusSequenceStart = atlasStatusCheckConfig.states[0].start;
const statusSequenceEnd = atlasStatusCheckConfig.states[atlasStatusCheckConfig.states.length - 1].end;
const statusCompletionStart = statusSequenceEnd;
const statusCompletionEnd = statusCompletionStart + 14;
const statusJumpStart = statusCompletionEnd + 30;
const statusJumpEnd = statusJumpStart + 12;
const statusCollapseStart = statusJumpEnd;
const statusCollapseEnd = statusCollapseStart + 9;
const celebrationFaceExpandStart = atlasMotionFrame(399);
const celebrationFaceExpandEnd = atlasMotionFrame(404);
const celebrationButtonWidth = 269;
const celebrationButtonHeight = 269;

const atlasWorkspaceStart = 414;
const atlasWorkspaceTabs = [
  { id: "overview", label: "Overview", icon: "grid", start: 414, end: 504 },
  { id: "customers", label: "Customers", icon: "sheet", start: 504, end: 686 },
  { id: "brief", label: "Sales brief", icon: "document", start: 686, end: 886 },
  { id: "changes", label: "Changelog", icon: "check", start: 886, end: 1048 },
] as const;

const atlasOverviewStats = [
  { label: "Matched customers", value: "42", detail: "from the opening prompt", tone: teal },
  { label: "Strategy angles", value: "5", detail: "prioritized sales motions", tone: accent },
  { label: "Brief sections", value: "7", detail: "ready for review", tone: green },
] as const;

const atlasSignalRows = [
  { company: "Nordic Signage Co.", signal: "multi-site retail rollouts", fit: 96, status: "Tier 1" },
  { company: "PackLab Copenhagen", signal: "new product packaging runs", fit: 91, status: "Tier 1" },
  { company: "Event Graphics CPH", signal: "seasonal event backlog", fit: 88, status: "Tier 2" },
  { company: "Wayfinding Works", signal: "public-space signage tenders", fit: 84, status: "Tier 2" },
] as const;

const atlasCustomerRows = [
  { company: "Nordic Signage Co.", segment: "Retail signage", trigger: "3-store rollout", contact: "Maja N.", priority: "A", score: 96, angle: "speed up sign proof approvals" },
  { company: "PackLab Copenhagen", segment: "Packaging", trigger: "new product run", contact: "Jonas B.", priority: "A", score: 91, angle: "brand-safe packaging variants" },
  { company: "Event Graphics CPH", segment: "Events", trigger: "summer venue backlog", contact: "Lina K.", priority: "B", score: 88, angle: "fast campaign asset handoff" },
  { company: "Wayfinding Works", segment: "Facilities", trigger: "municipal tender", contact: "Peter R.", priority: "B", score: 84, angle: "consistent public-space systems" },
  { company: "PrintNord Studio", segment: "Production", trigger: "hiring sales ops", contact: "Sofie H.", priority: "B", score: 81, angle: "reduce revision loops" },
  { company: "ExpoBrand DK", segment: "Trade shows", trigger: "Q3 booth schedule", contact: "Mikkel T.", priority: "C", score: 77, angle: "reuse design systems per event" },
] as const;

const atlasBriefSections = [
  { heading: "Positioning", body: "Lead with faster brand-asset handoffs for teams managing signs, packaging, and campaign production across multiple launch dates." },
  { heading: "Primary wedge", body: "Target operations and marketing owners who already feel revision pressure from vendors, retail locations, and approval loops." },
  { heading: "Offer", body: "Run a 15-minute audit on one active rollout and show where Logo Land can remove manual proofing steps this week." },
  { heading: "Sequence", body: "Send a direct first-touch email, follow up after three business days, then route replies into founder review before CRM handoff." },
] as const;

const atlasChangeRows = [
  { label: "Replace broad opener", before: "Logo Land helps teams keep signs and brand files aligned.", after: "Logo Land removes proofing loops when retail signage dates move.", status: "Proposed" },
  { label: "Tighten CTA", before: "Worth comparing notes on one upcoming rollout?", after: "Open to a 15-minute pass on the rollout creating the most friction?", status: "Ready" },
  { label: "Attach spreadsheet proof", before: "No supporting customer data referenced.", after: "Reference the 42-account customer sheet and top three triggers.", status: "Ready" },
] as const;

export function AtlasShowcase({ debug = false, includeAudio = true }: AtlasShowcaseProps) {
  const frame = useCurrentFrame();
  const motionFrame = atlasMotionFrame(frame);

  return (
    <>
      <AtlasShowcaseFrame frame={motionFrame} playbackFrame={frame} debug={debug} />
      {includeAudio ? <Audio src={staticFile("demos/atlas-showcase-audio.wav")} playbackRate={ATLAS_MOTION_SPEED} volume={0.9} /> : null}
    </>
  );
}

export function AtlasShowcaseFrame({ frame, playbackFrame, debug = false }: AtlasShowcaseFrameProps) {
  const beat = currentBeat(playbackFrame ?? frame);

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        backgroundColor: cream,
        color: ink,
        fontFamily: '"Archivo", "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <style>{atlasFontCss}</style>
      <OpeningScene frame={frame} />
      <DemoCursor frame={frame} />
      {debug ? <DebugOverlay frame={frame} playbackFrame={playbackFrame} beat={beat} /> : null}
    </AbsoluteFill>
  );
}

function OpeningScene({ frame }: { frame: number }) {
  const previewIn = frameProgress(frame, 278, 366, Easing.out(Easing.cubic));
  const fullIn = frameProgress(frame, statusCompletionEnd, statusCollapseStart, Easing.out(Easing.cubic));
  const workspaceIn = previewIn * interpolate(fullIn, [0, 1], [0.24, 1]);

  return (
    <div style={styles.stage}>
      <SoftField frame={frame} />
      <PromptBackdrop frame={frame} />
      <PromptCard frame={frame} />
      <AtlasWorkspace frame={frame} progress={workspaceIn} />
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
  const outProgress = frameProgress(frame, statusCollapseStart, statusCollapseEnd, Easing.in(Easing.cubic));
  const energy = frameProgress(frame, 112, statusCompletionEnd, Easing.out(Easing.quad));
  const sendFlash = frameProgress(frame, sendClickFrame, sendTransitionEnd, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, sendTransitionEnd, sendFlashEnd));
  const statusSurface = frameProgress(frame, sendClickFrame, sendClickFrame + 42, Easing.out(Easing.cubic)) * (1 - outProgress);

  return (
    <>
      <div
        style={{
          ...styles.promptBackdrop,
          opacity: inProgress * (1 - outProgress) * (1 - statusSurface),
          background:
            `radial-gradient(circle at 62% 48%, rgba(210,88,69,${0.16 + energy * 0.2 + sendFlash * 0.22}), rgba(210,88,69,0) 34%), ` +
            `radial-gradient(circle at 36% 68%, rgba(86,199,184,${0.06 + energy * 0.12}), rgba(86,199,184,0) 32%), #050505`,
        }}
      />
      <div
        style={{
          ...styles.promptBackdrop,
          opacity: inProgress * statusSurface * 0.64,
          background: cream,
        }}
      />
    </>
  );
}

function PromptCard({ frame }: { frame: number }) {
  const surfaceIn = frameProgress(frame, 0, 18, Easing.out(Easing.cubic));
  const morph = frameProgress(frame, 50, 60, Easing.out(Easing.cubic));
  const modeOut = frameProgress(frame, 50, 56, Easing.out(Easing.cubic));
  const placeholderOut = frameProgress(frame, 106, 112, Easing.out(Easing.cubic));
  const typedLength = getTypedLength(frame);
  const typedProgress = typedLength / taskText.length;
  const typed = taskText.slice(0, typedLength);
  const caretOpacity = getPromptCaretOpacity(frame);
  const hasText = typed.length > 0 || frame >= 179;
  const clickPulse = frameProgress(frame, 42, 50, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, 50, 64));
  const compact = frameProgress(frame, sendClickFrame, sendTransitionEnd, Easing.out(Easing.cubic));
  const promptExit = frameProgress(frame, sendClickFrame, sendClickFrame + 4, Easing.out(Easing.cubic));
  const statusShrink = frameProgress(frame, statusSequenceStart, statusSequenceEnd, Easing.out(Easing.cubic));
  const square = frameProgress(frame, statusCompletionStart, statusCompletionEnd, Easing.out(Easing.cubic));
  const buttonWiggle = frame >= statusJumpStart && frame < statusCollapseStart + 8 ? Math.sin((frame - statusJumpStart) / 3.2) : 0;
  const jump = frameProgress(frame, statusJumpStart, statusJumpEnd, Easing.out(Easing.cubic));
  const collapse = frameProgress(frame, statusCollapseStart, statusCollapseEnd, Easing.in(Easing.cubic));
  const collapseVanish = frameProgress(frame, statusCollapseEnd - 4, statusCollapseEnd, Easing.in(Easing.cubic));
  const chatWidth = interpolate(morph, [0, 1], [1300, 1480]);
  const workWidth = interpolate(statusShrink, [0, 1], [787, 758]);
  const compactWidth = interpolate(compact, [0, 1], [chatWidth, workWidth]);
  const expandedWidth = interpolate(square, [0, 1], [compactWidth, celebrationButtonWidth]);
  const width = expandedWidth * (1 - collapse);
  const chatHeight = interpolate(morph, [0, 1], [430, 600]);
  const workHeight = interpolate(statusShrink, [0, 1], [304, 269]);
  const compactHeight = interpolate(compact, [0, 1], [chatHeight, workHeight]);
  const minHeight = interpolate(square, [0, 1], [compactHeight, celebrationButtonHeight]);
  const chatRadius = interpolate(morph, [0, 1], [96, 40]);
  const workRadius = interpolate(statusShrink, [0, 1], [77, 67]);
  const compactRadius = interpolate(compact, [0, 1], [chatRadius, workRadius]);
  const expandedBorderRadius = interpolate(square, [0, 1], [compactRadius, 42]);
  const borderRadius = expandedBorderRadius * (1 - collapse);
  const expandedPadding = interpolate(square, [0, 1], [interpolate(compact, [0, 1], [54, 24]), 18]);
  const horizontalPadding = expandedPadding * (1 - collapse);
  const cardScale = 0.96 + surfaceIn * 0.04 + clickPulse * 0.018 + square * buttonWiggle * 0.012;
  const statusRise = compact * statusShrink * 74;
  const cardY = interpolate(morph, [0, 1], [-22, 0]) - statusRise - Math.sin(jump * Math.PI) * 42;
  const sendFlash = frameProgress(frame, sendClickFrame, sendTransitionEnd, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, sendTransitionEnd, sendFlashEnd));
  const energy = Math.max(typedProgress * 0.88, sendFlash);
  const morphSheen = frameProgress(frame, 50, 60, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, 60, 78));
  const sendSheen = sendFlash;
  const sheen = Math.max(morphSheen, sendSheen);
  const sheenX = interpolate(frame, [50, 78], [-360, 1120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const openingLogoFrame = Math.max(0, frame - 15);
  const openingLogoMotion: AtlasLogoMotion = frame < 15 ? "static" : "wave";
  const statusSurface = compact;
  const cardTone = Math.round(255 - statusSurface * 238);
  const compactBorder = `rgba(255,255,255,${0.12 + statusSurface * 0.08})`;
  const promptBorder = `rgba(${Math.round(56 + (255 - 56) * morph)},${Math.round(56 + (255 - 56) * morph)},${Math.round(56 + (255 - 56) * morph)},${0.32 + energy * 0.18})`;
  const elementPop = (start: number, xOffset = -16): CSSProperties => {
    const pop = frameProgress(frame, start, start + 4, Easing.out(Easing.cubic));
    const overshoot = Math.sin(pop * Math.PI) * 0.04;

    return {
      opacity: pop * (1 - promptExit),
      transform: `translate(${xOffset * (1 - pop)}px, ${14 * (1 - pop) - promptExit * 18}px) scale(${0.88 + pop * 0.12 + overshoot})`,
    };
  };
  const actionPop = (start: number, xOffset = -18): CSSProperties => {
    const pop = frameProgress(frame, start, start + 5, Easing.out(Easing.cubic));
    const overshoot = Math.sin(pop * Math.PI) * 0.16;

    return {
      opacity: pop * (1 - promptExit),
      transform: `translate(${xOffset * (1 - pop)}px, ${26 * (1 - pop) - promptExit * 18}px) scale(${0.58 + pop * 0.42 + overshoot})`,
    };
  };
  const sendPop = actionPop(65, 18);

  return (
    <div
      style={{
        ...styles.promptCard,
        width,
        height: minHeight,
        minHeight,
        padding: `${expandedPadding}px ${horizontalPadding}px`,
        borderRadius,
        opacity: surfaceIn * (1 - collapseVanish),
        transform: `translate(-50%, -50%) translateY(${cardY}px) scale(${cardScale})`,
        borderWidth: collapse > 0.96 ? 0 : interpolate(morph, [0, 1], [16, 1]),
        borderColor: statusSurface > 0 ? compactBorder : promptBorder,
        background: `rgb(${cardTone},${cardTone},${cardTone})`,
        boxShadow:
          statusSurface > 0.4
            ? `0 28px 74px -46px rgba(0,0,0,.86), 0 0 ${30 + energy * 48}px rgba(17,17,17,.18)`
            : `0 ${44 * morph}px ${140 * morph}px -48px rgba(0,0,0,${0.92 * morph}), 0 0 ${50 + energy * 80}px rgba(210,88,69,${energy * 0.2})`,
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
        <AtlasLogoLockup
          frame={openingLogoFrame}
          gap={18}
          markSize={atlasLogoMarkConfig.opening.markSize}
          markSideSpread={atlasLogoMarkConfig.opening.sideSpread}
          markTileSize={atlasLogoMarkConfig.opening.tileSize}
          markStyle={styles.atlasOpeningLogoMark}
          motion={openingLogoMotion}
          textStyle={styles.atlasOpeningLogoText}
        />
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
          opacity: 1 - promptExit,
          transform: `translateY(${-promptExit * 18}px) scale(${1 - promptExit * 0.035})`,
        }}
      >
        <div style={{ ...styles.extensionHeader, ...elementPop(56, -24) }}>
          <span style={styles.extensionHeaderLabel}>Company profile:</span>
          <span style={styles.extensionHeaderName}>Logo Land ApS</span>
        </div>
        <div style={{ ...styles.promptText, ...elementPop(60, -20) }}>
          {typed ? (
            <>
              {typed}
              {frame < sendClickFrame ? <span style={{ ...styles.caret, opacity: caretOpacity }}>|</span> : null}
            </>
          ) : (
            <DancingPlaceholder frame={frame} out={placeholderOut} />
          )}
        </div>
        <div style={styles.promptActions}>
          <ToolButton style={actionPop(58, -18)}>
            <PaperclipGlyph />
          </ToolButton>
          <ToolButton style={actionPop(60, -18)}>
            <FolderGlyph />
          </ToolButton>
          <ToolButton style={actionPop(62, -18)}>
            <TaskGlyph />
          </ToolButton>
          <span
            style={{
              ...styles.sendButton,
              ...sendPop,
              backgroundColor: hasText ? "#111111" : "rgba(17,17,17,.08)",
              color: hasText ? "#fff" : "rgba(17,17,17,.34)",
              boxShadow: "none",
              transform: `${sendPop.transform} scale(${1 + sendFlash * 0.04})`,
            }}
          >
            <SendArrow />
            Send
          </span>
        </div>
      </div>
      <WorkingStatusContent frame={frame} compact={compact} square={square} />
    </div>
  );
}

function DancingPlaceholder({ frame, out }: { frame: number; out: number }) {
  const text = "Complete work with an AI that understands your company.";
  const start = 60;
  const chars = frame < start ? 0 : Math.min(text.length, Math.ceil((frame - start) * 6.2));
  const typed = text.slice(0, chars);
  const isWritten = chars >= text.length;
  const bounceWindow = frameProgress(frame, 78, 104, Easing.out(Easing.cubic)) * (1 - out);
  const hop = isWritten ? Math.max(0, Math.sin((frame - 78) / 4.6)) * bounceWindow : 0;
  const popFlash = frameProgress(frame, 76, 82, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, 82, 90, Easing.in(Easing.cubic))) * (1 - out);

  return (
    <span
      style={{
        ...styles.placeholderText,
        opacity: Math.min(1, 0.62 + popFlash * 0.38) * (1 - out),
        transform: `translateY(${-out * 8 - hop * 9}px) scale(${1 + hop * 0.012})`,
        textShadow: "none",
      }}
    >
      {typed}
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

function getPromptCaretOpacity(frame: number) {
  if (frame >= firstTypingEnd && frame < secondTypingStart) {
    return Math.floor((frame - firstTypingEnd) / caretBlinkHalfCycleFrames) % 2 === 0 ? 1 : 0;
  }

  if (frame >= secondTypingEnd) {
    return Math.floor((frame - secondTypingEnd) / caretBlinkHalfCycleFrames) % 2 === 0 ? 1 : 0;
  }

  return 1;
}

type WorkingStatus = {
  end: number;
  label: string;
  logoMotion: AtlasLogoMotion;
  start: number;
};

function WorkingStatusContent({ frame, compact, square }: { frame: number; compact: number; square: number }) {
  const statuses: readonly WorkingStatus[] = atlasStatusCheckConfig.states;
  const current = statuses.find((status) => frame >= status.start && frame < status.end) ?? (frame < statusSequenceStart ? statuses[0] : statuses[statuses.length - 1]);
  const statusIn = frameProgress(frame, current.start, current.start + 4, Easing.out(Easing.cubic));
  const statusVisible = frame >= statusSequenceStart;
  const textVisible = frame >= statusSequenceStart && frame < statusCompletionStart;
  const contentOpacity = compact;
  const textOpacity = textVisible ? contentOpacity * (0.72 + statusIn * 0.28) : 0;
  const logoOpacity = statusVisible ? contentOpacity * (1 - square) : 0;
  const planningStart = statusSequenceStart;
  const logoFrame = current.logoMotion === "planning" ? Math.max(0, frame - planningStart - 6) : frame;
  const checkIn = frameProgress(frame, statusCompletionStart, statusCompletionStart + 12, Easing.out(Easing.cubic));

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
            ...styles.compactStatusLogo,
            opacity: logoOpacity,
            transform: `translate(${atlasLogoMarkConfig.status.offsetX}px, ${atlasLogoMarkConfig.status.offsetY}px)`,
          }}
        >
          <AtlasMark
            color="#fff"
            frame={logoFrame}
            motion={current.logoMotion}
            planningEyeScaleBoost={atlasLogoMarkConfig.status.planningEyeScaleBoost}
            size={atlasLogoMarkConfig.status.markSize}
            tileSize={atlasLogoMarkConfig.status.tileSize}
          />
        </span>
        <span
          style={{
            ...styles.workingStatusText,
            opacity: textOpacity,
            width: atlasStatusCheckConfig.layout.textWidth * (1 - square),
            transform: `translate(${atlasStatusCheckConfig.layout.textOffsetX}px, ${atlasStatusCheckConfig.layout.textOffsetY + (1 - statusIn) * 6}px) scale(${0.98 + statusIn * 0.02})`,
          }}
        >
          <AnimatedStatusText label={current.label} frame={frame} start={current.start} end={current.end} />
        </span>
        <span
          style={{
            ...styles.squareLogo,
            opacity: contentOpacity * checkIn,
            transform: `translate(-50%, -50%) scale(${0.62 + checkIn * 0.38})`,
          }}
        >
          <CelebrationEffects frame={frame} progress={checkIn} />
          <span style={styles.celebrationFigure}>
            <AtlasMark color="#fff" frame={frame} motion="celebrate" size={atlasLogoMarkConfig.celebration.markSize} />
          </span>
        </span>
      </div>
    </div>
  );
}

function CelebrationEffects({ frame, progress }: { frame: number; progress: number }) {
  const localFrame = Math.max(0, frame - statusCompletionStart);
  const nodeSpecs = [
    { x: 68, y: 70, delay: 0, size: 30, rotate: -14, type: "eighth" },
    { x: 236, y: 56, delay: 8, size: 34, rotate: 12, type: "double" },
    { x: 258, y: 128, delay: 16, size: 28, rotate: 18, type: "eighth" },
  ] as const;
  const confetti = [
    { x: 24, offset: 0, color: "#f7d84a", speed: 1.05, rotate: -18 },
    { x: 66, offset: 28, color: "#56c7b8", speed: 1.2, rotate: 14 },
    { x: 110, offset: 56, color: "#ff7a59", speed: 1.08, rotate: -34 },
    { x: 154, offset: 14, color: "#8b7cf6", speed: 1.28, rotate: 22 },
    { x: 198, offset: 42, color: "#57a773", speed: 1.12, rotate: -8 },
    { x: 242, offset: 70, color: "#f3f0e8", speed: 1.24, rotate: 36 },
    { x: 286, offset: 20, color: "#f7d84a", speed: 1.02, rotate: -28 },
    { x: 318, offset: 48, color: "#56c7b8", speed: 1.18, rotate: 16 },
  ] as const;

  return (
    <span style={{ ...styles.celebrationEffects, opacity: progress }}>
      {nodeSpecs.map((node, index) => {
        const pulse = 0.5 + Math.sin((localFrame - node.delay) / 4.2) * 0.5;

        return (
          <span
            key={`music-node-${index}`}
            style={{
              ...styles.musicNote,
              left: node.x,
              top: node.y,
              width: node.size,
              height: node.size,
              opacity: 0.52 + pulse * 0.42,
              transform: `translateY(${-pulse * 10}px) rotate(${node.rotate}deg) scale(${0.92 + pulse * 0.3})`,
            }}
          >
            <MusicNoteGlyph type={node.type} />
          </span>
        );
      })}
      {confetti.map((piece, index) => {
        const fallCycle = 86 / piece.speed;
        const fallFrame = (localFrame * piece.speed + piece.offset) % fallCycle;
        const fall = fallFrame / fallCycle;
        const fadeIn = frameProgress(fall, 0, 0.12, Easing.out(Easing.cubic));
        const fadeOut = 1 - frameProgress(fall, 0.74, 1, Easing.in(Easing.cubic));
        const drift = Math.sin((localFrame + index * 13) / 7.2) * 10;
        const y = -42 + fall * 408;

        return (
          <span
            key={`confetti-${index}`}
            style={{
              ...styles.celebrationConfetti,
              background: piece.color,
              opacity: progress * fadeIn * fadeOut,
              transform: `translate(${piece.x + drift}px, ${y}px) rotate(${piece.rotate + fallFrame * 8}deg)`,
            }}
          />
        );
      })}
    </span>
  );
}

function MusicNoteGlyph({ type }: { type: "double" | "eighth" }) {
  if (type === "double") {
    return (
      <svg width="100%" height="100%" viewBox="0 0 36 36" aria-hidden="true">
        <path d="M12 8v17M27 5v17M12 8l15-3v5L12 13Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.4" />
        <ellipse cx="9.5" cy="26.2" rx="5.5" ry="4.1" transform="rotate(-18 9.5 26.2)" fill="currentColor" />
        <ellipse cx="24.5" cy="23.2" rx="5.5" ry="4.1" transform="rotate(-18 24.5 23.2)" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg width="100%" height="100%" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M19 5v18c0 3.1-2.7 5.4-6.3 5.4-3.1 0-5.4-1.7-5.4-4.1 0-2.7 2.8-4.8 6.2-4.8 1.1 0 2 .18 2.7.54V5Z" fill="currentColor" />
      <path d="M19 5c5 1.7 7.2 4.7 6.5 8.9-.38 2.2-1.4 3.9-3.1 5.2.28-4.1-1-6.8-3.4-8.3Z" fill="currentColor" />
    </svg>
  );
}

function AnimatedStatusText({ label, end, frame, start }: {
  label: string;
  end: number;
  frame: number;
  start: number;
}) {
  const text = `${label}...`;
  const statusEnter = frameProgress(frame, start, start + 9, Easing.out(Easing.cubic));
  const stripeProgress = frameProgress(frame, start - (end - start) * 0.5, end - 3, Easing.inOut(Easing.cubic));
  const stripeX = interpolate(stripeProgress, [0, 1], [-420, 420]);
  const stripeOpacity = frameProgress(frame, start + 4, start + 9, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, end - 7, end - 3, Easing.in(Easing.cubic))) * 0.62;
  const revealClip = `inset(0 ${100 - statusEnter * 100}% 0 0)`;
  const waveA = Math.sin((frame - start) / 5.8) * 3.8;
  const waveB = Math.sin((frame - start) / 5.8 + Math.PI * 0.72) * 3;
  const waveC = Math.sin((frame - start) / 5.8 + Math.PI * 1.35) * 2.6;

  return (
    <span
      style={{
        ...styles.animatedStatusText,
        opacity: 1,
        transform: `translateY(${(1 - statusEnter) * 7}px)`,
      }}
    >
      <span style={styles.statusTextSizer}>{text}</span>
      <span
        style={{
          ...styles.statusSolidText,
          opacity: statusEnter,
          clipPath: revealClip,
        }}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        style={{
          ...styles.statusWaveText,
          opacity: statusEnter * 0.34,
          clipPath: revealClip,
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 14%, #000 38%, transparent 52%)",
          maskImage: "linear-gradient(180deg, transparent 0%, #000 14%, #000 38%, transparent 52%)",
          transform: `translateX(${waveA}px)`,
        }}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        style={{
          ...styles.statusWaveText,
          opacity: statusEnter * 0.3,
          clipPath: revealClip,
          WebkitMaskImage: "linear-gradient(180deg, transparent 26%, #000 42%, #000 66%, transparent 82%)",
          maskImage: "linear-gradient(180deg, transparent 26%, #000 42%, #000 66%, transparent 82%)",
          transform: `translateX(${waveB}px)`,
        }}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        style={{
          ...styles.statusWaveText,
          opacity: statusEnter * 0.26,
          clipPath: revealClip,
          WebkitMaskImage: "linear-gradient(180deg, transparent 54%, #000 68%, #000 92%, transparent 100%)",
          maskImage: "linear-gradient(180deg, transparent 54%, #000 68%, #000 92%, transparent 100%)",
          transform: `translateX(${waveC}px)`,
        }}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        style={{
          ...styles.statusStripeText,
          opacity: statusEnter * stripeOpacity,
          clipPath: revealClip,
          backgroundPosition: `${stripeX}px 0`,
        }}
      >
        {text}
      </span>
    </span>
  );
}

function AtlasWorkspace({ frame, progress }: { frame: number; progress: number }) {
  const shellIn = frameProgress(frame, atlasWorkspaceStart, atlasWorkspaceStart + 38, Easing.out(Easing.cubic));
  const exitGlow = frameProgress(frame, 1048, 1094, Easing.out(Easing.cubic));

  return (
    <div
      style={{
        ...styles.workspaceShell,
        opacity: progress,
        background: "rgba(16,16,16,.98)",
      }}
    >
      <div
        style={{
          ...atlasStyles.workspaceFrame,
          opacity: shellIn,
          transform: `translate(-50%, -50%) translateY(${22 * (1 - shellIn)}px) scale(${0.966 + shellIn * 0.034})`,
        }}
      >
        <AtlasWorkspaceTopBar frame={frame} />
        <AtlasWorkspaceTabs frame={frame} />
        <div style={atlasStyles.workspaceBody}>
          <WorkspaceActivityGrid frame={frame} />
          <SceneLayer frame={frame} start={414} end={520}>
            <OverviewWorkspaceScene frame={frame} />
          </SceneLayer>
          {atlasCaptionConfig.screenCaptions.map((caption) => (
            <CaptionScreen key={caption.id} frame={frame} caption={caption} />
          ))}
          <SceneLayer frame={frame} start={536} end={704}>
            <CustomerSpreadsheetScene frame={frame} />
          </SceneLayer>
          <SceneLayer frame={frame} start={716} end={904}>
            <SalesBriefScene frame={frame} />
          </SceneLayer>
          <SceneLayer frame={frame} start={918} end={1500}>
            <ChangeLogScene frame={frame} />
          </SceneLayer>
          <WorkspacePointer frame={frame} />
          <WorkspaceCaption frame={frame} />
        </div>
      </div>
      <div
        style={{
          ...atlasStyles.finalGlow,
          opacity: exitGlow,
          transform: `translate(-50%, -50%) scale(${0.7 + exitGlow * 0.48})`,
        }}
      />
    </div>
  );
}

function AtlasWorkspaceTopBar({ frame }: { frame: number }) {
  const score = Math.round(interpolate(frameProgress(frame, 414, 1094, Easing.out(Easing.cubic)), [0, 1], [58, 100]));
  const pulse = 0.5 + Math.sin(frame / 9) * 0.5;

  return (
    <div style={atlasStyles.topBar}>
      <div style={atlasStyles.workspaceIdentity}>
        <AtlasLogoLockup
          frame={frame}
          gap={7}
          markColor="#fff"
          markSize={atlasLogoMarkConfig.workspaceChrome.markSize}
          markTileSize={atlasLogoMarkConfig.workspaceChrome.tileSize}
          textStyle={atlasStyles.identityText}
        />
        <span style={atlasStyles.workspaceCrumb}>Atlas workspace</span>
      </div>
      <div style={atlasStyles.workspaceTitleBlock}>
        <span style={atlasStyles.workspaceTitle}>Logo Land sales outreach plan</span>
        <span style={atlasStyles.workspaceSubtitle}>Generated from the opening chat message</span>
      </div>
      <div style={atlasStyles.topStatusStrip}>
        <span style={atlasStyles.liveDotWrap}>
          <span style={{ ...atlasStyles.liveDot, opacity: 0.56 + pulse * 0.42 }} />
        </span>
        <span>Working</span>
        <b>{score}%</b>
      </div>
      <span style={atlasStyles.profileBubble}>
        <ProfileGlyph />
      </span>
    </div>
  );
}

function AtlasWorkspaceTabs({ frame }: { frame: number }) {
  const activeTab = currentAtlasTab(frame);

  return (
    <div style={atlasStyles.tabBar}>
      {atlasWorkspaceTabs.map((tab, index) => {
        const active = activeTab.id === tab.id;
        const tabIn = frameProgress(frame, atlasWorkspaceStart + index * 5, atlasWorkspaceStart + 24 + index * 5, Easing.out(Easing.cubic));
        const flash = frameProgress(frame, tab.start, tab.start + 8, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, tab.start + 8, tab.start + 22));

        return (
          <span
            key={tab.id}
            style={{
              ...atlasStyles.workspaceTab,
              opacity: tabIn,
              background: active ? "#111111" : "rgba(255,255,255,.88)",
              color: active ? "#fff" : "rgba(17,17,17,.72)",
              borderColor: active ? "#111111" : "rgba(17,17,17,.11)",
              transform: `translateY(${9 * (1 - tabIn) - flash * 3}px) scale(${active ? 1.015 : 1})`,
              boxShadow: active ? `0 16px 44px rgba(0,0,0,.16), 0 0 ${18 + flash * 24}px rgba(210,88,69,.16)` : "none",
            }}
          >
            <WorkspaceMiniIcon name={tab.icon} />
            <span>{tab.label}</span>
            {active ? <span style={atlasStyles.tabActiveLight} /> : null}
          </span>
        );
      })}
      <span style={atlasStyles.addTabButton}>
        <PlusMark />
        Add
      </span>
    </div>
  );
}

function currentAtlasTab(frame: number) {
  return atlasWorkspaceTabs.find((tab) => frame >= tab.start && frame < tab.end) ?? atlasWorkspaceTabs[atlasWorkspaceTabs.length - 1];
}

function SceneLayer({ children, end, frame, start }: { children: ReactNode; end: number; frame: number; start: number }) {
  const inProgress = frameProgress(frame, start, start + 18, Easing.out(Easing.cubic));
  const outProgress = frameProgress(frame, end - 18, end, Easing.in(Easing.cubic));
  const value = inProgress * (1 - outProgress);

  if (value <= 0) return null;

  return (
    <div
      style={{
        ...atlasStyles.sceneLayer,
        opacity: value,
        transform: `translateY(${20 * (1 - inProgress) - outProgress * 16}px) scale(${0.982 + inProgress * 0.018 - outProgress * 0.012})`,
      }}
    >
      {children}
    </div>
  );
}

function WorkspaceActivityGrid({ frame }: { frame: number }) {
  const scan = interpolate(frame % 92, [0, 92], [-240, 1920]);
  const opacity = frameProgress(frame, 432, 510, Easing.out(Easing.cubic)) * (1 - frameProgress(frame, 1060, 1098, Easing.in(Easing.cubic)));

  return (
    <div style={{ ...atlasStyles.activityGrid, opacity }}>
      <span style={{ ...atlasStyles.activityScan, transform: `translateX(${scan}px) rotate(11deg)` }} />
      {Array.from({ length: 8 }).map((_, index) => {
        const top = 90 + (index % 4) * 166;
        const left = 48 + Math.floor(index / 4) * 796 + (index % 2) * 42;
        const delay = index * 7;
        const itemIn = frameProgress(frame, 438 + delay, 482 + delay, Easing.out(Easing.cubic));

        return (
          <span
            key={index}
            style={{
              ...atlasStyles.activityPanel,
              left,
              top,
              opacity: itemIn * 0.32,
              transform: `translateY(${16 * (1 - itemIn)}px)`,
            }}
          />
        );
      })}
    </div>
  );
}

function OverviewWorkspaceScene({ frame }: { frame: number }) {
  return (
    <div style={atlasStyles.generatedOverviewGrid}>
      <section style={{ ...atlasStyles.generatedPanel, gridColumn: "1 / 3" }}>
        <PanelTop label="Workspace overview" status="Generated from prompt" />
        <div style={atlasStyles.generatedHeroHeader}>
          <div>
            <h2 style={atlasStyles.generatedTitle}>Sales-ready outreach plan for Logo Land</h2>
            <p style={atlasStyles.generatedPromptText}>{taskText}</p>
          </div>
          <div style={atlasStyles.heroBadgeStack}>
            <AtlasStatusBadge frame={frame} start={416} label="Request parsed" tone={teal} />
            <AtlasStatusBadge frame={frame} start={424} label="Customers ranked" tone={green} />
            <AtlasStatusBadge frame={frame} start={432} label="Brief drafted" tone={accent} />
          </div>
        </div>
        <div style={atlasStyles.statGrid}>
          {atlasOverviewStats.map((stat, index) => {
            const itemIn = frameProgress(frame, 420 + index * 5, 450 + index * 5, Easing.out(Easing.cubic));
            return (
              <div
                key={stat.label}
                style={{
                  ...atlasStyles.statCard,
                  opacity: itemIn,
                  transform: `translateY(${18 * (1 - itemIn)}px)`,
                }}
              >
                <span style={{ ...atlasStyles.statAccent, background: stat.tone }} />
                <b style={atlasStyles.statValue}>{stat.value}</b>
                <span style={atlasStyles.statLabel}>{stat.label}</span>
                <small style={atlasStyles.statDetail}>{stat.detail}</small>
              </div>
            );
          })}
        </div>
      </section>
      <section style={atlasStyles.generatedPanel}>
        <PanelTop label="Generated tabs" status="4 objects" />
        <GeneratedObjectList frame={frame} />
      </section>
      <section style={atlasStyles.generatedPanel}>
        <PanelTop label="Top customers" status="ranked" />
        <SignalRows frame={frame} compact />
      </section>
      <section style={{ ...atlasStyles.generatedPanel, gridColumn: "2 / 4" }}>
        <PanelTop label="Run trace" status="auditable" />
        <PromptTraceRail frame={frame} />
      </section>
    </div>
  );
}

function CustomerSpreadsheetScene({ frame }: { frame: number }) {
  return (
    <div style={atlasStyles.sheetScene}>
      <section style={atlasStyles.sheetPanel}>
        <PanelTop label="Customers spreadsheet" status="42 ranked rows" />
        <div style={atlasStyles.sheetToolbar}>
          <span>Filter: fit score over 75</span>
          <span>Segment: signage + packaging + event graphics</span>
          <b>Auto-saved</b>
        </div>
        <div style={atlasStyles.customerTable}>
          <div style={atlasStyles.customerHeader}>
            <span>Company</span>
            <span>Segment</span>
            <span>Trigger</span>
            <span>Contact</span>
            <span>Priority</span>
            <span>Fit</span>
            <span>Outreach angle</span>
          </div>
          {atlasCustomerRows.map((row, index) => (
            <CustomerTableRow key={row.company} frame={frame} index={index} row={row} />
          ))}
        </div>
      </section>
      <section style={atlasStyles.sheetInspector}>
        <PanelTop label="Selected row" status="editable" />
        <h2 style={atlasStyles.inspectorTitle}>Nordic Signage Co.</h2>
        <div style={atlasStyles.inspectorMeta}>
          <span>Retail signage</span>
          <span>Copenhagen</span>
          <span>Trigger: 3-store rollout</span>
        </div>
        <div style={atlasStyles.inspectorScore}>
          <b>{Math.round(interpolate(frameProgress(frame, 550, 590, Easing.out(Easing.cubic)), [0, 1], [61, 96]))}</b>
          <span>fit score</span>
        </div>
        <div style={atlasStyles.inspectorNoteGrid}>
          <b>Suggested hook</b>
          <span>Speed up sign proof approvals before retail launch dates move.</span>
          <b>Sales motion</b>
          <span>Offer one rollout audit, then show concrete handoff fixes.</span>
        </div>
      </section>
    </div>
  );
}

function SalesBriefScene({ frame }: { frame: number }) {
  const typed = revealText("Make the CTA more direct and reference the customer sheet.", frame, 814, 1.55);
  const proposalIn = frameProgress(frame, 852, 892, Easing.out(Easing.cubic));

  return (
    <div style={atlasStyles.briefScene}>
      <section style={atlasStyles.briefDocument}>
        <PanelTop label="Document brief" status="sales strategy" />
        <div style={atlasStyles.documentPage}>
          <div style={atlasStyles.documentHeader}>
            <span>Logo Land sales strategy</span>
            <b>Draft v1</b>
          </div>
          {atlasBriefSections.map((section, index) => {
            const value = frameProgress(frame, 722 + index * 10, 760 + index * 10, Easing.out(Easing.cubic));
            const highlight = index === 2 ? frameProgress(frame, 838, 886, Easing.out(Easing.cubic)) : 0;
            return (
              <div
                key={section.heading}
                style={{
                  ...atlasStyles.briefSection,
                  opacity: value,
                  borderColor: highlight ? "rgba(86,199,184,.4)" : "rgba(17,17,17,.08)",
                  background: highlight ? "rgba(86,199,184,.08)" : "#fff",
                  transform: `translateY(${14 * (1 - value)}px)`,
                }}
              >
                <b>{section.heading}</b>
                <p>{section.body}</p>
              </div>
            );
          })}
        </div>
      </section>
      <section style={atlasStyles.briefSidePanel}>
        <PanelTop label="Sidepanel chat" status="modify brief" />
        <div style={atlasStyles.sidePanelChatFeed}>
          <ChatBubble role="assistant" value="I drafted the brief from the customer spreadsheet and the original request." frame={frame} start={742} />
          <ChatBubble role="user" value={typed} frame={frame} start={814} />
          <div style={{ ...atlasStyles.proposalCard, opacity: proposalIn, transform: `translateY(${14 * (1 - proposalIn)}px)` }}>
            <b>Proposed document change</b>
            <span>Replace soft CTA with a direct 15-minute rollout-audit ask.</span>
            <small>Changelog entry created</small>
          </div>
        </div>
        <div style={atlasStyles.sideChatBar}>
          <span style={atlasStyles.composerPlus}>+</span>
          <span>{typed || "Ask Atlas to revise the brief"}</span>
          <span style={atlasStyles.composerSend}>
            <SendArrow />
          </span>
        </div>
      </section>
    </div>
  );
}

function ChangeLogScene({ frame }: { frame: number }) {
  const accepted = frame >= 990;
  const applied = frame >= 1030;
  const documentUpdate = frameProgress(frame, 1016, 1060, Easing.out(Easing.cubic));
  const finalDetailsIn = frameProgress(frame, 1110, 1180, Easing.out(Easing.cubic));
  const finalPulse = 0.5 + Math.sin(frame / 10) * 0.5;

  return (
    <div style={atlasStyles.changeScene}>
      <section style={atlasStyles.changeDocument}>
        <PanelTop label="Document brief" status={applied ? "updated" : "pending change"} />
        <div style={atlasStyles.documentPageCompact}>
          <div style={atlasStyles.documentHeader}>
            <span>Offer</span>
            <b>{applied ? "Draft v2" : "Draft v1"}</b>
          </div>
          <div style={atlasStyles.beforeAfterBlock}>
            <small>Current paragraph</small>
            <p style={{ opacity: 1 - documentUpdate * 0.62 }}>
              Run a 15-minute audit on one active rollout and show where Logo Land can remove manual proofing steps this week.
            </p>
          </div>
          <div style={{ ...atlasStyles.appliedBlock, opacity: documentUpdate, transform: `translateY(${16 * (1 - documentUpdate)}px)` }}>
            <small>Applied paragraph</small>
            <p>
              Open with the 42-account customer sheet, then ask for a 15-minute pass on the rollout causing the most proofing friction.
            </p>
          </div>
          <div style={atlasStyles.documentMicroGrid}>
            {["subject line", "CTA", "proof point", "customer sheet"].map((item, index) => {
              const value = frameProgress(frame, 1030 + index * 8, 1066 + index * 8, Easing.out(Easing.cubic));
              return (
                <span key={item} style={{ opacity: value, transform: `translateY(${8 * (1 - value)}px)` }}>
                  <CheckGlyph color={green} size={13} strokeWidth={2.4} />
                  {item}
                </span>
              );
            })}
          </div>
          <div
            style={{
              ...atlasStyles.finalPackageStrip,
              opacity: finalDetailsIn,
              transform: `translateY(${16 * (1 - finalDetailsIn)}px)`,
              boxShadow: `0 0 ${18 + finalPulse * 24}px rgba(86,199,184,${0.06 + finalPulse * 0.05})`,
            }}
          >
            <b>Ready workspace package</b>
            <span>customer sheet linked</span>
            <span>strategy brief v2</span>
            <span>changelog accepted</span>
          </div>
        </div>
      </section>
      <section style={atlasStyles.changelogPanel}>
        <PanelTop label="Changelog" status={applied ? "applied" : "review required"} />
        <div style={atlasStyles.changeRows}>
          {atlasChangeRows.map((row, index) => {
            const value = frameProgress(frame, 924 + index * 12, 966 + index * 12, Easing.out(Easing.cubic));
            const rowAccepted = accepted && index < 2;
            const rowApplied = applied && index < 2;

            return (
              <div
                key={row.label}
                style={{
                  ...atlasStyles.changeRow,
                  opacity: value,
                  borderColor: rowAccepted ? "rgba(87,167,115,.34)" : "rgba(17,17,17,.1)",
                  transform: `translateX(${18 * (1 - value)}px)`,
                }}
              >
                <div style={atlasStyles.changeRowHeader}>
                  <b>{row.label}</b>
                  <span style={rowAccepted ? atlasStyles.reviewButtonApproved : atlasStyles.reviewButton}>{rowApplied ? "Applied" : rowAccepted ? "Accepted" : row.status}</span>
                </div>
                <small>Before</small>
                <p style={atlasStyles.beforeLine}>{row.before}</p>
                <small>After</small>
                <p style={atlasStyles.afterLine}>{row.after}</p>
              </div>
            );
          })}
        </div>
        <div style={atlasStyles.actionButtons}>
          <button style={atlasStyles.secondaryActionButton}>Request changes</button>
          <button style={accepted ? atlasStyles.reviewButtonApproved : atlasStyles.primaryActionButton}>{applied ? "Applied to brief" : accepted ? "Accepted" : "Accept proposed changes"}</button>
        </div>
        <div style={{ ...atlasStyles.auditTrailSummary, opacity: finalDetailsIn, transform: `translateY(${14 * (1 - finalDetailsIn)}px)` }}>
          {["Accepted by sales lead", "Applied to CTA + proof point", "Linked to 42-row customer sheet", "Saved as workspace revision v2"].map((item, index) => {
            const value = frameProgress(frame, 1124 + index * 14, 1172 + index * 14, Easing.out(Easing.cubic));
            return (
              <span key={item} style={{ opacity: value, transform: `translateX(${-10 * (1 - value)}px)` }}>
                <CheckGlyph color={green} size={13} strokeWidth={2.4} />
                {item}
              </span>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function PanelTop({ label, status }: { label: string; status: string }) {
  return (
    <div style={atlasStyles.panelTop}>
      <span>{label}</span>
      <b>{status}</b>
    </div>
  );
}

function CaptionScreen({ caption, frame }: { caption: AtlasScreenCaptionConfig; frame: number }) {
  const inProgress = frameProgress(frame, caption.start, caption.start + atlasCaptionConfig.screenTransition.enterFrames, Easing.out(Easing.cubic));
  const outProgress = frameProgress(frame, caption.end - atlasCaptionConfig.screenTransition.exitFrames, caption.end, Easing.in(Easing.cubic));
  const value = inProgress * (1 - outProgress);

  if (value <= 0) return null;

  return (
    <div
      style={{
        ...atlasStyles.captionScreen,
        fontFamily: atlasCaptionConfig.text.fontFamily,
        opacity: value,
        transform: `scale(${1 - atlasCaptionConfig.screenTransition.scaleAmount + value * atlasCaptionConfig.screenTransition.scaleAmount})`,
      }}
    >
      <span style={atlasStyles.captionEyebrow}>{caption.eyebrow}</span>
      <h2 style={atlasStyles.captionTitle}>{caption.title}</h2>
      <p style={atlasStyles.captionDetail}>{caption.detail}</p>
    </div>
  );
}

function GeneratedObjectList({ frame }: { frame: number }) {
  const items = [
    { label: "Overview", detail: "request, outputs, run trace", tone: teal },
    { label: "Customers", detail: "ranked spreadsheet", tone: green },
    { label: "Sales brief", detail: "strategy document", tone: accent },
    { label: "Changelog", detail: "reviewable edits", tone: "#8b7cf6" },
  ] as const;

  return (
    <div style={atlasStyles.packageList}>
      {items.map((item, index) => {
        const value = frameProgress(frame, 422 + index * 6, 452 + index * 6, Easing.out(Easing.cubic));
        return (
          <div
            key={item.label}
            style={{
              ...atlasStyles.generatedObjectItem,
              opacity: value,
              transform: `translateX(${-14 * (1 - value)}px)`,
            }}
          >
            <span style={{ ...atlasStyles.objectColorDot, background: item.tone }} />
            <b>{item.label}</b>
            <small>{item.detail}</small>
          </div>
        );
      })}
    </div>
  );
}

function PromptTraceRail({ frame }: { frame: number }) {
  const traces = [
    "parse sales request",
    "rank customers",
    "draft strategy brief",
    "open sidepanel chat",
    "track changes",
  ];

  return (
    <div style={atlasStyles.traceRail}>
      {traces.map((trace, index) => {
        const value = frameProgress(frame, 428 + index * 6, 470 + index * 6, Easing.out(Easing.cubic));
        return (
          <div key={trace} style={{ ...atlasStyles.traceItem, opacity: value }}>
            <span style={{ ...atlasStyles.traceCheck, background: value > 0.75 ? green : "rgba(17,17,17,.12)" }}>
              <CheckGlyph color="#fff" size={12} strokeWidth={2.4} />
            </span>
            <span>{trace}</span>
            <i style={{ ...atlasStyles.traceProgress, width: `${Math.min(100, value * 100)}%` }} />
          </div>
        );
      })}
    </div>
  );
}

function CustomerTableRow({ frame, index, row }: { frame: number; index: number; row: (typeof atlasCustomerRows)[number] }) {
  const value = frameProgress(frame, 544 + index * 8, 586 + index * 8, Easing.out(Easing.cubic));
  const selected = index === 0;
  const scoreIn = frameProgress(frame, 568 + index * 6, 608 + index * 6, Easing.out(Easing.cubic));

  return (
    <div
      style={{
        ...atlasStyles.customerTableRow,
        opacity: value,
        borderColor: selected ? "rgba(86,199,184,.42)" : "rgba(17,17,17,.08)",
        background: selected ? "rgba(86,199,184,.08)" : "#fff",
        transform: `translateY(${14 * (1 - value)}px)`,
      }}
    >
      <b>{row.company}</b>
      <span>{row.segment}</span>
      <span>{row.trigger}</span>
      <span>{row.contact}</span>
      <em>{row.priority}</em>
      <span style={atlasStyles.tableScore}>
        <b>{row.score}</b>
        <i style={atlasStyles.tableScoreTrack}>
          <span style={{ ...atlasStyles.tableScoreFill, width: `${row.score * scoreIn}%` }} />
        </i>
      </span>
      <span>{row.angle}</span>
    </div>
  );
}

function AtlasStatusBadge({ frame, label, start, tone }: { frame: number; label: string; start: number; tone: string }) {
  const value = frameProgress(frame, start, start + 12, Easing.out(Easing.cubic));
  const pulse = 0.5 + Math.sin((frame - start) / 7) * 0.5;

  return (
    <span
      style={{
        ...atlasStyles.statusBadge,
        opacity: value,
        color: tone,
        borderColor: `${tone}44`,
        transform: `translateY(${8 * (1 - value)}px) scale(${0.92 + value * 0.08})`,
        boxShadow: `0 0 ${8 + pulse * 18}px ${tone}18`,
      }}
    >
      <span style={{ ...atlasStyles.badgeDot, background: tone }} />
      {label}
    </span>
  );
}

function SignalRows({ compact = false, frame, mini = false }: { compact?: boolean; frame: number; mini?: boolean }) {
  const rows = mini ? atlasSignalRows.slice(0, 3) : atlasSignalRows;

  return (
    <div style={mini ? atlasStyles.signalRowsMini : atlasStyles.signalRows}>
      {rows.map((row, index) => {
        const value = frameProgress(frame, 424 + index * 5, 456 + index * 5, Easing.out(Easing.cubic));
        const fitValue = frameProgress(frame, 430 + index * 5, 476 + index * 5, Easing.out(Easing.cubic));
        return (
          <div
            key={row.company}
            style={{
              ...atlasStyles.signalRow,
              minHeight: compact ? 48 : mini ? 54 : 66,
              opacity: value,
              transform: `translateX(${-18 * (1 - value)}px)`,
            }}
          >
            <div style={atlasStyles.signalMain}>
              <b>{row.company}</b>
              <span>{row.signal}</span>
            </div>
            <div style={atlasStyles.signalFit}>
              <b>{row.fit}</b>
              <span style={atlasStyles.fitTrack}>
                <i style={{ ...atlasStyles.fitFill, width: `${row.fit * fitValue}%` }} />
              </span>
            </div>
            {!compact && !mini ? <em>{row.status}</em> : null}
          </div>
        );
      })}
    </div>
  );
}

function ChatBubble({ frame, role, start, value }: { frame: number; role: "user" | "assistant"; start: number; value: string }) {
  const inProgress = frameProgress(frame, start, start + 16, Easing.out(Easing.cubic));
  return (
    <div
      style={{
        ...(role === "user" ? atlasStyles.userBubble : atlasStyles.assistantBubble),
        opacity: inProgress,
        transform: `translateY(${12 * (1 - inProgress)}px)`,
      }}
    >
      {value}
      {frame >= start && frame < start + 42 ? <span style={atlasStyles.tinyCaret}>|</span> : null}
    </div>
  );
}

function WorkspacePointer({ frame }: { frame: number }) {
  const points: CursorPoint[] = [
    { frame: 432, x: 1160, y: 118, opacity: 0, scale: 0.68 },
    { frame: 468, x: 1112, y: 206, opacity: 1, scale: 0.68 },
    { frame: 536, x: 286, y: 170, opacity: 1, scale: 0.62 },
    { frame: 594, x: 1038, y: 318, opacity: 1, scale: 0.6 },
    { frame: 716, x: 510, y: 142, opacity: 1, scale: 0.62 },
    { frame: 824, x: 1188, y: 634, opacity: 1, scale: 0.58 },
    { frame: 918, x: 1054, y: 196, opacity: 1, scale: 0.6 },
    { frame: 990, x: 1250, y: 634, opacity: 1, scale: 0.58 },
    { frame: 1048, x: 524, y: 318, opacity: 1, scale: 0.58 },
    { frame: 1090, x: 524, y: 318, opacity: 0, scale: 0.58 },
  ];
  const cursor = interpolateWorkspaceCursor(frame, points);
  const hand = (frame >= 536 && frame < 560) || (frame >= 818 && frame < 844) || (frame >= 976 && frame < 1004);

  if (cursor.opacity <= 0) return null;

  return (
    <div
      style={{
        ...atlasStyles.workspaceCursor,
        opacity: cursor.opacity,
        transform: `translate(${cursor.x}px, ${cursor.y}px) scale(${cursor.scale ?? 0.64})`,
      }}
    >
      {hand ? <HandCursor size={72} /> : <ArrowCursor size={74} />}
    </div>
  );
}

function interpolateWorkspaceCursor(frame: number, points: CursorPoint[]) {
  const nextIndex = points.findIndex((point) => frame <= point.frame);
  if (nextIndex <= 0) return points[0];
  if (nextIndex === -1) return points[points.length - 1];
  const from = points[nextIndex - 1];
  const to = points[nextIndex];
  const progress = interpolate(frame, [from.frame, to.frame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return {
    x: from.x + (to.x - from.x) * progress,
    y: from.y + (to.y - from.y) * progress,
    opacity: from.opacity + (to.opacity - from.opacity) * progress,
    scale: (from.scale ?? 1) + ((to.scale ?? 1) - (from.scale ?? 1)) * progress,
  };
}

function WorkspaceCaption({ frame }: { frame: number }) {
  const active = atlasCaptionConfig.workspaceCaptions.find((caption) => frame >= caption.start && frame < caption.end);
  if (!active) return null;

  const value =
    frameProgress(frame, active.start, active.start + atlasCaptionConfig.workspaceTransition.enterFrames, Easing.out(Easing.cubic)) *
    (1 - frameProgress(frame, active.end - atlasCaptionConfig.workspaceTransition.exitFrames, active.end, Easing.in(Easing.cubic)));

  return (
    <div
      style={{
        ...atlasStyles.workspaceCaption,
        fontFamily: atlasCaptionConfig.text.fontFamily,
        opacity: value,
        transform: `translateX(-50%) translateY(${atlasCaptionConfig.workspaceTransition.yOffset * (1 - value)}px)`,
      }}
    >
      {active.text}
    </div>
  );
}

function WorkspaceMiniIcon({ name }: { name: string }) {
  if (name === "chat") return <ChatBubbleGlyph />;
  if (name === "sheet") return <SheetGlyph />;
  if (name === "document") return <FileGlyph />;
  if (name === "check") return <CheckGlyph color="currentColor" size={17} strokeWidth={2.1} />;
  if (name === "map") return <GridGlyph />;
  if (name === "source") return <FolderGlyph />;
  return <GridGlyph />;
}

function PlusMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{ display: "block" }}>
      <path d="M8 3.2v9.6M3.2 8h9.6" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function revealText(text: string, frame: number, start: number, charsPerFrame: number) {
  if (frame < start) return "";
  return text.slice(0, Math.min(text.length, Math.ceil((frame - start) * charsPerFrame)));
}

function ToolButton({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <span style={{ ...styles.toolButton, ...style }}>{children}</span>;
}

function DemoCursor({ frame }: { frame: number }) {
  const cursor = interpolateCursor(frame);
  const modeClick = Math.abs(frame - 50) < 7;
  const sendHover = frame >= sendCursorHandStart && frame < sendCursorHandEnd;
  const sendClick = Math.abs(frame - sendClickFrame) < 4;
  const clicking = modeClick || sendClick;
  const cursorSize = interpolate(frame, [0, sendClickFrame, 536], [112, 98, 76], {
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
      {sendHover ? <HandCursor size={cursorSize * 0.94} /> : <ArrowCursor size={cursorSize} />}
    </div>
  );
}

function interpolateCursor(frame: number) {
  const points: CursorPoint[] = [
    { frame: 0, x: 1094, y: 1134, opacity: 0, scale: 0.96 },
    { frame: 12, x: 1094, y: 1134, opacity: 0, scale: 0.96 },
    { frame: 40, x: 1090, y: 666, opacity: 1, scale: 1 },
    { frame: 62, x: 1090, y: 666, opacity: 1, scale: 1 },
    { frame: 76, x: 1128, y: 760, opacity: 0, scale: 0.96 },
    { frame: sendCursorHandStart - sendCursorApproachFrames, x: 1486, y: 1050, opacity: 0, scale: 0.96 },
    { frame: sendCursorHandStart, x: 1514, y: 704, opacity: 1, scale: 1 },
    { frame: sendClickFrame, x: 1514, y: 704, opacity: 1, scale: 1 },
    { frame: sendClickFrame + 8, x: 1514, y: 704, opacity: 1, scale: 1 },
    { frame: sendCursorHandEnd + 10, x: 1528, y: 774, opacity: 0, scale: 0.98 },
    { frame: statusCompletionStart + 18, x: 1528, y: 774, opacity: 0, scale: 0.98 },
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

function AtlasLogoLockup({
  frame,
  gap = 20,
  label = "Atlas",
  markColor = ink,
  markStyle,
  markSize = 104,
  markTileSize,
  markSideSpread,
  motion = "static",
  textStyle,
}: {
  frame: number;
  gap?: number;
  label?: string;
  markColor?: string;
  markStyle?: CSSProperties;
  markSize?: number;
  markSideSpread?: number;
  markTileSize?: number;
  motion?: AtlasLogoMotion;
  textStyle?: CSSProperties;
}) {
  return (
    <span style={{ ...styles.atlasLogoLockup, gap }}>
      <span style={{ ...styles.atlasLogoMarkFrame, ...markStyle }}>
        <AtlasMark color={markColor} frame={frame} motion={motion} size={markSize} sideSpreadOverride={markSideSpread} tileSize={markTileSize} />
      </span>
      <span style={{ ...styles.atlasLogoText, ...textStyle }}>{label}</span>
    </span>
  );
}

export function AtlasMark({
  ariaHidden = true,
  ariaLabel = "Atlas",
  className,
  frame,
  motion = "static",
  size = 48,
  color = ink,
  eyeColor,
  planningEyeScaleBoost = 0.32,
  sideSpreadOverride,
  tileSize = 22.4,
}: {
  ariaHidden?: boolean;
  ariaLabel?: string;
  className?: string;
  color?: string;
  eyeColor?: string;
  frame: number;
  motion?: AtlasLogoMotion;
  planningEyeScaleBoost?: number;
  sideSpreadOverride?: number;
  size?: number;
  tileSize?: number;
}) {
  const movingX = motion === "moving" ? Math.sin(frame / 8) * 3.8 : 0;
  const movingY = motion === "moving" ? Math.sin(frame / 11) * 1.6 : 0;
  const celebrateY = motion === "celebrate" ? -Math.max(0, Math.sin(frame / 7)) * 3.8 : 0;
  const eyes = atlasMarkEyes(frame, motion);
  const resolvedEyeColor = eyeColor ?? (color === "#fff" || color === "#ffffff" ? "#000" : "#fff");
  const sideSpread = sideSpreadOverride ?? Math.max(0, tileSize - 22.4) * 2.1;
  const eyeScale = 1 + Math.max(0, tileSize - 22.4) * 0.04 + (motion === "planning" ? planningEyeScaleBoost : 0);

  return (
    <svg
      width={size}
      height={size}
      viewBox="24 20 84 98"
      aria-hidden={ariaHidden}
      aria-label={ariaHidden ? undefined : ariaLabel}
      className={className}
      role={ariaHidden ? undefined : "img"}
      style={{ display: "block", color, overflow: "visible" }}
    >
      <g transform={`translate(${movingX.toFixed(2)} ${movingY + celebrateY})`} fill="currentColor">
        {qorperaMarkTiles.map(([baseX, baseY], index) => {
          const tile = atlasMarkTileMotion(frame, index, motion);
          const layoutX = baseX < 56 ? baseX - sideSpread : baseX > 56 ? baseX + sideSpread * 0.72 : baseX;
          const centerX = layoutX + tile.x + 9;
          const centerY = baseY + tile.y + 9;
          const showEyes = index === 0 && eyes.visible;

          return (
            <g
              className={`qorpera-atlas-tile qorpera-atlas-${qorperaMarkTileClasses[index]}`}
              key={index}
              transform={`translate(${centerX} ${centerY})`}
            >
              <g className="qorpera-atlas-tile-inner" transform={`rotate(${tile.rotate}) scale(${tile.scale})`}>
                <rect
                  className="qorpera-atlas-tile-shape"
                  x={-tileSize / 2}
                  y={-tileSize / 2}
                  width={tileSize}
                  height={tileSize}
                  rx={3.9}
                />
                {showEyes ? (
                  <g
                    className="qorpera-atlas-eyes"
                    fill={resolvedEyeColor}
                    opacity={eyes.opacity}
                    transform={`translate(${eyes.x} ${eyes.y})`}
                  >
                    <g
                      className="qorpera-atlas-eye-set"
                      transform={`scale(${eyeScale}) translate(0 -1.2) scale(1 ${eyes.scaleY}) translate(0 1.2)`}
                    >
                      <rect className="qorpera-atlas-eye" x={-6.15} y={-3.5} width={3.9} height={3.9} rx={0.85} />
                      <rect className="qorpera-atlas-eye" x={2.25} y={-3.5} width={3.9} height={3.9} rx={0.85} />
                    </g>
                  </g>
                ) : null}
              </g>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function atlasMarkTileMotion(frame: number, index: number, motion: AtlasLogoMotion) {
  if (motion === "wave") {
    if (index !== 2) return { x: 0, y: 0, scale: 1, rotate: 0 };
    return atlasLogoWaveTransform(frame);
  }

  if (motion === "thinking") {
    if (index === 0) return atlasLogoThinkingHead(frame);
    if (index === 2) return atlasLogoThinkingHand(frame);
    return { x: 0, y: 0, scale: 1, rotate: 0 };
  }

  if (motion === "planning") {
    return atlasLogoPlanningTile(frame, index);
  }

  if (motion === "moving") {
    const stride = Math.sin(frame / 6 + index * 0.9);
    const isFoot = index >= 4;
    return {
      x: stride * (isFoot ? 2.4 : 1.3),
      y: Math.cos(frame / 7 + index * 0.5) * (isFoot ? 1.9 : 0.9),
      scale: 1,
      rotate: 0,
    };
  }

  if (motion === "celebrate") {
    const hop = Math.max(0, Math.sin(frame / 5 + index * 0.78));
    const faceExpand = index === 0 ? frameProgress(frame, celebrationFaceExpandStart, celebrationFaceExpandEnd, Easing.out(Easing.cubic)) : 0;

    return {
      x: Math.sin(frame / 6 + index) * 2.6,
      y: -hop * 12,
      scale: 1 + hop * 0.12 + faceExpand * 0.32,
      rotate: Math.sin(frame / 8 + index) * 4,
    };
  }

  return { x: 0, y: 0, scale: 1, rotate: 0 };
}

function atlasLogoWaveTransform(frame: number) {
  const progress = ((frame % 43) / 43) * 100;

  return interpolateTransform(progress, [
    [0, 0, 0, 0, 1],
    [18, -1, -5, -16, 1],
    [36, 2, -4, 12, 1],
    [54, -1, -3, -10, 1],
    [72, 1, -1, 5, 1],
    [100, 0, 0, 0, 1],
  ]);
}

function atlasLogoThinkingHead(frame: number) {
  const progress = ((frame % 50) / 50) * 100;

  return interpolateTransform(progress, [
    [0, 0, 0, 0, 1],
    [66, 0, 0, 0, 1],
    [78, 0, -0.6, -2, 1],
    [90, 0, -1.2, 2.5, 1],
    [100, 0, 0, 0, 1],
  ]);
}

function atlasLogoThinkingHand(frame: number) {
  const progress = ((frame % 50) / 50) * 100;

  return interpolateTransform(progress, [
    [0, 0, 0, 0, 1],
    [66, 0, 0, 0, 1],
    [78, -1.3, -2.2, 0, 1],
    [90, -0.3, -1.1, 0, 1],
    [100, 0, 0, 0, 1],
  ]);
}

function atlasLogoPlanningTile(frame: number, index: number) {
  const enter = frameProgress(frame, 0, 18, Easing.out(Easing.cubic));
  const thinking = frame >= 18 ? Math.sin((frame - 18) / 15) : 0;
  const glance = Math.sin((frame / 44) * Math.PI * 2);
  const tap = Math.max(0, Math.sin((frame / 14 + index * 0.55) * Math.PI));
  const settle = Math.sin((frame / 16 + index * 0.55) * Math.PI);

  if (index === 0) {
    return {
      x: -0.8 + enter * 0.8 + thinking * 0.45,
      y: -0.4 + Math.cos(frame / 25) * 0.35,
      rotate: -2 + enter * 2 - thinking * 3.4,
      scale: 1 + enter * 0.012,
    };
  }

  if (index === 1) {
    return {
      x: -0.6 + glance * 0.35,
      y: -0.4 - tap * 1.1,
      rotate: -4 + glance * 3,
      scale: 1 + tap * 0.025,
    };
  }

  if (index === 2) {
    return {
      x: -5.4 * enter + glance * 0.35,
      y: -3.4 * enter + thinking * 0.65 - tap * 0.4,
      rotate: 16 - enter * 18 + thinking * 4,
      scale: 1 + tap * 0.025,
    };
  }

  if (index === 3) {
    return {
      x: Math.sin(frame / 11) * 0.9,
      y: Math.cos(frame / 13) * 0.75,
      rotate: settle * 1.8,
      scale: 1 + Math.max(0, settle) * 0.025,
    };
  }

  return {
    x: (index === 4 ? -1 : 1) * Math.sin(frame / 14 + index) * 1.35,
    y: Math.max(0, Math.sin(frame / 10 + index * 0.8)) * -2.2,
    rotate: (index === 4 ? -1 : 1) * Math.sin(frame / 12 + index) * 3.4,
    scale: 1 + Math.max(0, Math.sin(frame / 10 + index * 0.8)) * 0.04,
  };
}

function interpolateTransform(progress: number, stops: Array<[number, number, number, number, number]>) {
  const nextIndex = stops.findIndex(([stop]) => progress <= stop);
  const index = nextIndex <= 0 ? 1 : nextIndex;
  const from = stops[index - 1];
  const to = stops[index] ?? stops[stops.length - 1];
  const span = Math.max(1, to[0] - from[0]);
  const amount = Math.max(0, Math.min(1, (progress - from[0]) / span));
  const eased = Easing.inOut(Easing.cubic)(amount);

  return {
    x: from[1] + (to[1] - from[1]) * eased,
    y: from[2] + (to[2] - from[2]) * eased,
    rotate: from[3] + (to[3] - from[3]) * eased,
    scale: from[4] + (to[4] - from[4]) * eased,
  };
}

function atlasMarkEyes(frame: number, motion: AtlasLogoMotion) {
  const progress = ((frame % 43) / 43) * 100;
  const blink = progress >= 38 && progress <= 58 ? Math.sin(((progress - 38) / 20) * Math.PI) : 0;
  const blinkScale = 1 - blink * 0.8;

  if (motion === "wave") {
    return { opacity: 1, scaleY: blinkScale, visible: true, x: 0, y: 0 };
  }

  if (motion === "celebrate") {
    const bounce = Math.max(0, Math.sin(frame / 5));

    return {
      opacity: 1,
      scaleY: blinkScale,
      visible: true,
      x: Math.sin(frame / 7) * 0.35,
      y: -0.2 - bounce * 0.36,
    };
  }

  if (motion === "moving") {
    return {
      opacity: 1,
      scaleY: blinkScale,
      visible: true,
      x: Math.sin(frame / 10) * 0.3,
      y: 0,
    };
  }

  if (motion === "planning") {
    return {
      opacity: 1,
      scaleY: blinkScale,
      visible: true,
      x: Math.sin(frame / 17) * 0.7,
      y: 0.42 + Math.sin(frame / 23) * 0.12,
    };
  }

  return { opacity: 1, scaleY: blinkScale, visible: true, x: 0, y: 0 };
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

function FileGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" style={{ display: "block" }}>
      <path d="M4.2 2.1h4.9l2.7 2.8v9H4.2Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.35" />
      <path d="M9 2.4v2.9h2.8M6.1 8h3.8M6.1 10.5h3.2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
    </svg>
  );
}

function SheetGlyph() {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" aria-hidden="true" style={{ display: "block" }}>
      <rect x="2.6" y="2.7" width="11.8" height="11.6" rx="1.8" fill="none" stroke="currentColor" strokeWidth="1.35" />
      <path d="M2.9 6.4h11.2M2.9 10.1h11.2M6.5 3.1v10.8M10.2 3.1v10.8" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.15" />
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

function CheckGlyph({ color = "#fff", size = 16, strokeWidth = 2 }: { color?: string; size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" style={{ display: "block" }}>
      <path d="m3.2 8.3 3 3.1 6.6-7" fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} />
    </svg>
  );
}

function ProfileGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" style={{ display: "block" }}>
      <circle cx="11" cy="11" r="8.7" fill="none" stroke="currentColor" strokeWidth="1.45" />
      <circle cx="11" cy="8.7" r="2.35" fill="currentColor" />
      <path d="M6.9 15.8c.7-2 2.1-3 4.1-3s3.4 1 4.1 3" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.55" />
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

function DebugOverlay({ frame, playbackFrame, beat }: { frame: number; playbackFrame?: number; beat: AtlasBeatId }) {
  return (
    <div style={styles.debugOverlay}>
      <div>frame {Math.round(playbackFrame ?? frame)}</div>
      {playbackFrame === undefined ? null : <div>motion {Math.round(frame)}</div>}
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

const atlasStyles: Record<string, CSSProperties> = {
  workspaceFrame: {
    position: "absolute",
    left: "50%",
    top: "50%",
    width: 1540,
    height: 884,
    maxWidth: "calc(100% - 160px)",
    maxHeight: "calc(100% - 112px)",
    border: "1px solid rgba(255,255,255,.12)",
    borderRadius: 18,
    background: "linear-gradient(180deg, #111 0, #111 72px, #f7f5f0 72px, #f7f5f0 100%)",
    color: ink,
    overflow: "hidden",
    boxShadow: "0 42px 140px rgba(0,0,0,.46)",
    transformOrigin: "50% 50%",
  },
  topBar: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    zIndex: 10,
    height: 72,
    display: "grid",
    gridTemplateColumns: "232px 1fr auto auto",
    alignItems: "center",
    gap: 16,
    padding: "0 30px",
    color: "#fff",
  },
  workspaceIdentity: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    minWidth: 0,
  },
  identityText: {
    color: "#fff",
    fontFamily: '"Archivo", "Inter", ui-sans-serif, system-ui, sans-serif',
    fontSize: 16,
    fontWeight: 900,
  },
  workspaceCrumb: {
    minWidth: 0,
    color: "rgba(255,255,255,.58)",
    fontSize: 12,
    fontWeight: 850,
    textTransform: "uppercase",
  },
  workspaceTitleBlock: {
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  workspaceTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: 900,
    lineHeight: 1.05,
  },
  workspaceSubtitle: {
    color: "rgba(255,255,255,.56)",
    fontSize: 12,
    fontWeight: 750,
  },
  topStatusStrip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 9,
    height: 36,
    padding: "0 13px",
    border: "1px solid rgba(255,255,255,.16)",
    borderRadius: 999,
    color: "rgba(255,255,255,.78)",
    background: "rgba(255,255,255,.06)",
    fontSize: 12,
    fontWeight: 850,
  },
  liveDotWrap: {
    position: "relative",
    display: "inline-flex",
    width: 10,
    height: 10,
  },
  liveDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    background: teal,
    boxShadow: `0 0 16px ${teal}`,
  },
  profileBubble: {
    display: "grid",
    placeItems: "center",
    width: 38,
    height: 38,
    border: "1px solid rgba(255,255,255,.22)",
    borderRadius: 999,
    color: "#fff",
  },
  tabBar: {
    position: "absolute",
    left: 30,
    right: 30,
    top: 82,
    zIndex: 12,
    display: "flex",
    alignItems: "center",
    gap: 9,
    height: 46,
  },
  workspaceTab: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 40,
    minWidth: 142,
    maxWidth: 210,
    padding: "0 13px",
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 850,
    overflow: "hidden",
    whiteSpace: "nowrap",
  },
  tabActiveLight: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 0,
    height: 2,
    borderRadius: 999,
    background: `linear-gradient(90deg, ${teal}, ${accent}, ${green})`,
  },
  addTabButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    height: 40,
    padding: "0 12px",
    border: "1px solid rgba(17,17,17,.12)",
    borderRadius: 8,
    background: "rgba(255,255,255,.72)",
    color: "rgba(17,17,17,.64)",
    fontSize: 13,
    fontWeight: 850,
  },
  workspaceBody: {
    position: "absolute",
    left: 24,
    right: 24,
    top: 136,
    bottom: 24,
    borderRadius: 16,
    background: "#fff",
    overflow: "hidden",
    boxShadow: "0 28px 100px rgba(0,0,0,.16)",
  },
  finalGlow: {
    position: "absolute",
    left: "50%",
    top: "52%",
    zIndex: 2,
    width: 1220,
    height: 640,
    borderRadius: 999,
    background: "radial-gradient(circle at 50% 50%, rgba(86,199,184,.18), rgba(210,88,69,.12) 42%, rgba(255,255,255,0) 72%)",
    pointerEvents: "none",
  },
  sceneLayer: {
    position: "absolute",
    inset: 0,
    zIndex: 4,
    padding: 24,
    transformOrigin: "50% 50%",
  },
  activityGrid: {
    position: "absolute",
    inset: 0,
    zIndex: 1,
    overflow: "hidden",
    background:
      "linear-gradient(90deg, rgba(17,17,17,.035) 1px, transparent 1px), linear-gradient(180deg, rgba(17,17,17,.035) 1px, transparent 1px)",
    backgroundSize: "48px 48px",
  },
  activityScan: {
    position: "absolute",
    top: -160,
    width: 190,
    height: 1060,
    background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(86,199,184,.16), rgba(255,255,255,0))",
    filter: "blur(5px)",
  },
  activityPanel: {
    position: "absolute",
    width: 710,
    height: 124,
    border: "1px dashed rgba(17,17,17,.18)",
    borderRadius: 14,
    background: "rgba(255,255,255,.42)",
  },
  overviewGrid: {
    display: "grid",
    gridTemplateColumns: "1.05fr 1.05fr .88fr",
    gridTemplateRows: "290px 1fr",
    gap: 16,
    height: "100%",
  },
  generatedOverviewGrid: {
    display: "grid",
    gridTemplateColumns: "1.05fr 1fr .78fr",
    gridTemplateRows: "288px 1fr",
    gap: 14,
    height: "100%",
  },
  generatedPanel: {
    position: "relative",
    minHeight: 0,
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "rgba(255,255,255,.92)",
    overflow: "hidden",
    boxShadow: "0 20px 70px rgba(0,0,0,.055)",
  },
  generatedHeroHeader: {
    display: "grid",
    gridTemplateColumns: "1fr auto",
    gap: 22,
    alignItems: "start",
    padding: "22px 24px 0",
  },
  generatedTitle: {
    margin: 0,
    maxWidth: 720,
    fontSize: 32,
    lineHeight: 1.02,
    fontWeight: 900,
    color: ink,
  },
  generatedPromptText: {
    maxWidth: 850,
    margin: "15px 0 0",
    color: "rgba(17,17,17,.62)",
    fontSize: 15,
    fontWeight: 760,
    lineHeight: 1.35,
  },
  generatedObjectItem: {
    display: "grid",
    gridTemplateColumns: "10px 1fr",
    gap: "5px 11px",
    minHeight: 54,
    padding: "10px 12px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "#fbfaf6",
    fontSize: 13,
    fontWeight: 880,
  },
  objectColorDot: {
    gridRow: "1 / 3",
    alignSelf: "stretch",
    width: 6,
    borderRadius: 999,
  },
  captionScreen: {
    position: "absolute",
    inset: 0,
    zIndex: 24,
    display: "grid",
    alignContent: "center",
    justifyItems: "center",
    gap: 14,
    padding: "0 170px",
    background: "linear-gradient(135deg, rgba(17,17,17,.96), rgba(20,22,22,.92) 58%, rgba(210,88,69,.82))",
    color: "#fff",
    textAlign: "center",
    pointerEvents: "none",
  },
  captionEyebrow: {
    color: teal,
    fontSize: 12,
    fontWeight: 950,
    letterSpacing: ".18em",
    textTransform: "uppercase",
  },
  captionTitle: {
    margin: 0,
    maxWidth: 780,
    color: "#fff",
    fontSize: 48,
    lineHeight: 1,
    fontWeight: 950,
  },
  captionDetail: {
    margin: 0,
    maxWidth: 740,
    color: "rgba(255,255,255,.76)",
    fontSize: 17,
    lineHeight: 1.36,
    fontWeight: 720,
  },
  sheetScene: {
    display: "grid",
    gridTemplateColumns: "1fr 338px",
    gap: 14,
    height: "100%",
  },
  sheetPanel: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  sheetToolbar: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr auto",
    alignItems: "center",
    gap: 10,
    minHeight: 48,
    padding: "0 18px",
    borderBottom: "1px solid rgba(17,17,17,.07)",
    background: "#fbfaf6",
    color: "rgba(17,17,17,.6)",
    fontSize: 12,
    fontWeight: 850,
  },
  customerTable: {
    display: "grid",
    gap: 7,
    padding: 16,
  },
  customerHeader: {
    display: "grid",
    gridTemplateColumns: "1.22fr .88fr .98fr .72fr 68px 98px 1.2fr",
    gap: 10,
    padding: "0 12px",
    color: "rgba(17,17,17,.44)",
    fontSize: 10,
    fontWeight: 950,
    letterSpacing: ".12em",
    textTransform: "uppercase",
  },
  customerTableRow: {
    display: "grid",
    gridTemplateColumns: "1.22fr .88fr .98fr .72fr 68px 98px 1.2fr",
    alignItems: "center",
    gap: 10,
    minHeight: 58,
    padding: "0 12px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    color: "rgba(17,17,17,.7)",
    fontSize: 12,
    fontWeight: 760,
  },
  tableScore: {
    display: "grid",
    gridTemplateColumns: "28px 1fr",
    alignItems: "center",
    gap: 7,
    fontWeight: 900,
  },
  tableScoreTrack: {
    position: "relative",
    display: "block",
    height: 5,
    borderRadius: 999,
    background: "rgba(17,17,17,.08)",
    overflow: "hidden",
  },
  tableScoreFill: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: 999,
    background: green,
  },
  sheetInspector: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  inspectorNoteGrid: {
    display: "grid",
    gap: 9,
    margin: "0 20px",
    padding: 16,
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "#fbfaf6",
    color: "rgba(17,17,17,.66)",
    fontSize: 13,
    lineHeight: 1.35,
  },
  briefScene: {
    display: "grid",
    gridTemplateColumns: "1fr 384px",
    gap: 14,
    height: "100%",
  },
  briefDocument: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  documentPage: {
    margin: "20px auto",
    width: 720,
    minHeight: 560,
    padding: 28,
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "#fff",
    boxShadow: "0 28px 80px rgba(0,0,0,.08)",
  },
  documentPageCompact: {
    margin: "20px auto",
    width: 650,
    minHeight: 560,
    padding: 28,
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "#fff",
    boxShadow: "0 28px 80px rgba(0,0,0,.08)",
  },
  documentHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
    paddingBottom: 14,
    borderBottom: "1px solid rgba(17,17,17,.08)",
    color: "rgba(17,17,17,.52)",
    fontSize: 12,
    fontWeight: 900,
    textTransform: "uppercase",
  },
  briefSection: {
    marginTop: 12,
    padding: 14,
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    fontSize: 14,
    lineHeight: 1.38,
  },
  briefSidePanel: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  sidePanelChatFeed: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 14,
    padding: 18,
    overflow: "hidden",
    background: "linear-gradient(180deg, #fff, #fbfaf6)",
  },
  sideChatBar: {
    display: "grid",
    gridTemplateColumns: "38px 1fr 42px",
    alignItems: "center",
    gap: 7,
    minHeight: 60,
    margin: "0 16px 16px",
    padding: "0 9px",
    border: "1px solid rgba(17,17,17,.12)",
    borderRadius: 12,
    background: "#fff",
    color: "rgba(17,17,17,.74)",
    fontSize: 12,
    fontWeight: 820,
  },
  proposalCard: {
    display: "grid",
    gap: 7,
    padding: 14,
    border: "1px solid rgba(86,199,184,.32)",
    borderRadius: 8,
    background: "rgba(86,199,184,.08)",
    color: ink,
    fontSize: 12,
    lineHeight: 1.35,
  },
  changeScene: {
    display: "grid",
    gridTemplateColumns: "1fr 450px",
    gap: 14,
    height: "100%",
  },
  changeDocument: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  changelogPanel: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  beforeAfterBlock: {
    padding: 15,
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "#fbfaf6",
    color: "rgba(17,17,17,.58)",
    fontSize: 14,
    lineHeight: 1.38,
  },
  appliedBlock: {
    marginTop: 14,
    padding: 15,
    border: "1px solid rgba(87,167,115,.28)",
    borderRadius: 8,
    background: "rgba(87,167,115,.1)",
    color: ink,
    fontSize: 14,
    lineHeight: 1.38,
  },
  documentMicroGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 10,
    marginTop: 18,
  },
  finalPackageStrip: {
    display: "grid",
    gridTemplateColumns: "1.2fr 1fr 1fr 1fr",
    alignItems: "center",
    gap: 9,
    marginTop: 20,
    padding: "14px 16px",
    border: "1px solid rgba(86,199,184,.28)",
    borderRadius: 8,
    background: "linear-gradient(90deg, rgba(86,199,184,.1), rgba(87,167,115,.08))",
    color: ink,
    fontSize: 12,
    fontWeight: 850,
  },
  changeRows: {
    display: "grid",
    gap: 8,
    padding: 12,
  },
  changeRow: {
    display: "grid",
    gap: 5,
    padding: 10,
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fbfaf6",
    fontSize: 12,
    lineHeight: 1.25,
  },
  changeRowHeader: {
    display: "grid",
    gridTemplateColumns: "1fr auto",
    alignItems: "center",
    gap: 10,
    color: ink,
  },
  beforeLine: {
    margin: 0,
    color: "rgba(17,17,17,.5)",
    textDecoration: "line-through",
  },
  afterLine: {
    margin: 0,
    color: ink,
    fontWeight: 820,
  },
  auditTrailSummary: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    columnGap: 10,
    rowGap: 7,
    margin: "10px 16px 0",
    padding: 10,
    border: "1px solid rgba(87,167,115,.24)",
    borderRadius: 8,
    background: "rgba(87,167,115,.08)",
    color: "rgba(17,17,17,.68)",
    fontSize: 12,
    fontWeight: 820,
  },
  heroPanel: {
    position: "relative",
    minHeight: 0,
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "rgba(255,255,255,.9)",
    overflow: "hidden",
    boxShadow: "0 20px 70px rgba(0,0,0,.06)",
  },
  sidePanel: {
    position: "relative",
    gridColumn: "3",
    minHeight: 0,
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "rgba(255,255,255,.9)",
    overflow: "hidden",
    boxShadow: "0 20px 70px rgba(0,0,0,.06)",
  },
  panelTop: {
    height: 52,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 22px",
    borderBottom: "1px solid rgba(17,17,17,.08)",
    color: accent,
    fontSize: 11,
    fontWeight: 900,
    letterSpacing: ".15em",
    textTransform: "uppercase",
  },
  heroHeader: {
    display: "grid",
    gridTemplateColumns: "1fr auto",
    gap: 24,
    alignItems: "start",
    padding: "24px 26px 0",
  },
  sceneTitle: {
    margin: 0,
    maxWidth: 760,
    fontSize: 34,
    lineHeight: 1.02,
    fontWeight: 900,
    color: ink,
  },
  heroBadgeStack: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    alignItems: "end",
  },
  statusBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    height: 30,
    padding: "0 11px",
    border: "1px solid currentColor",
    borderRadius: 999,
    background: "rgba(255,255,255,.78)",
    fontSize: 11,
    fontWeight: 900,
    textTransform: "uppercase",
  },
  badgeDot: {
    width: 7,
    height: 7,
    borderRadius: 999,
  },
  statGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 12,
    padding: "24px 26px 26px",
  },
  statCard: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "end",
    gap: 6,
    minHeight: 126,
    padding: "18px 18px 16px",
    border: "1px solid rgba(17,17,17,.09)",
    borderRadius: 8,
    background: "#fbfaf6",
    overflow: "hidden",
  },
  statValue: {
    fontSize: 34,
    lineHeight: 1,
    fontWeight: 900,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: 900,
    color: ink,
  },
  statDetail: {
    fontSize: 12,
    fontWeight: 750,
    color: "rgba(17,17,17,.52)",
  },
  statAccent: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  packageList: {
    padding: 18,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  packageListItem: {
    display: "grid",
    gridTemplateColumns: "28px 1fr auto",
    alignItems: "center",
    gap: 10,
    minHeight: 44,
    padding: "0 12px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "#fbfaf6",
    fontSize: 13,
    fontWeight: 850,
  },
  packageListIcon: {
    display: "grid",
    placeItems: "center",
    width: 28,
    height: 28,
    borderRadius: 7,
    background: "rgba(17,17,17,.06)",
    color: "rgba(17,17,17,.66)",
    fontSize: 11,
    fontWeight: 900,
  },
  signalRows: {
    display: "flex",
    flexDirection: "column",
    gap: 9,
    padding: 18,
  },
  signalRowsMini: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    marginTop: 16,
  },
  signalRow: {
    display: "grid",
    gridTemplateColumns: "1fr 118px auto",
    alignItems: "center",
    gap: 12,
    padding: "10px 14px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "#fbfaf6",
  },
  signalMain: {
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: 4,
    fontSize: 12,
  },
  signalFit: {
    display: "grid",
    gridTemplateColumns: "34px 1fr",
    alignItems: "center",
    gap: 8,
    fontSize: 12,
    fontWeight: 900,
  },
  fitTrack: {
    position: "relative",
    display: "block",
    width: "100%",
    height: 5,
    borderRadius: 999,
    background: "rgba(17,17,17,.08)",
    overflow: "hidden",
  },
  fitFill: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: 999,
    background: green,
  },
  traceRail: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: 10,
    padding: "28px 22px",
  },
  traceRailDense: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: 10,
    padding: 0,
    marginTop: 24,
  },
  traceItem: {
    position: "relative",
    minHeight: 116,
    padding: "16px 13px",
    border: "1px solid rgba(17,17,17,.09)",
    borderRadius: 8,
    background: "#fbfaf6",
    overflow: "hidden",
    fontSize: 12,
    fontWeight: 850,
  },
  traceCheck: {
    display: "grid",
    placeItems: "center",
    width: 26,
    height: 26,
    marginBottom: 12,
    borderRadius: 999,
  },
  traceProgress: {
    position: "absolute",
    left: 0,
    bottom: 0,
    height: 3,
    borderRadius: 999,
    background: `linear-gradient(90deg, ${teal}, ${green})`,
  },
  chatScene: {
    display: "grid",
    gridTemplateColumns: "1fr 370px",
    gap: 16,
    height: "100%",
  },
  chatPanel: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  chatTranscript: {
    flex: 1,
    minHeight: 0,
    padding: "28px 34px",
    background: "linear-gradient(180deg, #fff, #fbfaf6)",
  },
  userBubble: {
    marginLeft: "auto",
    maxWidth: 680,
    padding: "17px 19px",
    borderRadius: 16,
    background: ink,
    color: "#fff",
    fontSize: 18,
    fontWeight: 750,
    lineHeight: 1.3,
  },
  assistantBubble: {
    maxWidth: 680,
    padding: "17px 19px",
    borderRadius: 16,
    background: "#f3efe6",
    color: ink,
  },
  assistantAnswer: {
    marginTop: 26,
    maxWidth: 760,
    padding: 20,
    border: "1px solid rgba(17,17,17,.09)",
    borderRadius: 12,
    background: "#fff",
    boxShadow: "0 18px 54px rgba(0,0,0,.06)",
  },
  chatLogoText: {
    fontSize: 17,
    fontWeight: 900,
  },
  answerLines: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    marginTop: 18,
  },
  skeletonLine: {
    display: "block",
    height: 12,
    borderRadius: 999,
    background: "linear-gradient(90deg, rgba(17,17,17,.08), rgba(17,17,17,.14), rgba(17,17,17,.08))",
  },
  citationRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 18,
  },
  sourceChip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 30,
    padding: "0 10px",
    borderRadius: 999,
    background: "rgba(17,17,17,.05)",
    fontSize: 11,
    fontWeight: 900,
    textTransform: "uppercase",
  },
  composer: {
    display: "grid",
    gridTemplateColumns: "42px 1fr 46px",
    alignItems: "center",
    gap: 8,
    minHeight: 68,
    margin: "0 34px 28px",
    padding: "0 12px",
    border: "1px solid rgba(17,17,17,.12)",
    borderRadius: 14,
    background: "#fbfaf6",
    color: "rgba(17,17,17,.78)",
    fontSize: 14,
    fontWeight: 800,
  },
  composerPlus: {
    display: "grid",
    placeItems: "center",
    width: 42,
    height: 42,
    borderRadius: 8,
    color: ink,
    fontSize: 28,
    lineHeight: 1,
  },
  composerSend: {
    display: "grid",
    placeItems: "center",
    width: 46,
    height: 46,
    borderRadius: 12,
    background: ink,
    color: "#fff",
  },
  chatSidePanel: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  capsuleStack: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: 18,
  },
  capsuleItem: {
    display: "grid",
    gridTemplateColumns: "8px 1fr auto",
    alignItems: "center",
    gap: 11,
    minHeight: 56,
    padding: "0 13px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "#fbfaf6",
    fontSize: 13,
    fontWeight: 850,
  },
  capsuleAccent: {
    width: 8,
    height: 34,
    borderRadius: 999,
  },
  mapScene: {
    display: "grid",
    gridTemplateColumns: "1fr 430px",
    gap: 16,
    height: "100%",
  },
  mapPanel: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  mapInspector: {
    padding: 0,
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  inspectorTitle: {
    margin: "22px 24px 0",
    fontSize: 32,
    lineHeight: 1.05,
    fontWeight: 900,
  },
  inspectorMeta: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    margin: "16px 24px",
    color: "rgba(17,17,17,.58)",
    fontSize: 13,
    fontWeight: 750,
  },
  inspectorScore: {
    display: "flex",
    alignItems: "baseline",
    gap: 8,
    margin: "20px 24px",
    padding: 18,
    borderRadius: 8,
    background: "#fbfaf6",
  },
  networkCanvas: {
    position: "relative",
    height: "calc(100% - 52px)",
    overflow: "hidden",
    background:
      "radial-gradient(circle at 50% 46%, rgba(86,199,184,.18), rgba(255,255,255,0) 42%), linear-gradient(180deg, #fbfaf6, #fff)",
  },
  networkSvg: {
    position: "absolute",
    inset: 0,
    zIndex: 1,
  },
  networkSweep: {
    position: "absolute",
    top: -80,
    zIndex: 2,
    width: 170,
    height: 780,
    background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(210,88,69,.22), rgba(255,255,255,0))",
    filter: "blur(7px)",
  },
  networkNode: {
    position: "absolute",
    zIndex: 3,
    display: "grid",
    placeItems: "center",
    borderRadius: 18,
    color: "#fff",
    fontSize: 10,
    fontWeight: 900,
    textAlign: "center",
  },
  sourcesScene: {
    display: "grid",
    gridTemplateColumns: "1fr 420px",
    gap: 16,
    height: "100%",
  },
  sourcesBoard: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  sourceCardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 14,
    padding: 22,
  },
  sourceCard: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
    minHeight: 174,
    padding: 18,
    border: "1px solid rgba(17,17,17,.09)",
    borderRadius: 8,
    background: "#fbfaf6",
  },
  sourceValue: {
    fontSize: 24,
    lineHeight: 1,
    fontWeight: 900,
    color: ink,
  },
  sourceLabel: {
    fontSize: 13,
    fontWeight: 900,
    color: ink,
  },
  sourceDetail: {
    fontSize: 12,
    fontWeight: 750,
    color: "rgba(17,17,17,.54)",
  },
  sourceIcon: {
    display: "grid",
    placeItems: "center",
    width: 36,
    height: 36,
    marginBottom: 18,
    borderRadius: 8,
    background: "rgba(17,17,17,.05)",
  },
  evidenceTimeline: {
    display: "grid",
    gridTemplateColumns: "repeat(5, 1fr)",
    gap: 10,
    padding: "0 22px 22px",
  },
  evidenceItem: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: 10,
    minHeight: 108,
    padding: 14,
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
    fontSize: 12,
    fontWeight: 850,
  },
  evidenceNumber: {
    display: "grid",
    placeItems: "center",
    width: 28,
    height: 28,
    borderRadius: 999,
    background: "rgba(17,17,17,.06)",
    color: "rgba(17,17,17,.58)",
    fontSize: 11,
    fontWeight: 900,
    transformOrigin: "center",
  },
  evidenceLabel: {
    fontSize: 13,
    lineHeight: 1.15,
    fontWeight: 900,
  },
  evidenceProgress: {
    position: "absolute",
    left: 0,
    bottom: 0,
    height: 3,
    borderRadius: 999,
    background: accent,
  },
  claimDetail: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  claimQuote: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    margin: 22,
    padding: 20,
    borderRadius: 8,
    background: "#fbfaf6",
  },
  claimActions: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 10,
    padding: "0 22px",
  },
  packageScene: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: "1fr 410px",
    gap: 16,
    height: "100%",
  },
  emailWorkspace: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  emailHeaderLine: {
    margin: "24px 28px 0",
    padding: "14px 16px",
    border: "1px solid rgba(210,88,69,.18)",
    borderRadius: 8,
    background: "rgba(210,88,69,.06)",
    color: ink,
    fontSize: 15,
    fontWeight: 850,
  },
  emailBodyLive: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    padding: "24px 28px",
    fontSize: 16,
    lineHeight: 1.42,
    color: "rgba(17,17,17,.78)",
  },
  editedSentence: {
    margin: 0,
    padding: "12px 14px",
    borderRadius: 8,
    background: "rgba(86,199,184,.12)",
    color: ink,
    fontWeight: 850,
  },
  attachmentRowFast: {
    display: "flex",
    gap: 10,
    padding: "0 28px",
  },
  packageStack: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  packageArtifact: {
    display: "grid",
    gridTemplateColumns: "38px 1fr auto",
    alignItems: "center",
    gap: 12,
    minHeight: 64,
    margin: "13px 18px",
    padding: "0 14px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "#fbfaf6",
    fontSize: 13,
    fontWeight: 850,
  },
  packageArtifactIcon: {
    display: "grid",
    placeItems: "center",
    width: 38,
    height: 38,
    borderRadius: 8,
    background: "rgba(17,17,17,.05)",
  },
  inlineComment: {
    position: "absolute",
    right: 472,
    bottom: 70,
    zIndex: 10,
    display: "grid",
    gridTemplateColumns: "1fr auto",
    gap: 8,
    width: 292,
    padding: 14,
    border: "1px solid rgba(17,17,17,.12)",
    borderRadius: 10,
    background: "#fff",
    boxShadow: "0 24px 70px rgba(0,0,0,.16)",
    fontSize: 12,
  },
  inlineApplyButton: {
    gridRow: "1 / 3",
    gridColumn: "2",
    alignSelf: "center",
    height: 34,
    padding: "0 13px",
    border: "1px solid rgba(17,17,17,.12)",
    borderRadius: 8,
    background: ink,
    color: "#fff",
    fontSize: 12,
    fontWeight: 900,
  },
  reviewScene: {
    display: "grid",
    gridTemplateColumns: "1fr 430px",
    gap: 16,
    height: "100%",
  },
  reviewBoard: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  reviewRow: {
    display: "grid",
    gridTemplateColumns: "44px 1fr auto",
    alignItems: "center",
    gap: 14,
    minHeight: 92,
    margin: "16px 22px",
    padding: "0 16px",
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fbfaf6",
  },
  reviewKind: {
    display: "grid",
    placeItems: "center",
    width: 44,
    height: 44,
    borderRadius: 10,
  },
  reviewRowText: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
    minWidth: 0,
    fontSize: 14,
  },
  reviewButton: {
    height: 36,
    padding: "0 14px",
    border: "1px solid rgba(17,17,17,.12)",
    borderRadius: 8,
    background: "#fff",
    color: ink,
    fontSize: 12,
    fontWeight: 900,
  },
  reviewButtonApproved: {
    height: 36,
    padding: "0 14px",
    border: "1px solid rgba(87,167,115,.2)",
    borderRadius: 8,
    background: "rgba(87,167,115,.12)",
    color: green,
    fontSize: 12,
    fontWeight: 900,
  },
  actionPanel: {
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  actionPreview: {
    display: "flex",
    flexDirection: "column",
    gap: 13,
    margin: 22,
    padding: 22,
    borderRadius: 8,
    background: "#fbfaf6",
  },
  actionButtons: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    padding: "0 22px",
  },
  secondaryActionButton: {
    height: 42,
    border: "1px solid rgba(17,17,17,.12)",
    borderRadius: 8,
    background: "#fff",
    color: ink,
    fontSize: 12,
    fontWeight: 900,
  },
  primaryActionButton: {
    height: 42,
    border: "1px solid #111",
    borderRadius: 8,
    background: ink,
    color: "#fff",
    fontSize: 12,
    fontWeight: 900,
  },
  handoffScene: {
    position: "relative",
    height: "100%",
  },
  handoffMain: {
    height: "100%",
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    overflow: "hidden",
  },
  handoffMetrics: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 16,
    padding: "34px 36px 20px",
  },
  metricDial: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 12,
    padding: 18,
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "#fbfaf6",
  },
  metricCircle: {
    display: "grid",
    placeItems: "center",
    width: 138,
    height: 138,
    borderRadius: 999,
    color: ink,
  },
  exportMenu: {
    position: "absolute",
    right: 54,
    top: 86,
    zIndex: 10,
    display: "flex",
    flexDirection: "column",
    gap: 10,
    width: 270,
    padding: 16,
    border: "1px solid rgba(17,17,17,.12)",
    borderRadius: 10,
    background: "#fff",
    boxShadow: "0 24px 70px rgba(0,0,0,.16)",
    fontSize: 13,
    fontWeight: 800,
  },
  workspaceWall: {
    position: "absolute",
    inset: 0,
    zIndex: 20,
    padding: "74px 86px",
    background: "linear-gradient(135deg, #fbfaf6, #fff 54%, #f3efe6)",
  },
  wallHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 36,
  },
  wallLogoText: {
    fontSize: 40,
    fontWeight: 900,
  },
  wallGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 18,
    marginTop: 54,
  },
  wallCard: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "end",
    gap: 10,
    minHeight: 230,
    padding: 24,
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 8,
    background: "#fff",
    boxShadow: "0 24px 70px rgba(0,0,0,.08)",
    overflow: "hidden",
  },
  wallCardTitle: {
    fontSize: 24,
    lineHeight: 1.06,
    fontWeight: 900,
  },
  wallCardValue: {
    fontSize: 13,
    fontWeight: 900,
    color: "rgba(17,17,17,.56)",
    textTransform: "uppercase",
  },
  finalCaption: {
    marginTop: 36,
    fontSize: 24,
    fontWeight: 900,
    color: "rgba(17,17,17,.76)",
  },
  workspaceCursor: {
    position: "absolute",
    left: 0,
    top: 0,
    zIndex: 30,
    pointerEvents: "none",
    transformOrigin: "14px 12px",
  },
  workspaceCaption: {
    position: "absolute",
    left: "50%",
    bottom: 26,
    zIndex: 28,
    maxWidth: 880,
    padding: "13px 18px",
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 999,
    background: "rgba(255,255,255,.9)",
    boxShadow: "0 18px 54px rgba(0,0,0,.1)",
    color: ink,
    fontSize: 14,
    fontWeight: 900,
  },
  tinyCaret: {
    marginLeft: 2,
    opacity: 0.82,
  },
};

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
  workspaceBuildShell: {
    position: "absolute",
    left: 0,
    top: 0,
    zIndex: 7,
    width: "100%",
    height: "100%",
    overflow: "hidden",
    border: 0,
    borderRadius: 0,
    background: "#080808",
    boxShadow: "none",
  },
  workspaceBuildChrome: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    zIndex: 3,
    height: 70,
    display: "flex",
    alignItems: "end",
    gap: 10,
    padding: "0 44px",
    color: "#fff",
    background: "#0d0d0d",
    fontSize: 12,
    fontWeight: 800,
  },
  workspaceBuildWordmark: {
    marginBottom: 13,
    marginRight: 10,
    color: "#fff",
    fontSize: 13,
    fontWeight: 850,
    lineHeight: 1,
    whiteSpace: "nowrap",
  },
  workspaceBuildTab: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    alignItems: "center",
    gap: 9,
    height: 42,
    width: 218,
    padding: "0 14px",
    border: 0,
    borderRadius: 0,
    background: "transparent",
    color: ink,
    fontWeight: 850,
  },
  workspaceBuildLooseTab: {
    marginBottom: 13,
    color: "#fff",
    fontSize: 12,
    fontWeight: 850,
  },
  workspaceTabDots: {
    marginLeft: "auto",
    color: "rgba(17,17,17,.54)",
    fontWeight: 900,
  },
  workspaceBuildPill: {
    marginBottom: 6,
    display: "grid",
    placeItems: "center",
    width: 38,
    height: 38,
    padding: 0,
    border: "1px solid rgba(255,255,255,.18)",
    borderRadius: 999,
    color: "#fff",
    fontSize: 12,
    fontWeight: 850,
  },
  workspaceBuildCanvas: {
    position: "absolute",
    inset: "70px 26px 26px",
    display: "grid",
    gridTemplateColumns: "1.08fr .96fr .82fr",
    gridTemplateRows: "1fr 216px",
    gap: 16,
    padding: "76px 26px 26px",
    overflow: "hidden",
    borderRadius: 14,
    background: "#fff",
  },
  workspaceBuildProcessing: {
    position: "absolute",
    left: 34,
    right: 34,
    top: 34,
    height: 252,
    padding: "24px",
    overflow: "hidden",
    border: "1px solid rgba(17,17,17,.12)",
    borderRadius: 18,
    background: "linear-gradient(130deg, #111a1a, #101113 54%, #1d1715)",
    color: "#fff",
    boxShadow: "0 30px 80px -52px rgba(0,0,0,.72)",
  },
  workspaceBuildKicker: {
    color: teal,
    fontSize: 11,
    fontWeight: 950,
    letterSpacing: ".15em",
    textTransform: "uppercase",
  },
  workspaceBuildProcessingTitle: {
    marginTop: 8,
    color: "#fff",
    fontFamily: '"Archivo", "Inter", ui-sans-serif, system-ui, sans-serif',
    fontSize: 28,
    fontWeight: 800,
    lineHeight: 1,
  },
  workspaceBuildTaskRow: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 12,
    marginTop: 28,
  },
  workspaceBuildTask: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    minHeight: 88,
    padding: 14,
    border: "1px solid rgba(255,255,255,.12)",
    borderRadius: 12,
    background: "rgba(255,255,255,.07)",
    color: "rgba(255,255,255,.78)",
    fontSize: 13,
    fontWeight: 820,
  },
  workspaceBuildTaskDot: {
    display: "grid",
    placeItems: "center",
    flex: "0 0 auto",
    width: 25,
    height: 25,
    borderRadius: 999,
    background: teal,
    color: "#fff",
    fontSize: 11,
    fontWeight: 950,
  },
  workspaceBuildPanel: {
    position: "relative",
    overflow: "hidden",
    border: "1px solid rgba(17,17,17,.11)",
    borderRadius: 16,
    background: "rgba(255,255,255,.88)",
    color: ink,
    boxShadow: "0 22px 62px -48px rgba(15,17,23,.72)",
    backdropFilter: "blur(18px)",
  },
  workspaceBuildPanelTitle: {
    height: 52,
    display: "flex",
    alignItems: "center",
    padding: "0 20px",
    borderBottom: "1px solid rgba(17,17,17,.1)",
    background: "rgba(251,250,246,.72)",
    color: ink,
    fontSize: 18,
    fontWeight: 900,
  },
  workspaceBuildPanelBody: {
    display: "grid",
    gap: 10,
    padding: 18,
  },
  workspaceBuildPanelShine: {
    position: "absolute",
    top: -70,
    left: 0,
    width: 72,
    height: 260,
    background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.82), rgba(255,255,255,0))",
    filter: "blur(4px)",
    pointerEvents: "none",
  },
  workspaceBuildRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 38,
    padding: "0 12px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 9,
    background: "rgba(251,250,246,.76)",
    color: "rgba(17,17,17,.72)",
    fontSize: 12,
    fontWeight: 800,
  },
  workspaceBuildLine: {
    display: "block",
    height: 14,
    borderRadius: 999,
    background: "rgba(17,17,17,.1)",
  },
  workspaceBuildCustomerVisual: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 10,
  },
  workspaceBuildCustomerCard: {
    display: "grid",
    gap: 10,
    minHeight: 132,
    padding: 12,
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 12,
    background: "rgba(251,250,246,.74)",
  },
  workspaceBuildCustomerIcon: {
    position: "relative",
    display: "block",
    height: 48,
    overflow: "hidden",
    borderRadius: 10,
    background: "rgba(86,199,184,.12)",
  },
  workspaceBuildCustomerIconBar: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 9,
    borderRadius: "8px 8px 3px 3px",
    background: `linear-gradient(180deg, ${teal}, ${green})`,
  },
  workspaceBuildCustomerName: {
    minHeight: 28,
    color: "rgba(17,17,17,.72)",
    fontSize: 11,
    fontWeight: 860,
    lineHeight: 1.18,
  },
  workspaceBuildScoreTrack: {
    height: 6,
    overflow: "hidden",
    borderRadius: 999,
    background: "rgba(17,17,17,.08)",
  },
  workspaceBuildScoreFill: {
    display: "block",
    height: "100%",
    borderRadius: 999,
    background: green,
  },
  workspaceBuildDocPreview: {
    display: "grid",
    gap: 10,
    padding: 14,
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 12,
    background: "rgba(251,250,246,.76)",
  },
  workspaceBuildDocTitle: {
    width: "58%",
    height: 18,
    borderRadius: 999,
    background: "rgba(210,88,69,.16)",
  },
  workspaceBuildDocCta: {
    width: "36%",
    height: 24,
    borderRadius: 999,
    background: "rgba(17,17,17,.82)",
  },
  workspaceBuildBars: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    alignItems: "end",
    gap: 10,
    height: 142,
  },
  workspaceBuildBar: {
    display: "block",
    minHeight: 8,
    borderRadius: "8px 8px 3px 3px",
    background: `linear-gradient(180deg, ${teal}, ${green})`,
  },
  workspaceBuildBriefItem: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    minHeight: 34,
    padding: "8px 10px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 8,
    background: "rgba(251,250,246,.7)",
    color: "rgba(17,17,17,.66)",
    fontSize: 12,
    fontWeight: 780,
  },
  workspaceBuildBriefGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 10,
  },
  workspaceBuildBriefLine: {
    display: "block",
    flex: 1,
    height: 6,
    borderRadius: 999,
    background: "rgba(17,17,17,.1)",
  },
  modeInside: {
    position: "absolute",
    left: "50%",
    top: "50%",
    zIndex: 3,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 26,
    color: ink,
    whiteSpace: "nowrap",
  },
  atlasLogoLockup: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    color: ink,
    lineHeight: 1,
    whiteSpace: "nowrap",
  },
  atlasLogoMarkFrame: {
    display: "grid",
    placeItems: "center",
    flex: "0 0 auto",
    lineHeight: 0,
  },
  atlasLogoText: {
    color: ink,
    fontFamily: '"Rubik", "Archivo", "Inter", ui-sans-serif, system-ui, sans-serif',
    fontSize: 112,
    fontWeight: 800,
    letterSpacing: 0,
    lineHeight: 0.9,
  },
  atlasOpeningLogoMark: {
    marginRight: -8,
    transform: "translateY(-13px)",
  },
  atlasOpeningLogoText: {
    fontSize: 128,
    fontWeight: 800,
    lineHeight: 0.9,
  },
  atlasChromeLogoText: {
    color: "#fff",
    fontFamily: '"Archivo", "Inter", ui-sans-serif, system-ui, sans-serif',
    fontSize: 13,
    fontWeight: 850,
    letterSpacing: 0,
    lineHeight: 1,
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
    letterSpacing: ".012em",
    lineHeight: 1.3,
  },
  placeholderText: {
    display: "inline-block",
    color: "rgba(17,17,17,.64)",
    willChange: "transform, opacity",
  },
  caret: {
    display: "inline-block",
    marginLeft: 3,
    color: ink,
    fontWeight: 650,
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
    gap: 18,
  },
  compactStatusLogo: {
    display: "grid",
    placeItems: "center",
    flex: "0 0 auto",
    width: 118,
    height: 118,
    color: "#fff",
  },
  workingStatusText: {
    display: "inline-block",
    color: "rgba(255,255,255,.88)",
    fontFamily: atlasStatusCheckConfig.text.fontFamily,
    fontSize: atlasStatusCheckConfig.text.fontSize,
    fontStyle: "normal",
    fontWeight: atlasStatusCheckConfig.text.fontWeight,
    letterSpacing: atlasStatusCheckConfig.text.letterSpacing,
    overflow: "visible",
    textAlign: "center",
  },
  animatedStatusText: {
    position: "relative",
    display: "inline-block",
    letterSpacing: 0,
    lineHeight: atlasStatusCheckConfig.text.lineHeight,
    whiteSpace: "nowrap",
  },
  statusTextSizer: {
    display: "inline-block",
    visibility: "hidden",
  },
  statusSolidText: {
    position: "absolute",
    inset: 0,
    zIndex: 2,
    display: "inline-block",
    color: "#fff",
    willChange: "clip-path, opacity",
  },
  statusWaveText: {
    position: "absolute",
    inset: 0,
    zIndex: 1,
    display: "inline-block",
    color: "#fff",
    filter: "blur(.25px)",
    willChange: "clip-path, opacity, transform",
  },
  statusStripeText: {
    position: "absolute",
    inset: 0,
    zIndex: 3,
    display: "inline-block",
    backgroundImage:
      "linear-gradient(100deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 35%, rgba(18,18,18,.92) 43%, rgba(180,180,180,.92) 50%, rgba(18,18,18,.92) 57%, rgba(0,0,0,0) 66%, rgba(0,0,0,0) 100%)",
    backgroundRepeat: "no-repeat",
    backgroundSize: "420px 100%",
    color: "transparent",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    WebkitTextFillColor: "transparent",
    willChange: "background-position, clip-path, opacity, transform",
  },
  statusTraceChar: {
    display: "inline-block",
    willChange: "transform, opacity, filter",
  },
  squareLogo: {
    position: "absolute",
    left: "50%",
    top: "50%",
    display: "grid",
    placeItems: "center",
    width: 269,
    height: 269,
    color: "#fff",
  },
  celebrationFigure: {
    display: "block",
    transform: "translateY(24px)",
  },
  celebrationEffects: {
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    pointerEvents: "none",
  },
  musicNote: {
    position: "absolute",
    color: "#fff",
    filter: "drop-shadow(0 0 10px rgba(255,255,255,.5))",
    willChange: "transform, opacity",
  },
  celebrationConfetti: {
    position: "absolute",
    left: 0,
    top: 0,
    width: 7,
    height: 18,
    borderRadius: 2,
    boxShadow: "0 4px 12px rgba(0,0,0,.18)",
    willChange: "transform, opacity",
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
    left: 0,
    top: 0,
    zIndex: 7,
    width: "100%",
    height: "100%",
    overflow: "hidden",
    border: 0,
    borderRadius: 0,
    background: "#080808",
    boxShadow: "none",
  },
  atlasChrome: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    zIndex: 6,
    height: 70,
    display: "flex",
    alignItems: "end",
    gap: 10,
    padding: "0 44px",
    color: "#fff",
    background: "#0d0d0d",
    fontSize: 12,
    fontWeight: 800,
  },
  atlasWordmark: {
    marginBottom: 13,
    marginRight: 10,
    color: "#fff",
    fontFamily: '"Archivo", "Inter", ui-sans-serif, system-ui, sans-serif',
    fontSize: 13,
    fontWeight: 850,
    lineHeight: 1,
    whiteSpace: "nowrap",
  },
  chromeButton: {
    display: "grid",
    placeItems: "center",
    width: 34,
    height: 34,
    marginBottom: 8,
    borderRadius: 9,
    background: "rgba(255,255,255,.08)",
    color: "rgba(255,255,255,.64)",
  },
  activeTabWrap: {
    position: "relative",
    display: "flex",
    alignItems: "end",
    height: 42,
    width: 218,
    marginLeft: 2,
    overflow: "visible",
    isolation: "isolate",
  },
  activeTabSurface: {
    position: "absolute",
    left: -8,
    right: -8,
    bottom: 0,
    zIndex: 0,
    width: "calc(100% + 16px)",
    height: 42,
    pointerEvents: "none",
  },
  activeTabShoulderLeft: {
    position: "absolute",
    left: -20,
    bottom: -7,
    width: 24,
    height: 24,
    zIndex: 0,
    border: 0,
    outline: 0,
    background: "radial-gradient(circle at 0 0, transparent 0, transparent 17.2px, #fff 17.9px, #fff 100%)",
    pointerEvents: "none",
  },
  activeTabShoulderRight: {
    position: "absolute",
    right: -20,
    bottom: -7,
    width: 24,
    height: 24,
    zIndex: 0,
    border: 0,
    outline: 0,
    background: "radial-gradient(circle at 100% 0, transparent 0, transparent 17.2px, #fff 17.9px, #fff 100%)",
    pointerEvents: "none",
  },
  activeTab: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 42,
    width: 218,
    padding: "0 13px",
    border: 0,
    borderRadius: 0,
    background: "transparent",
    color: ink,
    fontSize: 13,
    fontWeight: 850,
  },
  inactiveTab: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 42,
    marginLeft: 0,
    overflow: "hidden",
    borderRadius: "14px 14px 0 0",
    background: "rgba(255,255,255,.66)",
    color: ink,
    fontSize: 13,
    fontWeight: 850,
    whiteSpace: "nowrap",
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
  newWorkspaceLabel: {
    marginBottom: 13,
    marginLeft: 5,
    color: "#fff",
    fontSize: 13,
    fontWeight: 850,
  },
  chromeUtilityIcon: {
    display: "grid",
    placeItems: "center",
    width: 28,
    height: 28,
    marginBottom: 8,
    color: "rgba(255,255,255,.78)",
    overflow: "visible",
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
    marginBottom: 6,
    display: "grid",
    placeItems: "center",
    width: 38,
    height: 38,
    padding: 0,
    border: "1px solid rgba(255,255,255,.22)",
    borderRadius: 999,
    color: "#fff",
    background: "rgba(255,255,255,.03)",
  },
  workspaceCanvas: {
    position: "absolute",
    inset: "70px 26px 26px",
    overflow: "hidden",
    borderRadius: 14,
    background: "#fff",
  },
  resultsViewport: {
    position: "absolute",
    inset: 0,
    zIndex: 2,
    transformOrigin: "52% 24%",
  },
  workspaceActivity: {
    position: "absolute",
    inset: 0,
    zIndex: 1,
    overflow: "hidden",
    pointerEvents: "none",
  },
  workspaceActivityScan: {
    position: "absolute",
    top: -180,
    width: 220,
    height: 1160,
    background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(86,199,184,.13), rgba(255,255,255,0))",
    filter: "blur(4px)",
  },
  workspaceGuidePanel: {
    position: "absolute",
    boxSizing: "border-box",
    border: "1px dashed rgba(17,17,17,.13)",
    borderRadius: 16,
    background: "rgba(255,255,255,.34)",
    boxShadow: "inset 0 0 0 1px rgba(255,255,255,.42)",
  },
  workspaceTrace: {
    position: "absolute",
    height: 3,
    borderRadius: 999,
    boxShadow: "0 0 18px rgba(86,199,184,.16)",
  },
  workspaceTraceNode: {
    position: "absolute",
    right: -5,
    top: -4,
    width: 11,
    height: 11,
    borderRadius: 3,
    boxShadow: "0 0 0 5px rgba(255,255,255,.72)",
  },
  processingBoard: {
    position: "absolute",
    left: 34,
    right: 34,
    top: 34,
    zIndex: 2,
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
    fontFamily: '"Archivo", "Inter", ui-sans-serif, system-ui, sans-serif',
    fontSize: 28,
    fontWeight: 650,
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
    fontFamily: '"Archivo", "Inter", ui-sans-serif, system-ui, sans-serif',
    fontSize: 15,
    fontWeight: 650,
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
    top: 104,
    bottom: 34,
    zIndex: 2,
    display: "grid",
    gridTemplateColumns: "1.08fr .96fr .82fr",
    gridTemplateRows: "1fr 280px",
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
    fontFamily: '"Archivo", "Inter", ui-sans-serif, system-ui, sans-serif',
    fontSize: 28,
    fontWeight: 650,
    lineHeight: 1,
    letterSpacing: 0,
  },
  attachmentRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 14,
  },
  attachmentChip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    maxWidth: "100%",
    height: 34,
    padding: "0 8px",
    border: "1px solid rgba(17,17,17,.09)",
    borderRadius: 9,
    background: "rgba(255,255,255,.74)",
    color: "rgba(17,17,17,.66)",
    fontSize: 11,
    fontWeight: 860,
    boxShadow: "0 10px 30px -26px rgba(15,17,23,.62)",
  },
  attachmentIcon: {
    display: "grid",
    placeItems: "center",
    flex: "0 0 auto",
    width: 22,
    height: 22,
    borderRadius: 6,
  },
  attachmentName: {
    minWidth: 0,
    maxWidth: 164,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  attachmentType: {
    flex: "0 0 auto",
    padding: "3px 5px",
    borderRadius: 5,
    background: "rgba(17,17,17,.07)",
    color: "rgba(17,17,17,.5)",
    fontSize: 9,
    fontWeight: 950,
    lineHeight: 1,
  },
  customerVisualGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 10,
    marginTop: 18,
  },
  customerVisualCard: {
    display: "grid",
    gridTemplateColumns: "42px 1fr auto",
    alignItems: "center",
    gap: 10,
    minHeight: 62,
    padding: "10px 11px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 12,
    background: "rgba(251,250,246,.78)",
  },
  customerVisualIcon: {
    position: "relative",
    display: "block",
    width: 42,
    height: 42,
    overflow: "hidden",
    borderRadius: 10,
    background: "rgba(86,199,184,.13)",
  },
  customerVisualIconFill: {
    position: "absolute",
    left: 10,
    right: 10,
    bottom: 8,
    borderRadius: "7px 7px 3px 3px",
    background: `linear-gradient(180deg, ${teal}, ${green})`,
  },
  customerVisualName: {
    color: "rgba(17,17,17,.72)",
    fontSize: 11,
    fontWeight: 860,
    lineHeight: 1.15,
  },
  customerVisualScore: {
    color: green,
    fontSize: 15,
    fontWeight: 950,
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
  emailArtifactPreview: {
    display: "grid",
    gap: 9,
    marginTop: 14,
    padding: 14,
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 12,
    background: "rgba(251,250,246,.78)",
  },
  emailArtifactHeader: {
    width: "52%",
    height: 18,
    borderRadius: 999,
    background: "rgba(210,88,69,.16)",
  },
  emailArtifactLine: {
    display: "block",
    height: 11,
    borderRadius: 999,
    background: "rgba(17,17,17,.1)",
  },
  emailArtifactCta: {
    display: "block",
    height: 22,
    borderRadius: 999,
    background: "rgba(17,17,17,.84)",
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
  emailEditedLine: {
    margin: "2px -8px 0",
    padding: "8px",
    border: "1px solid rgba(86,199,184,.28)",
    borderRadius: 8,
    background: "rgba(86,199,184,.08)",
    color: "rgba(17,17,17,.78)",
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
  executionTimeline: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 10,
    marginTop: 14,
  },
  executionStepCard: {
    display: "grid",
    gridTemplateColumns: "20px 24px 1fr",
    alignItems: "center",
    gap: 8,
    minHeight: 56,
    padding: "10px 11px",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 10,
    background: "rgba(251,250,246,.72)",
    color: "rgba(17,17,17,.66)",
  },
  executionStepNumber: {
    color: ink,
    fontSize: 16,
    fontWeight: 950,
  },
  executionStepLine: {
    display: "block",
    height: 7,
    borderRadius: 999,
    background: "rgba(17,17,17,.1)",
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
    top: "auto",
    bottom: 18,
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
  inlineChat: {
    position: "absolute",
    left: "50%",
    bottom: 42,
    zIndex: 8,
    display: "grid",
    gridTemplateColumns: "54px 1fr 54px",
    alignItems: "center",
    width: 760,
    height: 64,
    border: "1px solid rgba(17,17,17,.18)",
    borderRadius: 14,
    background: "rgba(255,255,255,.94)",
    color: ink,
    boxShadow: "0 26px 80px -50px rgba(15,17,23,.7)",
    backdropFilter: "blur(16px)",
  },
  inlineChatPlus: {
    display: "grid",
    placeItems: "center",
    color: ink,
    fontSize: 27,
    fontWeight: 650,
  },
  inlineChatText: {
    color: "rgba(17,17,17,.66)",
    fontSize: 17,
    fontWeight: 650,
    whiteSpace: "nowrap",
  },
  inlineChatSend: {
    justifySelf: "center",
    display: "grid",
    placeItems: "center",
    width: 44,
    height: 44,
    borderRadius: 12,
    background: ink,
    color: "#fff",
    overflow: "hidden",
  },
  splitView: {
    position: "absolute",
    inset: "18px 16px 16px",
    zIndex: 7,
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
    pointerEvents: "none",
  },
  splitPane: {
    position: "relative",
    overflow: "hidden",
    border: "1px solid rgba(17,17,17,.08)",
    borderRadius: 16,
    background: "#fff",
    boxShadow: "0 22px 80px -58px rgba(15,17,23,.76)",
  },
  splitPaneClose: {
    position: "absolute",
    right: 14,
    top: 12,
    zIndex: 2,
    display: "grid",
    placeItems: "center",
    width: 28,
    height: 28,
    borderRadius: 999,
    background: "rgba(17,17,17,.06)",
    color: "rgba(17,17,17,.48)",
    fontSize: 19,
    fontWeight: 650,
  },
  splitPaneContent: {
    position: "absolute",
    left: "50%",
    top: "50%",
    display: "grid",
    justifyItems: "center",
    gap: 46,
    width: 680,
    transform: "translate(-50%, -46%)",
  },
  splitPaneLogoText: {
    fontSize: 50,
    fontWeight: 800,
  },
  splitPaneComposer: {
    display: "grid",
    gridTemplateColumns: "54px 1fr 54px",
    alignItems: "center",
    width: 680,
    height: 66,
    border: "1px solid rgba(17,17,17,.18)",
    borderRadius: 14,
    background: "#fff",
    color: ink,
  },
  splitPanePrompt: {
    color: "rgba(17,17,17,.62)",
    fontSize: 17,
    fontWeight: 650,
  },
  splitArtifactHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 58,
    padding: "0 22px",
    borderBottom: "1px solid rgba(17,17,17,.1)",
    color: ink,
    fontSize: 18,
    fontWeight: 900,
  },
  splitArtifactStatus: {
    color: teal,
    fontSize: 11,
    fontWeight: 950,
    letterSpacing: ".14em",
    textTransform: "uppercase",
  },
  splitArtifactBody: {
    display: "grid",
    gap: 16,
    padding: 24,
    color: "rgba(17,17,17,.7)",
    fontSize: 14,
    fontWeight: 720,
    lineHeight: 1.45,
  },
  editedInlineLine: {
    margin: 0,
    padding: "12px 14px",
    border: "1px solid rgba(86,199,184,.34)",
    borderRadius: 10,
    background: "rgba(86,199,184,.09)",
    color: "rgba(17,17,17,.8)",
  },
  statusPill: {
    position: "absolute",
    left: "50%",
    zIndex: 11,
    display: "flex",
    alignItems: "center",
    gap: 18,
    height: 88,
    padding: "0 40px 0 27px",
    border: "1px solid rgba(255,255,255,.12)",
    borderRadius: 18,
    background: "rgba(17,17,17,.92)",
    color: "rgba(255,255,255,.86)",
    fontFamily: '"Archivo", "Inter", ui-sans-serif, system-ui, sans-serif',
    fontSize: 22,
    fontWeight: 800,
    boxShadow: "0 24px 80px -42px rgba(15,17,23,.88)",
    backdropFilter: "blur(18px)",
    overflow: "hidden",
  },
  statusPillMark: {
    display: "grid",
    placeItems: "center",
    flex: "0 0 auto",
    width: 66,
    height: 66,
    color: "#fff",
  },
  statusPillLabel: {
    display: "inline-block",
    width: 500,
    fontWeight: 800,
    letterSpacing: 0,
    lineHeight: 1,
    textAlign: "left",
    color: "rgba(255,255,255,.86)",
  },
  statusPillSignal: {
    position: "absolute",
    left: 108,
    right: 28,
    bottom: 0,
    height: 3,
    borderRadius: 999,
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
