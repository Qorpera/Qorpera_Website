"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AtlasMark, AtlasShowcaseFrame } from "@/motion/atlas/AtlasShowcase";
import {
  atlasCaptionConfig,
  atlasLogoMarkConfig,
  atlasStatusCheckConfig,
  atlasTextFontOptions,
  type AtlasLogoMotion,
} from "@/motion/atlas/component-config";
import { ATLAS_HEIGHT, ATLAS_WIDTH, atlasMotionFrame } from "@/motion/atlas/config";

type ComponentKey = "logo" | "status" | "captions";
type CaptionMode = "screen" | "workspace";
type SaveStatus = "idle" | "writing" | "saved" | "versioned" | "error";
type ConfigUpdate = {
  field: string;
  target: "captions" | "logo-mark" | "status-check";
  value: number | string;
};

type LogoDraft = {
  celebration: { markSize: number };
  opening: { markSize: number; sideSpread: number; tileSize: number };
  status: {
    markSize: number;
    offsetX: number;
    offsetY: number;
    planningEyeScaleBoost: number;
    tileSize: number;
  };
  workspaceChrome: { markSize: number; tileSize: number };
};

type StatusDraft = {
  layout: { textOffsetX: number; textOffsetY: number; textWidth: number };
  states: Array<{
    end: number;
    label: string;
    logoMotion: AtlasLogoMotion;
    start: number;
  }>;
  text: {
    fontFamily: string;
    fontSize: number;
    fontWeight: number;
    letterSpacing: number;
    lineHeight: number;
  };
};

type CaptionsDraft = {
  screenCaptions: Array<{
    detail: string;
    end: number;
    eyebrow: string;
    id: string;
    start: number;
    title: string;
  }>;
  screenTransition: {
    enterFrames: number;
    exitFrames: number;
    scaleAmount: number;
  };
  text: {
    fontFamily: string;
  };
  workspaceCaptions: Array<{
    end: number;
    id: string;
    start: number;
    text: string;
  }>;
  workspaceTransition: {
    enterFrames: number;
    exitFrames: number;
    yOffset: number;
  };
};

const componentGroups = [
  { id: "logo" as const, label: "Logo mark", detail: "Figure geometry and motion states" },
  { id: "status" as const, label: "Status check", detail: "Working state card, type, and timing" },
  { id: "captions" as const, label: "Captions", detail: "Screen cards, bottom captions, and transitions" },
];

const logoMotions: AtlasLogoMotion[] = ["static", "wave", "planning", "moving", "celebrate"];

export function AtlasComponentLab() {
  const [activeComponent, setActiveComponent] = useState<ComponentKey>("logo");
  const [logoDraft, setLogoDraft] = useState<LogoDraft>(() => cloneLogoConfig());
  const [statusDraft, setStatusDraft] = useState<StatusDraft>(() => cloneStatusConfig());
  const [captionsDraft, setCaptionsDraft] = useState<CaptionsDraft>(() => cloneCaptionsConfig());
  const [logoMotion, setLogoMotion] = useState<AtlasLogoMotion>("planning");
  const [logoFrame, setLogoFrame] = useState(24);
  const [statusIndex, setStatusIndex] = useState(2);
  const [statusFrame, setStatusFrame] = useState(320);
  const [captionMode, setCaptionMode] = useState<CaptionMode>("screen");
  const [screenCaptionIndex, setScreenCaptionIndex] = useState(0);
  const [workspaceCaptionIndex, setWorkspaceCaptionIndex] = useState(0);
  const [captionFrame, setCaptionFrame] = useState(516);
  const [fullPreviewFrame, setFullPreviewFrame] = useState(320);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [saveError, setSaveError] = useState("");
  const [pendingUpdate, setPendingUpdate] = useState<ConfigUpdate | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(520);
  const fullPreviewScale = viewportWidth / ATLAS_WIDTH;
  const selectedStatus = statusDraft.states[statusIndex] ?? statusDraft.states[0];
  const selectedScreenCaption = captionsDraft.screenCaptions[screenCaptionIndex] ?? captionsDraft.screenCaptions[0];
  const selectedWorkspaceCaption = captionsDraft.workspaceCaptions[workspaceCaptionIndex] ?? captionsDraft.workspaceCaptions[0];
  const sourceSummary = useMemo(() => {
    if (activeComponent === "logo") {
      return [
        `status.tileSize ${logoDraft.status.tileSize}`,
        `status.offset ${logoDraft.status.offsetX}, ${logoDraft.status.offsetY}`,
        `opening.tileSize ${logoDraft.opening.tileSize}`,
      ];
    }

    if (activeComponent === "status") {
      return [
      `text ${statusDraft.text.fontSize}px / ${statusDraft.text.fontWeight}`,
      `tracking ${statusDraft.text.letterSpacing}`,
      `state ${selectedStatus.label} ${selectedStatus.start}-${selectedStatus.end}`,
      ];
    }

    return [
      `screen captions ${captionsDraft.screenCaptions.length}`,
      `workspace captions ${captionsDraft.workspaceCaptions.length}`,
      `transition ${captionsDraft.screenTransition.enterFrames}/${captionsDraft.screenTransition.exitFrames}`,
    ];
  }, [activeComponent, captionsDraft, logoDraft, selectedStatus, statusDraft]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new ResizeObserver(([entry]) => {
      setViewportWidth(entry.contentRect.width);
    });

    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!pendingUpdate) return;

    setSaveStatus("writing");
    setSaveError("");

    const timeout = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/demos/atlas-showcase/config", {
          body: JSON.stringify(pendingUpdate),
          headers: { "Content-Type": "application/json" },
          method: "POST",
        });
        const result = await response.json();

        if (!response.ok || !result.ok) {
          throw new Error(result.error ?? "Config update failed");
        }

        setSaveStatus("saved");
      } catch (error) {
        setSaveStatus("error");
        setSaveError(error instanceof Error ? error.message : "Config update failed");
      }
    }, 360);

    return () => window.clearTimeout(timeout);
  }, [pendingUpdate]);

  const queueUpdate = (update: ConfigUpdate) => {
    setPendingUpdate(update);
  };

  const updateLogoNumber = (
    section: keyof LogoDraft,
    field: string,
    value: number
  ) => {
    setLogoDraft((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }));
    queueUpdate({ target: "logo-mark", field: `${section}.${field}`, value });
  };

  const updateStatusNumber = (
    section: "layout" | "text",
    field: string,
    value: number
  ) => {
    setStatusDraft((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }));
    queueUpdate({ target: "status-check", field: `${section}.${field}`, value });
  };

  const updateStatusState = (index: number, field: "end" | "start", value: number) => {
    setStatusDraft((current) => ({
      ...current,
      states: current.states.map((state, stateIndex) =>
        stateIndex === index ? { ...state, [field]: value } : state
      ),
    }));
    queueUpdate({ target: "status-check", field: `states.${index}.${field}`, value });
  };

  const updateStatusString = (field: "fontFamily", value: string) => {
    setStatusDraft((current) => ({
      ...current,
      text: {
        ...current.text,
        [field]: value,
      },
    }));
    queueUpdate({ target: "status-check", field: `text.${field}`, value });
  };

  const updateScreenCaptionNumber = (index: number, field: "end" | "start", value: number) => {
    setCaptionsDraft((current) => ({
      ...current,
      screenCaptions: current.screenCaptions.map((caption, captionIndex) =>
        captionIndex === index ? { ...caption, [field]: value } : caption
      ),
    }));
    queueUpdate({ target: "captions", field: `screenCaptions.${index}.${field}`, value });
  };

  const updateScreenCaptionString = (
    index: number,
    field: "detail" | "eyebrow" | "title",
    value: string
  ) => {
    setCaptionsDraft((current) => ({
      ...current,
      screenCaptions: current.screenCaptions.map((caption, captionIndex) =>
        captionIndex === index ? { ...caption, [field]: value } : caption
      ),
    }));
    queueUpdate({ target: "captions", field: `screenCaptions.${index}.${field}`, value });
  };

  const updateWorkspaceCaptionNumber = (index: number, field: "end" | "start", value: number) => {
    setCaptionsDraft((current) => ({
      ...current,
      workspaceCaptions: current.workspaceCaptions.map((caption, captionIndex) =>
        captionIndex === index ? { ...caption, [field]: value } : caption
      ),
    }));
    queueUpdate({ target: "captions", field: `workspaceCaptions.${index}.${field}`, value });
  };

  const updateWorkspaceCaptionString = (index: number, value: string) => {
    setCaptionsDraft((current) => ({
      ...current,
      workspaceCaptions: current.workspaceCaptions.map((caption, captionIndex) =>
        captionIndex === index ? { ...caption, text: value } : caption
      ),
    }));
    queueUpdate({ target: "captions", field: `workspaceCaptions.${index}.text`, value });
  };

  const updateCaptionTransitionNumber = (
    section: "screenTransition" | "workspaceTransition",
    field: string,
    value: number
  ) => {
    setCaptionsDraft((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }));
    queueUpdate({ target: "captions", field: `${section}.${field}`, value });
  };

  const updateCaptionFont = (value: string) => {
    setCaptionsDraft((current) => ({
      ...current,
      text: {
        ...current.text,
        fontFamily: value,
      },
    }));
    queueUpdate({ target: "captions", field: "text.fontFamily", value });
  };

  const writeUpdates = async (updates: ConfigUpdate[], status: SaveStatus = "saved") => {
    setSaveStatus("writing");
    setSaveError("");

    try {
      const response = await fetch("/api/demos/atlas-showcase/config", {
        body: JSON.stringify({ action: "update", updates }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error ?? "Config update failed");
      }

      setSaveStatus(status);
    } catch (error) {
      setSaveStatus("error");
      setSaveError(error instanceof Error ? error.message : "Config update failed");
    }
  };

  const saveVersion = async () => {
    setSaveStatus("writing");
    setSaveError("");

    try {
      const response = await fetch("/api/demos/atlas-showcase/config", {
        body: JSON.stringify({ action: "save-version" }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error ?? "Version save failed");
      }

      setSaveStatus("versioned");
    } catch (error) {
      setSaveStatus("error");
      setSaveError(error instanceof Error ? error.message : "Version save failed");
    }
  };

  const revertActiveComponent = () => {
    if (activeComponent === "logo") {
      const next = cloneLogoConfig();
      setLogoDraft(next);
      void writeUpdates(logoDraftUpdates(next));
      return;
    }

    if (activeComponent === "status") {
      const next = cloneStatusConfig();
      setStatusDraft(next);
      void writeUpdates(statusDraftUpdates(next));
      return;
    }

    const next = cloneCaptionsConfig();
    setCaptionsDraft(next);
    void writeUpdates(captionsDraftUpdates(next));
  };

  return (
    <section style={styles.shell}>
      <aside style={styles.leftRail}>
        <div style={styles.eyebrow}>Components</div>
        <div style={styles.railList}>
          {componentGroups.map((component) => {
            const active = activeComponent === component.id;

            return (
              <button
                key={component.id}
                type="button"
                onClick={() => setActiveComponent(component.id)}
                style={{
                  ...styles.componentButton,
                  ...(active ? styles.componentButtonActive : null),
                }}
              >
                <span style={styles.componentButtonLabel}>{component.label}</span>
                <span style={styles.componentButtonDetail}>{component.detail}</span>
              </button>
            );
          })}
        </div>
      </aside>

      <div style={styles.previewColumn}>
        <div style={styles.panelHeader}>
          <div>
            <div style={styles.eyebrow}>Focused preview</div>
            <h2 style={styles.panelTitle}>
              {activeComponent === "logo" ? "Logo mark" : activeComponent === "status" ? "Status check" : "Captions"}
            </h2>
          </div>
          <div style={styles.headerActions}>
            <button type="button" onClick={revertActiveComponent} style={styles.actionButton}>
              Revert
            </button>
            <button type="button" onClick={() => void saveVersion()} style={styles.actionButton}>
              Save version
            </button>
            <SaveIndicator status={saveStatus} error={saveError} />
          </div>
        </div>

        <div style={styles.previewCanvas}>
          {activeComponent === "logo" ? (
            <LogoPreview draft={logoDraft} frame={logoFrame} motion={logoMotion} />
          ) : activeComponent === "status" ? (
            <StatusPreview
              frame={statusFrame}
              logoDraft={logoDraft}
              selectedStatus={selectedStatus}
              statusDraft={statusDraft}
            />
          ) : (
            <CaptionPreview
              draft={captionsDraft}
              frame={captionFrame}
              mode={captionMode}
              screenCaption={selectedScreenCaption}
              workspaceCaption={selectedWorkspaceCaption}
            />
          )}
        </div>

        <div style={styles.timelineStrip}>
          <div style={styles.stripHeader}>
            <span>Keyframes</span>
            <span>
              {activeComponent === "logo"
                ? `frame ${logoFrame}`
                : activeComponent === "status"
                  ? `frame ${statusFrame}`
                  : `frame ${captionFrame}`}
            </span>
          </div>
          {activeComponent === "logo" ? (
            <>
              <SegmentedMotion value={logoMotion} onChange={setLogoMotion} />
              <RangeControl
                label="Motion frame"
                max={120}
                min={0}
                step={1}
                value={logoFrame}
                onChange={setLogoFrame}
              />
            </>
          ) : activeComponent === "status" ? (
            <>
              <div style={styles.statusTabs}>
                {statusDraft.states.map((state, index) => (
                  <button
                    key={state.label}
                    type="button"
                    onClick={() => {
                      setStatusIndex(index);
                      setStatusFrame(state.start + 10);
                    }}
                    style={{
                      ...styles.smallPill,
                      ...(statusIndex === index ? styles.smallPillActive : null),
                    }}
                  >
                    {state.label}
                  </button>
                ))}
              </div>
              <RangeControl
                label="Status frame"
                max={380}
                min={240}
                step={1}
                value={statusFrame}
                onChange={setStatusFrame}
              />
            </>
          ) : (
            <>
              <div style={styles.statusTabs}>
                {(["screen", "workspace"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setCaptionMode(mode);
                      setCaptionFrame(
                        mode === "screen"
                          ? (captionsDraft.screenCaptions[screenCaptionIndex]?.start ?? 504) + 12
                          : (captionsDraft.workspaceCaptions[workspaceCaptionIndex]?.start ?? 426) + 12
                      );
                    }}
                    style={{
                      ...styles.smallPill,
                      ...(captionMode === mode ? styles.smallPillActive : null),
                    }}
                  >
                    {mode === "screen" ? "Screen cards" : "Bottom captions"}
                  </button>
                ))}
              </div>
              <RangeControl
                label="Caption frame"
                max={1500}
                min={400}
                step={1}
                value={captionFrame}
                onChange={setCaptionFrame}
              />
            </>
          )}
        </div>

        <div style={styles.sourceStrip}>
          {sourceSummary.map((item) => (
            <span key={item} style={styles.sourceItem}>
              {item}
            </span>
          ))}
        </div>

        <div style={styles.fullPreviewPanel}>
          <div style={styles.stripHeader}>
            <span>Full demo context</span>
            <span>frame {fullPreviewFrame}</span>
          </div>
          <div ref={viewportRef} style={styles.fullPreviewViewport}>
            <div
              style={{
                height: ATLAS_HEIGHT,
                left: 0,
                position: "absolute",
                top: 0,
                transform: `scale(${fullPreviewScale})`,
                transformOrigin: "top left",
                width: ATLAS_WIDTH,
              }}
            >
              <AtlasShowcaseFrame
                frame={atlasMotionFrame(fullPreviewFrame)}
                playbackFrame={fullPreviewFrame}
                debug
              />
            </div>
          </div>
          <RangeControl
            label="Demo frame"
            max={1500}
            min={0}
            step={1}
            value={fullPreviewFrame}
            onChange={setFullPreviewFrame}
          />
        </div>
      </div>

      <aside style={styles.rightRail}>
        {activeComponent === "logo" ? (
          <LogoControls draft={logoDraft} onNumberChange={updateLogoNumber} />
        ) : activeComponent === "status" ? (
          <StatusControls
            draft={statusDraft}
            onFontChange={updateStatusString}
            onNumberChange={updateStatusNumber}
            onStateChange={updateStatusState}
          />
        ) : (
          <CaptionsControls
            captionMode={captionMode}
            draft={captionsDraft}
            screenCaptionIndex={screenCaptionIndex}
            workspaceCaptionIndex={workspaceCaptionIndex}
            onCaptionModeChange={setCaptionMode}
            onFontChange={updateCaptionFont}
            onScreenCaptionIndexChange={(index) => {
              setScreenCaptionIndex(index);
              setCaptionFrame((captionsDraft.screenCaptions[index]?.start ?? 504) + 12);
            }}
            onScreenCaptionNumberChange={updateScreenCaptionNumber}
            onScreenCaptionStringChange={updateScreenCaptionString}
            onTransitionNumberChange={updateCaptionTransitionNumber}
            onWorkspaceCaptionIndexChange={(index) => {
              setWorkspaceCaptionIndex(index);
              setCaptionFrame((captionsDraft.workspaceCaptions[index]?.start ?? 426) + 12);
            }}
            onWorkspaceCaptionNumberChange={updateWorkspaceCaptionNumber}
            onWorkspaceCaptionStringChange={updateWorkspaceCaptionString}
          />
        )}
      </aside>
    </section>
  );
}

function LogoPreview({
  draft,
  frame,
  motion,
}: {
  draft: LogoDraft;
  frame: number;
  motion: AtlasLogoMotion;
}) {
  const usesOpeningVariant = motion === "static" || motion === "wave";
  const markSize = usesOpeningVariant
    ? draft.opening.markSize
    : motion === "celebrate"
      ? draft.celebration.markSize
      : draft.status.markSize;
  const tileSize = usesOpeningVariant ? draft.opening.tileSize : draft.status.tileSize;
  const sideSpread = usesOpeningVariant ? draft.opening.sideSpread : undefined;

  return (
    <div style={styles.logoPreviewSurface}>
      <AtlasMark
        color="#111"
        frame={frame}
        motion={motion}
        planningEyeScaleBoost={draft.status.planningEyeScaleBoost}
        sideSpreadOverride={sideSpread}
        size={markSize}
        tileSize={tileSize}
      />
    </div>
  );
}

function StatusPreview({
  frame,
  logoDraft,
  selectedStatus,
  statusDraft,
}: {
  frame: number;
  logoDraft: LogoDraft;
  selectedStatus: StatusDraft["states"][number];
  statusDraft: StatusDraft;
}) {
  const progress = Math.max(0, Math.min(1, (frame - selectedStatus.start) / 9));

  return (
    <div style={styles.statusPreviewCard}>
      <span
        style={{
          transform: `translate(${logoDraft.status.offsetX / 4}px, ${logoDraft.status.offsetY / 4}px)`,
        }}
      >
        <AtlasMark
          color="#fff"
          frame={Math.max(0, frame - selectedStatus.start)}
          motion={selectedStatus.logoMotion}
          planningEyeScaleBoost={logoDraft.status.planningEyeScaleBoost}
          size={logoDraft.status.markSize}
          tileSize={logoDraft.status.tileSize}
        />
      </span>
      <span
        style={{
          color: "#fff",
          fontFamily: statusDraft.text.fontFamily,
          fontSize: statusDraft.text.fontSize,
          fontWeight: statusDraft.text.fontWeight,
          letterSpacing: statusDraft.text.letterSpacing,
          lineHeight: statusDraft.text.lineHeight,
          opacity: 0.78 + progress * 0.22,
          transform: `translate(${statusDraft.layout.textOffsetX / 4}px, ${statusDraft.layout.textOffsetY / 4}px)`,
          whiteSpace: "nowrap",
        }}
      >
        {selectedStatus.label}...
      </span>
    </div>
  );
}

function CaptionPreview({
  draft,
  frame,
  mode,
  screenCaption,
  workspaceCaption,
}: {
  draft: CaptionsDraft;
  frame: number;
  mode: CaptionMode;
  screenCaption: CaptionsDraft["screenCaptions"][number];
  workspaceCaption: CaptionsDraft["workspaceCaptions"][number];
}) {
  const screenIn = progressBetween(frame, screenCaption.start, screenCaption.start + draft.screenTransition.enterFrames);
  const screenOut = progressBetween(frame, screenCaption.end - draft.screenTransition.exitFrames, screenCaption.end);
  const screenValue = screenIn * (1 - screenOut);
  const workspaceIn = progressBetween(frame, workspaceCaption.start, workspaceCaption.start + draft.workspaceTransition.enterFrames);
  const workspaceOut = progressBetween(frame, workspaceCaption.end - draft.workspaceTransition.exitFrames, workspaceCaption.end);
  const workspaceValue = workspaceIn * (1 - workspaceOut);

  return (
    <div style={styles.captionPreviewSurface}>
      {mode === "screen" ? (
        <div
          style={{
            ...styles.captionScreenPreview,
            fontFamily: draft.text.fontFamily,
            opacity: Math.max(0.16, screenValue),
            transform: `scale(${1 - draft.screenTransition.scaleAmount + screenValue * draft.screenTransition.scaleAmount})`,
          }}
        >
          <span style={styles.captionPreviewEyebrow}>{screenCaption.eyebrow}</span>
          <strong style={styles.captionPreviewTitle}>{screenCaption.title}</strong>
          <span style={styles.captionPreviewDetail}>{screenCaption.detail}</span>
        </div>
      ) : (
        <div style={styles.captionWorkspacePreview}>
          <span
            style={{
              ...styles.captionWorkspaceBubble,
              fontFamily: draft.text.fontFamily,
              opacity: Math.max(0.18, workspaceValue),
              transform: `translateY(${draft.workspaceTransition.yOffset * (1 - workspaceValue)}px)`,
            }}
          >
            {workspaceCaption.text}
          </span>
        </div>
      )}
    </div>
  );
}

function LogoControls({
  draft,
  onNumberChange,
}: {
  draft: LogoDraft;
  onNumberChange: (section: keyof LogoDraft, field: string, value: number) => void;
}) {
  return (
    <div style={styles.controlStack}>
      <ControlGroup title="Opening mark">
        <NumberControl label="Size" max={180} min={48} value={draft.opening.markSize} onChange={(value) => onNumberChange("opening", "markSize", value)} />
        <NumberControl label="Tile" max={40} min={12} value={draft.opening.tileSize} onChange={(value) => onNumberChange("opening", "tileSize", value)} />
        <NumberControl label="Spread" max={14} min={0} step={0.5} value={draft.opening.sideSpread} onChange={(value) => onNumberChange("opening", "sideSpread", value)} />
      </ControlGroup>
      <ControlGroup title="Status mark">
        <NumberControl label="Size" max={180} min={48} value={draft.status.markSize} onChange={(value) => onNumberChange("status", "markSize", value)} />
        <NumberControl label="Tile" max={40} min={12} value={draft.status.tileSize} onChange={(value) => onNumberChange("status", "tileSize", value)} />
        <NumberControl label="Offset X" max={160} min={-160} value={draft.status.offsetX} onChange={(value) => onNumberChange("status", "offsetX", value)} />
        <NumberControl label="Offset Y" max={120} min={-120} value={draft.status.offsetY} onChange={(value) => onNumberChange("status", "offsetY", value)} />
        <NumberControl label="Eye scale" max={1.5} min={0} step={0.05} value={draft.status.planningEyeScaleBoost} onChange={(value) => onNumberChange("status", "planningEyeScaleBoost", value)} />
      </ControlGroup>
    </div>
  );
}

function StatusControls({
  draft,
  onFontChange,
  onNumberChange,
  onStateChange,
}: {
  draft: StatusDraft;
  onFontChange: (field: "fontFamily", value: string) => void;
  onNumberChange: (section: "layout" | "text", field: string, value: number) => void;
  onStateChange: (index: number, field: "end" | "start", value: number) => void;
}) {
  return (
    <div style={styles.controlStack}>
      <ControlGroup title="Typography">
        <FontSelect value={draft.text.fontFamily} onChange={(value) => onFontChange("fontFamily", value)} />
        <NumberControl label="Size" max={120} min={18} value={draft.text.fontSize} onChange={(value) => onNumberChange("text", "fontSize", value)} />
        <NumberControl label="Weight" max={950} min={300} step={10} value={draft.text.fontWeight} onChange={(value) => onNumberChange("text", "fontWeight", value)} />
        <NumberControl label="Tracking" max={8} min={-2} step={0.1} value={draft.text.letterSpacing} onChange={(value) => onNumberChange("text", "letterSpacing", value)} />
        <NumberControl label="Line height" max={2} min={0.8} step={0.01} value={draft.text.lineHeight} onChange={(value) => onNumberChange("text", "lineHeight", value)} />
      </ControlGroup>
      <ControlGroup title="Layout">
        <NumberControl label="Text width" max={900} min={120} value={draft.layout.textWidth} onChange={(value) => onNumberChange("layout", "textWidth", value)} />
        <NumberControl label="Offset X" max={160} min={-160} value={draft.layout.textOffsetX} onChange={(value) => onNumberChange("layout", "textOffsetX", value)} />
        <NumberControl label="Offset Y" max={120} min={-120} value={draft.layout.textOffsetY} onChange={(value) => onNumberChange("layout", "textOffsetY", value)} />
      </ControlGroup>
      <ControlGroup title="Timing">
        {draft.states.map((state, index) => (
          <div key={state.label} style={styles.stateTimingRow}>
            <strong>{state.label}</strong>
            <NumberControl label="Start" max={1500} min={0} value={state.start} onChange={(value) => onStateChange(index, "start", value)} />
            <NumberControl label="End" max={1500} min={0} value={state.end} onChange={(value) => onStateChange(index, "end", value)} />
          </div>
        ))}
      </ControlGroup>
    </div>
  );
}

function CaptionsControls({
  captionMode,
  draft,
  onCaptionModeChange,
  onFontChange,
  onScreenCaptionIndexChange,
  onScreenCaptionNumberChange,
  onScreenCaptionStringChange,
  onTransitionNumberChange,
  onWorkspaceCaptionIndexChange,
  onWorkspaceCaptionNumberChange,
  onWorkspaceCaptionStringChange,
  screenCaptionIndex,
  workspaceCaptionIndex,
}: {
  captionMode: CaptionMode;
  draft: CaptionsDraft;
  onCaptionModeChange: (mode: CaptionMode) => void;
  onFontChange: (value: string) => void;
  onScreenCaptionIndexChange: (index: number) => void;
  onScreenCaptionNumberChange: (index: number, field: "end" | "start", value: number) => void;
  onScreenCaptionStringChange: (index: number, field: "detail" | "eyebrow" | "title", value: string) => void;
  onTransitionNumberChange: (section: "screenTransition" | "workspaceTransition", field: string, value: number) => void;
  onWorkspaceCaptionIndexChange: (index: number) => void;
  onWorkspaceCaptionNumberChange: (index: number, field: "end" | "start", value: number) => void;
  onWorkspaceCaptionStringChange: (index: number, value: string) => void;
  screenCaptionIndex: number;
  workspaceCaptionIndex: number;
}) {
  const screenCaption = draft.screenCaptions[screenCaptionIndex] ?? draft.screenCaptions[0];
  const workspaceCaption = draft.workspaceCaptions[workspaceCaptionIndex] ?? draft.workspaceCaptions[0];

  return (
    <div style={styles.controlStack}>
      <ControlGroup title="Caption set">
        <div style={styles.statusTabs}>
          {(["screen", "workspace"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => onCaptionModeChange(mode)}
              style={{
                ...styles.smallPill,
                ...(captionMode === mode ? styles.smallPillActive : null),
              }}
            >
              {mode === "screen" ? "Screen cards" : "Bottom captions"}
            </button>
          ))}
        </div>
        <FontSelect value={draft.text.fontFamily} onChange={onFontChange} />
      </ControlGroup>

      {captionMode === "screen" ? (
        <>
          <ControlGroup title="Screen caption">
            <SelectControl
              label="Caption"
              value={String(screenCaptionIndex)}
              options={draft.screenCaptions.map((caption, index) => ({ label: caption.title, value: String(index) }))}
              onChange={(value) => onScreenCaptionIndexChange(Number(value))}
            />
            <TextControl label="Eyebrow" value={screenCaption.eyebrow} onChange={(value) => onScreenCaptionStringChange(screenCaptionIndex, "eyebrow", value)} />
            <TextControl label="Title" value={screenCaption.title} onChange={(value) => onScreenCaptionStringChange(screenCaptionIndex, "title", value)} />
            <TextareaControl label="Detail" value={screenCaption.detail} onChange={(value) => onScreenCaptionStringChange(screenCaptionIndex, "detail", value)} />
            <NumberControl label="Start" max={1500} min={0} value={screenCaption.start} onChange={(value) => onScreenCaptionNumberChange(screenCaptionIndex, "start", value)} />
            <NumberControl label="End" max={1500} min={0} value={screenCaption.end} onChange={(value) => onScreenCaptionNumberChange(screenCaptionIndex, "end", value)} />
          </ControlGroup>
          <ControlGroup title="Transition animation">
            <NumberControl label="Enter" max={60} min={1} value={draft.screenTransition.enterFrames} onChange={(value) => onTransitionNumberChange("screenTransition", "enterFrames", value)} />
            <NumberControl label="Exit" max={60} min={1} value={draft.screenTransition.exitFrames} onChange={(value) => onTransitionNumberChange("screenTransition", "exitFrames", value)} />
            <NumberControl label="Scale" max={0.2} min={0} step={0.001} value={draft.screenTransition.scaleAmount} onChange={(value) => onTransitionNumberChange("screenTransition", "scaleAmount", value)} />
          </ControlGroup>
        </>
      ) : (
        <>
          <ControlGroup title="Workspace caption">
            <SelectControl
              label="Caption"
              value={String(workspaceCaptionIndex)}
              options={draft.workspaceCaptions.map((caption, index) => ({ label: caption.id, value: String(index) }))}
              onChange={(value) => onWorkspaceCaptionIndexChange(Number(value))}
            />
            <TextareaControl label="Text" value={workspaceCaption.text} onChange={(value) => onWorkspaceCaptionStringChange(workspaceCaptionIndex, value)} />
            <NumberControl label="Start" max={1500} min={0} value={workspaceCaption.start} onChange={(value) => onWorkspaceCaptionNumberChange(workspaceCaptionIndex, "start", value)} />
            <NumberControl label="End" max={1500} min={0} value={workspaceCaption.end} onChange={(value) => onWorkspaceCaptionNumberChange(workspaceCaptionIndex, "end", value)} />
          </ControlGroup>
          <ControlGroup title="Transition animation">
            <NumberControl label="Enter" max={60} min={1} value={draft.workspaceTransition.enterFrames} onChange={(value) => onTransitionNumberChange("workspaceTransition", "enterFrames", value)} />
            <NumberControl label="Exit" max={60} min={1} value={draft.workspaceTransition.exitFrames} onChange={(value) => onTransitionNumberChange("workspaceTransition", "exitFrames", value)} />
            <NumberControl label="Y offset" max={80} min={-80} value={draft.workspaceTransition.yOffset} onChange={(value) => onTransitionNumberChange("workspaceTransition", "yOffset", value)} />
          </ControlGroup>
        </>
      )}
    </div>
  );
}

function ControlGroup({ children, title }: { children: ReactNode; title: string }) {
  return (
    <section style={styles.controlGroup}>
      <h3 style={styles.controlTitle}>{title}</h3>
      {children}
    </section>
  );
}

function FontSelect({ onChange, value }: { onChange: (value: string) => void; value: string }) {
  return (
    <SelectControl
      label="Font"
      value={value}
      options={atlasTextFontOptions.map((font) => ({ label: font.label, value: font.value }))}
      onChange={onChange}
    />
  );
}

function SelectControl({
  label,
  onChange,
  options,
  value,
}: {
  label: string;
  onChange: (value: string) => void;
  options: Array<{ label: string; value: string }>;
  value: string;
}) {
  return (
    <label style={styles.selectRow}>
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} style={styles.selectInput}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextControl({
  label,
  onChange,
  value,
}: {
  label: string;
  onChange: (value: string) => void;
  value: string;
}) {
  return (
    <label style={styles.textControl}>
      <span>{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} style={styles.textInput} type="text" />
    </label>
  );
}

function TextareaControl({
  label,
  onChange,
  value,
}: {
  label: string;
  onChange: (value: string) => void;
  value: string;
}) {
  return (
    <label style={styles.textControl}>
      <span>{label}</span>
      <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={4} style={styles.textareaInput} />
    </label>
  );
}

function NumberControl({
  label,
  max,
  min,
  onChange,
  step = 1,
  value,
}: {
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  step?: number;
  value: number;
}) {
  return (
    <label style={styles.controlRow}>
      <span>{label}</span>
      <input
        max={max}
        min={min}
        onChange={(event) => onChange(Number(event.target.value))}
        step={step}
        style={styles.range}
        type="range"
        value={value}
      />
      <input
        max={max}
        min={min}
        onChange={(event) => onChange(Number(event.target.value))}
        step={step}
        style={styles.numberInput}
        type="number"
        value={value}
      />
    </label>
  );
}

function RangeControl({
  label,
  max,
  min,
  onChange,
  step,
  value,
}: {
  label: string;
  max: number;
  min: number;
  onChange: (value: number) => void;
  step: number;
  value: number;
}) {
  return (
    <label style={styles.timelineControl}>
      <span>{label}</span>
      <input
        max={max}
        min={min}
        onChange={(event) => onChange(Number(event.target.value))}
        step={step}
        style={styles.range}
        type="range"
        value={value}
      />
    </label>
  );
}

function SegmentedMotion({
  onChange,
  value,
}: {
  onChange: (value: AtlasLogoMotion) => void;
  value: AtlasLogoMotion;
}) {
  return (
    <div style={styles.statusTabs}>
      {logoMotions.map((motion) => (
        <button
          key={motion}
          type="button"
          onClick={() => onChange(motion)}
          style={{
            ...styles.smallPill,
            ...(value === motion ? styles.smallPillActive : null),
          }}
        >
          {motion}
        </button>
      ))}
    </div>
  );
}

function SaveIndicator({ error, status }: { error: string; status: SaveStatus }) {
  return (
    <div
      style={{
        ...styles.saveIndicator,
        ...(status === "error" ? styles.saveIndicatorError : null),
        ...(status === "saved" || status === "versioned" ? styles.saveIndicatorSaved : null),
      }}
      title={error || status}
    >
      {status === "idle"
        ? "Idle"
        : status === "writing"
          ? "Writing"
          : status === "saved"
            ? "Saved"
            : status === "versioned"
              ? "Version saved"
              : "Error"}
    </div>
  );
}

function cloneLogoConfig(): LogoDraft {
  return {
    celebration: { markSize: atlasLogoMarkConfig.celebration.markSize },
    opening: {
      markSize: atlasLogoMarkConfig.opening.markSize,
      sideSpread: atlasLogoMarkConfig.opening.sideSpread,
      tileSize: atlasLogoMarkConfig.opening.tileSize,
    },
    status: {
      markSize: atlasLogoMarkConfig.status.markSize,
      offsetX: atlasLogoMarkConfig.status.offsetX,
      offsetY: atlasLogoMarkConfig.status.offsetY,
      planningEyeScaleBoost: atlasLogoMarkConfig.status.planningEyeScaleBoost,
      tileSize: atlasLogoMarkConfig.status.tileSize,
    },
    workspaceChrome: {
      markSize: atlasLogoMarkConfig.workspaceChrome.markSize,
      tileSize: atlasLogoMarkConfig.workspaceChrome.tileSize,
    },
  };
}

function cloneStatusConfig(): StatusDraft {
  return {
    layout: { ...atlasStatusCheckConfig.layout },
    states: atlasStatusCheckConfig.states.map((state) => ({ ...state })),
    text: { ...atlasStatusCheckConfig.text },
  };
}

function cloneCaptionsConfig(): CaptionsDraft {
  return {
    screenCaptions: atlasCaptionConfig.screenCaptions.map((caption) => ({ ...caption })),
    screenTransition: { ...atlasCaptionConfig.screenTransition },
    text: { ...atlasCaptionConfig.text },
    workspaceCaptions: atlasCaptionConfig.workspaceCaptions.map((caption) => ({ ...caption })),
    workspaceTransition: { ...atlasCaptionConfig.workspaceTransition },
  };
}

function logoDraftUpdates(draft: LogoDraft): ConfigUpdate[] {
  return [
    { target: "logo-mark", field: "celebration.markSize", value: draft.celebration.markSize },
    { target: "logo-mark", field: "opening.markSize", value: draft.opening.markSize },
    { target: "logo-mark", field: "opening.sideSpread", value: draft.opening.sideSpread },
    { target: "logo-mark", field: "opening.tileSize", value: draft.opening.tileSize },
    { target: "logo-mark", field: "status.markSize", value: draft.status.markSize },
    { target: "logo-mark", field: "status.offsetX", value: draft.status.offsetX },
    { target: "logo-mark", field: "status.offsetY", value: draft.status.offsetY },
    { target: "logo-mark", field: "status.planningEyeScaleBoost", value: draft.status.planningEyeScaleBoost },
    { target: "logo-mark", field: "status.tileSize", value: draft.status.tileSize },
    { target: "logo-mark", field: "workspaceChrome.markSize", value: draft.workspaceChrome.markSize },
    { target: "logo-mark", field: "workspaceChrome.tileSize", value: draft.workspaceChrome.tileSize },
  ];
}

function statusDraftUpdates(draft: StatusDraft): ConfigUpdate[] {
  return [
    { target: "status-check", field: "layout.textOffsetX", value: draft.layout.textOffsetX },
    { target: "status-check", field: "layout.textOffsetY", value: draft.layout.textOffsetY },
    { target: "status-check", field: "layout.textWidth", value: draft.layout.textWidth },
    { target: "status-check", field: "text.fontFamily", value: draft.text.fontFamily },
    { target: "status-check", field: "text.fontSize", value: draft.text.fontSize },
    { target: "status-check", field: "text.fontWeight", value: draft.text.fontWeight },
    { target: "status-check", field: "text.letterSpacing", value: draft.text.letterSpacing },
    { target: "status-check", field: "text.lineHeight", value: draft.text.lineHeight },
    ...draft.states.flatMap((state, index) => [
      { target: "status-check" as const, field: `states.${index}.start`, value: state.start },
      { target: "status-check" as const, field: `states.${index}.end`, value: state.end },
    ]),
  ];
}

function captionsDraftUpdates(draft: CaptionsDraft): ConfigUpdate[] {
  return [
    { target: "captions", field: "screenTransition.enterFrames", value: draft.screenTransition.enterFrames },
    { target: "captions", field: "screenTransition.exitFrames", value: draft.screenTransition.exitFrames },
    { target: "captions", field: "screenTransition.scaleAmount", value: draft.screenTransition.scaleAmount },
    { target: "captions", field: "text.fontFamily", value: draft.text.fontFamily },
    { target: "captions", field: "workspaceTransition.enterFrames", value: draft.workspaceTransition.enterFrames },
    { target: "captions", field: "workspaceTransition.exitFrames", value: draft.workspaceTransition.exitFrames },
    { target: "captions", field: "workspaceTransition.yOffset", value: draft.workspaceTransition.yOffset },
    ...draft.screenCaptions.flatMap((caption, index) => [
      { target: "captions" as const, field: `screenCaptions.${index}.start`, value: caption.start },
      { target: "captions" as const, field: `screenCaptions.${index}.end`, value: caption.end },
      { target: "captions" as const, field: `screenCaptions.${index}.eyebrow`, value: caption.eyebrow },
      { target: "captions" as const, field: `screenCaptions.${index}.title`, value: caption.title },
      { target: "captions" as const, field: `screenCaptions.${index}.detail`, value: caption.detail },
    ]),
    ...draft.workspaceCaptions.flatMap((caption, index) => [
      { target: "captions" as const, field: `workspaceCaptions.${index}.start`, value: caption.start },
      { target: "captions" as const, field: `workspaceCaptions.${index}.end`, value: caption.end },
      { target: "captions" as const, field: `workspaceCaptions.${index}.text`, value: caption.text },
    ]),
  ];
}

function progressBetween(frame: number, start: number, end: number) {
  if (end <= start) return frame >= end ? 1 : 0;
  return Math.max(0, Math.min(1, (frame - start) / (end - start)));
}

const styles: Record<string, CSSProperties> = {
  actionButton: {
    background: "rgba(255,255,255,.07)",
    border: "1px solid rgba(255,255,255,.14)",
    borderRadius: 8,
    color: "#f7f4ee",
    cursor: "pointer",
    fontSize: 11,
    fontWeight: 850,
    height: 32,
    padding: "0 10px",
  },
  captionPreviewDetail: {
    color: "rgba(255,255,255,.76)",
    fontSize: 15,
    fontWeight: 650,
    lineHeight: 1.42,
    maxWidth: 560,
    textAlign: "center",
  },
  captionPreviewEyebrow: {
    color: "#56c7b8",
    fontSize: 11,
    fontWeight: 950,
    letterSpacing: ".18em",
    textTransform: "uppercase",
  },
  captionPreviewSurface: {
    background: "#101113",
    display: "grid",
    height: "100%",
    minHeight: 378,
    overflow: "hidden",
    placeItems: "center",
    position: "relative",
  },
  captionPreviewTitle: {
    color: "#fff",
    fontSize: 42,
    fontWeight: 950,
    letterSpacing: "-.03em",
    lineHeight: 1,
    maxWidth: 640,
    textAlign: "center",
  },
  captionScreenPreview: {
    alignContent: "center",
    background: "linear-gradient(135deg, rgba(17,17,17,.96), rgba(20,22,22,.92) 58%, rgba(210,88,69,.82))",
    display: "grid",
    gap: 14,
    height: "100%",
    justifyItems: "center",
    padding: "0 58px",
    width: "100%",
  },
  captionWorkspaceBubble: {
    background: "rgba(255,255,255,.92)",
    border: "1px solid rgba(17,17,17,.1)",
    borderRadius: 999,
    boxShadow: "0 18px 54px rgba(0,0,0,.14)",
    color: "#111",
    display: "inline-block",
    fontSize: 14,
    fontWeight: 900,
    lineHeight: 1.35,
    maxWidth: 620,
    padding: "13px 18px",
    textAlign: "center",
  },
  captionWorkspacePreview: {
    alignItems: "end",
    background:
      "linear-gradient(90deg, rgba(17,17,17,.04) 1px, transparent 1px), linear-gradient(180deg, rgba(17,17,17,.04) 1px, transparent 1px), #fbfaf6",
    backgroundSize: "42px 42px",
    display: "grid",
    height: "100%",
    justifyItems: "center",
    padding: "0 36px 30px",
    width: "100%",
  },
  componentButton: {
    alignItems: "stretch",
    background: "rgba(255,255,255,.045)",
    border: "1px solid rgba(255,255,255,.1)",
    borderRadius: 8,
    color: "#f7f4ee",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    gap: 6,
    padding: "12px 13px",
    textAlign: "left",
  },
  componentButtonActive: {
    background: "rgba(247,244,238,.14)",
    borderColor: "rgba(247,244,238,.36)",
  },
  componentButtonDetail: {
    color: "rgba(247,244,238,.52)",
    fontSize: 11,
    fontWeight: 650,
    lineHeight: 1.35,
  },
  componentButtonLabel: {
    fontSize: 13,
    fontWeight: 850,
  },
  controlGroup: {
    background: "rgba(255,255,255,.045)",
    border: "1px solid rgba(255,255,255,.1)",
    borderRadius: 8,
    padding: 13,
  },
  controlRow: {
    alignItems: "center",
    color: "rgba(247,244,238,.7)",
    display: "grid",
    fontSize: 12,
    fontWeight: 760,
    gap: 9,
    gridTemplateColumns: "82px 1fr 64px",
    marginTop: 10,
  },
  controlStack: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  controlTitle: {
    color: "#f7f4ee",
    fontSize: 13,
    fontWeight: 900,
    margin: 0,
  },
  eyebrow: {
    color: "rgba(247,244,238,.48)",
    fontSize: 11,
    fontWeight: 900,
    letterSpacing: ".14em",
    textTransform: "uppercase",
  },
  fullPreviewPanel: {
    background: "rgba(255,255,255,.045)",
    border: "1px solid rgba(255,255,255,.1)",
    borderRadius: 8,
    padding: 12,
  },
  fullPreviewViewport: {
    aspectRatio: "16 / 9",
    background: "#050505",
    borderRadius: 6,
    marginTop: 10,
    overflow: "hidden",
    position: "relative",
    width: "100%",
  },
  headerActions: {
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "flex-end",
  },
  leftRail: {
    minWidth: 0,
  },
  logoPreviewSurface: {
    alignItems: "center",
    background: "#fbfaf6",
    borderRadius: 8,
    color: "#111",
    display: "grid",
    height: "100%",
    justifyItems: "center",
    minHeight: 360,
  },
  numberInput: {
    background: "rgba(0,0,0,.22)",
    border: "1px solid rgba(255,255,255,.12)",
    borderRadius: 6,
    color: "#f7f4ee",
    height: 30,
    padding: "0 7px",
    width: 64,
  },
  panelHeader: {
    alignItems: "end",
    display: "flex",
    gap: 18,
    justifyContent: "space-between",
  },
  panelTitle: {
    fontSize: 24,
    letterSpacing: "-.035em",
    margin: "6px 0 0",
  },
  previewCanvas: {
    background: "#161719",
    border: "1px solid rgba(255,255,255,.1)",
    borderRadius: 8,
    minHeight: 378,
    overflow: "hidden",
  },
  previewColumn: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    minWidth: 0,
  },
  railList: {
    display: "flex",
    flexDirection: "column",
    gap: 9,
    marginTop: 12,
  },
  range: {
    width: "100%",
  },
  rightRail: {
    minWidth: 0,
  },
  saveIndicator: {
    border: "1px solid rgba(255,255,255,.14)",
    borderRadius: 999,
    color: "rgba(247,244,238,.64)",
    fontSize: 11,
    fontWeight: 850,
    padding: "6px 10px",
  },
  saveIndicatorError: {
    borderColor: "rgba(210,88,69,.72)",
    color: "#ff9a85",
  },
  saveIndicatorSaved: {
    borderColor: "rgba(87,167,115,.74)",
    color: "#a8e3bc",
  },
  selectInput: {
    background: "rgba(0,0,0,.22)",
    border: "1px solid rgba(255,255,255,.12)",
    borderRadius: 6,
    color: "#f7f4ee",
    height: 32,
    minWidth: 0,
    padding: "0 8px",
    width: "100%",
  },
  selectRow: {
    alignItems: "center",
    color: "rgba(247,244,238,.7)",
    display: "grid",
    fontSize: 12,
    fontWeight: 760,
    gap: 9,
    gridTemplateColumns: "82px 1fr",
    marginTop: 10,
  },
  shell: {
    display: "grid",
    gap: 14,
    gridTemplateColumns: "220px minmax(0, 1fr) 340px",
    marginTop: 24,
    width: "min(100%, 1280px)",
  },
  smallPill: {
    background: "rgba(255,255,255,.06)",
    border: "1px solid rgba(255,255,255,.1)",
    borderRadius: 999,
    color: "rgba(247,244,238,.66)",
    cursor: "pointer",
    fontSize: 11,
    fontWeight: 850,
    height: 30,
    padding: "0 10px",
  },
  smallPillActive: {
    background: "#f7f4ee",
    color: "#101113",
  },
  sourceItem: {
    background: "rgba(0,0,0,.18)",
    border: "1px solid rgba(255,255,255,.09)",
    borderRadius: 6,
    color: "rgba(247,244,238,.64)",
    fontSize: 11,
    fontWeight: 760,
    padding: "6px 8px",
  },
  sourceStrip: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  stateTimingRow: {
    borderTop: "1px solid rgba(255,255,255,.08)",
    marginTop: 10,
    paddingTop: 10,
  },
  textControl: {
    color: "rgba(247,244,238,.7)",
    display: "grid",
    fontSize: 12,
    fontWeight: 760,
    gap: 7,
    marginTop: 10,
  },
  textInput: {
    background: "rgba(0,0,0,.22)",
    border: "1px solid rgba(255,255,255,.12)",
    borderRadius: 6,
    color: "#f7f4ee",
    height: 32,
    padding: "0 8px",
    width: "100%",
  },
  textareaInput: {
    background: "rgba(0,0,0,.22)",
    border: "1px solid rgba(255,255,255,.12)",
    borderRadius: 6,
    color: "#f7f4ee",
    fontFamily: "inherit",
    lineHeight: 1.35,
    padding: 8,
    resize: "vertical",
    width: "100%",
  },
  statusPreviewCard: {
    alignItems: "center",
    background: "#0d0d0d",
    borderRadius: 48,
    boxShadow: "0 26px 72px rgba(0,0,0,.34)",
    display: "flex",
    gap: 44,
    height: 230,
    justifyContent: "center",
    margin: "74px auto",
    padding: "0 80px",
    width: "min(82%, 760px)",
  },
  statusTabs: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  stripHeader: {
    color: "rgba(247,244,238,.56)",
    display: "flex",
    fontSize: 11,
    fontWeight: 850,
    justifyContent: "space-between",
    letterSpacing: ".08em",
    textTransform: "uppercase",
  },
  timelineControl: {
    alignItems: "center",
    color: "rgba(247,244,238,.68)",
    display: "grid",
    fontSize: 12,
    fontWeight: 760,
    gap: 12,
    gridTemplateColumns: "110px 1fr",
    marginTop: 10,
  },
  timelineStrip: {
    background: "rgba(255,255,255,.045)",
    border: "1px solid rgba(255,255,255,.1)",
    borderRadius: 8,
    padding: 12,
  },
};
