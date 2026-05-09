import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { atlasTextFontOptions } from "@/motion/atlas/component-config";

type AtlasConfigTarget = "logo-mark" | "status-check" | "captions";
type AtlasComponentConfigValue = number | string;

export type AtlasComponentConfigUpdate = {
  field: string;
  target: string;
  value: unknown;
};

type ValidatedAtlasComponentConfigUpdate = {
  field: string;
  target: AtlasConfigTarget;
  value: AtlasComponentConfigValue;
};

type NumberFieldRule = {
  max: number;
  min: number;
  type: "number";
};

type StringFieldRule = {
  allowedValues?: readonly string[];
  maxLength: number;
  type: "string";
};

type FieldRule = NumberFieldRule | StringFieldRule;

const approvedFontValues = atlasTextFontOptions.map((font) => font.value);

const numberRule = (min: number, max: number): NumberFieldRule => ({ min, max, type: "number" });
const textRule = (maxLength: number, allowedValues?: readonly string[]): StringFieldRule => ({
  allowedValues,
  maxLength,
  type: "string",
});
const fontRule = textRule(180, approvedFontValues);

const captionScreenFieldRules = Object.fromEntries(
  Array.from({ length: 3 }, (_, index) => [
    [`screenCaptions.${index}.start`, numberRule(0, 1500)],
    [`screenCaptions.${index}.end`, numberRule(0, 1500)],
    [`screenCaptions.${index}.eyebrow`, textRule(80)],
    [`screenCaptions.${index}.title`, textRule(120)],
    [`screenCaptions.${index}.detail`, textRule(320)],
  ]).flat()
) as Record<string, FieldRule>;

const workspaceCaptionFieldRules = Object.fromEntries(
  Array.from({ length: 7 }, (_, index) => [
    [`workspaceCaptions.${index}.start`, numberRule(0, 1500)],
    [`workspaceCaptions.${index}.end`, numberRule(0, 1500)],
    [`workspaceCaptions.${index}.text`, textRule(260)],
  ]).flat()
) as Record<string, FieldRule>;

const fieldRules: Record<AtlasConfigTarget, Record<string, FieldRule>> = {
  "logo-mark": {
    "celebration.markSize": numberRule(80, 240),
    "opening.markSize": numberRule(48, 180),
    "opening.sideSpread": numberRule(0, 14),
    "opening.tileSize": numberRule(12, 40),
    "status.markSize": numberRule(48, 180),
    "status.offsetX": numberRule(-160, 160),
    "status.offsetY": numberRule(-120, 120),
    "status.planningEyeScaleBoost": numberRule(0, 1.5),
    "status.tileSize": numberRule(12, 40),
    "workspaceChrome.markSize": numberRule(16, 72),
    "workspaceChrome.tileSize": numberRule(10, 28),
  },
  "status-check": {
    "layout.textOffsetX": numberRule(-160, 160),
    "layout.textOffsetY": numberRule(-120, 120),
    "layout.textWidth": numberRule(120, 900),
    "states.0.end": numberRule(0, 1500),
    "states.0.start": numberRule(0, 1500),
    "states.1.end": numberRule(0, 1500),
    "states.1.start": numberRule(0, 1500),
    "states.2.end": numberRule(0, 1500),
    "states.2.start": numberRule(0, 1500),
    "text.fontFamily": fontRule,
    "text.fontSize": numberRule(18, 120),
    "text.fontWeight": numberRule(300, 950),
    "text.letterSpacing": numberRule(-2, 8),
    "text.lineHeight": numberRule(0.8, 2),
  },
  captions: {
    ...captionScreenFieldRules,
    ...workspaceCaptionFieldRules,
    "screenTransition.enterFrames": numberRule(1, 60),
    "screenTransition.exitFrames": numberRule(1, 60),
    "screenTransition.scaleAmount": numberRule(0, 0.2),
    "text.fontFamily": fontRule,
    "workspaceTransition.enterFrames": numberRule(1, 60),
    "workspaceTransition.exitFrames": numberRule(1, 60),
    "workspaceTransition.yOffset": numberRule(-80, 80),
  },
};

const defaultConfigPaths: Record<AtlasConfigTarget, string> = {
  captions: join(process.cwd(), "src", "motion", "atlas", "component-config", "captions.config.ts"),
  "logo-mark": join(process.cwd(), "src", "motion", "atlas", "component-config", "logo-mark.config.ts"),
  "status-check": join(process.cwd(), "src", "motion", "atlas", "component-config", "status-check.config.ts"),
};

export function validateAtlasComponentConfigUpdate(
  payload: AtlasComponentConfigUpdate
): ValidatedAtlasComponentConfigUpdate {
  if (payload.target !== "logo-mark" && payload.target !== "status-check" && payload.target !== "captions") {
    throw new Error("Unknown config target");
  }

  const rule = fieldRules[payload.target][payload.field];
  if (!rule) {
    throw new Error("Unknown config field");
  }

  if (rule.type === "number") {
    if (typeof payload.value !== "number" || !Number.isFinite(payload.value)) {
      throw new Error("Config value must be a finite number");
    }

    if (payload.value < rule.min || payload.value > rule.max) {
      throw new Error(`Config value outside allowed range ${rule.min}-${rule.max}`);
    }

    return {
      field: payload.field,
      target: payload.target,
      value: payload.value,
    };
  }

  if (typeof payload.value !== "string") {
    throw new Error("Config value must be a string");
  }

  if (payload.value.length > rule.maxLength) {
    throw new Error(`Config value exceeds ${rule.maxLength} characters`);
  }

  if (rule.allowedValues && !rule.allowedValues.includes(payload.value)) {
    throw new Error("Unsupported font");
  }

  return {
    field: payload.field,
    target: payload.target,
    value: payload.value,
  };
}

export function applyAtlasComponentConfigUpdate(
  payload: AtlasComponentConfigUpdate,
  paths: Partial<Record<AtlasConfigTarget, string>> = {}
) {
  const update = validateAtlasComponentConfigUpdate(payload);
  const filePath = paths[update.target] ?? defaultConfigPaths[update.target];
  const source = readFileSync(filePath, "utf8");
  const updated = replaceConfigField(source, update.field, update.value);

  writeFileSync(filePath, updated);
  return update;
}

export function applyAtlasComponentConfigUpdates(
  payloads: AtlasComponentConfigUpdate[],
  paths: Partial<Record<AtlasConfigTarget, string>> = {}
) {
  return payloads.map((payload) => applyAtlasComponentConfigUpdate(payload, paths));
}

export function saveAtlasComponentConfigVersion({
  now = new Date(),
  paths = {},
  versionsDir = join(process.cwd(), "src", "motion", "atlas", "component-config", "versions"),
}: {
  now?: Date;
  paths?: Partial<Record<AtlasConfigTarget, string>>;
  versionsDir?: string;
} = {}) {
  const versionId = now.toISOString().replace(/[:.]/g, "-");
  const directory = join(versionsDir, versionId);
  const files: string[] = [];

  mkdirSync(directory, { recursive: true });

  (Object.keys(defaultConfigPaths) as AtlasConfigTarget[]).forEach((target) => {
    const sourcePath = paths[target] ?? defaultConfigPaths[target];
    if (!existsSync(sourcePath)) return;

    const fileName = basename(sourcePath);
    const targetPath = join(directory, fileName);
    writeFileSync(targetPath, readFileSync(sourcePath, "utf8"));
    files.push(fileName);
  });

  return { directory, files, versionId };
}

function replaceConfigField(source: string, fieldPath: string, value: AtlasComponentConfigValue) {
  const [containerName, maybeIndex, propertyName] = fieldPath.split(".");

  if (!containerName || !maybeIndex) {
    throw new Error("Invalid config field path");
  }

  if (propertyName && Number.isInteger(Number(maybeIndex))) {
    return replaceArrayItemField(source, containerName, Number(maybeIndex), propertyName, value);
  }

  if (!propertyName) {
    return replaceObjectField(source, containerName, maybeIndex, value);
  }

  throw new Error("Invalid config field path");
}

function replaceObjectField(source: string, objectName: string, propertyName: string, value: AtlasComponentConfigValue) {
  const lineEnd = source.includes("\r\n") ? "\r\n" : "\n";
  const lines = source.split(/\r?\n/);
  const objectStart = lines.findIndex((line) =>
    new RegExp(`^\\s*${escapeRegExp(objectName)}:\\s*{\\s*$`).test(line)
  );

  if (objectStart === -1) {
    throw new Error(`Could not find config object ${objectName}`);
  }

  const propertyPattern = new RegExp(`^(\\s*${escapeRegExp(propertyName)}:\\s*)[^,\\n]+(,\\s*)$`);

  for (let index = objectStart + 1; index < lines.length; index += 1) {
    if (/^\s*},?\s*$/.test(lines[index])) {
      break;
    }

    if (propertyPattern.test(lines[index])) {
      lines[index] = lines[index].replace(propertyPattern, `$1${formatConfigValue(value)}$2`);
      return lines.join(lineEnd);
    }
  }

  throw new Error(`Could not find config field ${objectName}.${propertyName}`);
}

function replaceArrayItemField(
  source: string,
  arrayName: string,
  stateIndex: number,
  propertyName: string,
  value: AtlasComponentConfigValue
) {
  const lineEnd = source.includes("\r\n") ? "\r\n" : "\n";
  const lines = source.split(/\r?\n/);
  const arrayStart = lines.findIndex((line) => new RegExp(`^\\s*${escapeRegExp(arrayName)}:\\s*\\[\\s*$`).test(line));

  if (arrayStart === -1) {
    throw new Error(`Could not find config array ${arrayName}`);
  }

  let currentItem = -1;
  let insideTarget = false;
  const propertyPattern = new RegExp(`^(\\s*${escapeRegExp(propertyName)}:\\s*)[^,\\n]+(,\\s*)$`);

  for (let index = arrayStart + 1; index < lines.length; index += 1) {
    if (/^\s*\]\s*(satisfies\b.*)?[,;]?\s*$/.test(lines[index])) {
      break;
    }

    if (/^\s*{\s*$/.test(lines[index])) {
      currentItem += 1;
      insideTarget = currentItem === stateIndex;
      continue;
    }

    if (insideTarget && propertyPattern.test(lines[index])) {
      lines[index] = lines[index].replace(propertyPattern, `$1${formatConfigValue(value)}$2`);
      return lines.join(lineEnd);
    }
  }

  if (currentItem < stateIndex) {
    throw new Error(`Could not find ${arrayName} item ${stateIndex}`);
  }

  throw new Error(`Could not find config field ${arrayName}.${stateIndex}.${propertyName}`);
}

function formatConfigValue(value: AtlasComponentConfigValue) {
  if (typeof value === "string") {
    return JSON.stringify(value);
  }

  return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(3)));
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
