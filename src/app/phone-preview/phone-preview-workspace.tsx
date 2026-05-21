"use client";

import { useMemo, useState } from "react";

const ROUTES = [
  { label: "Home", path: "/" },
  { label: "Cloud", path: "/cloud" },
  { label: "Desktop", path: "/desktop" },
  { label: "AI Check", path: "/ai-check" },
  { label: "Data Hosting", path: "/data-hosting" },
  { label: "Use Cases", path: "/use-cases" },
  { label: "Documents", path: "/documents" },
  { label: "Signup", path: "/signup" },
  { label: "Contact", path: "/contact" },
  { label: "About", path: "/about" },
] as const;

const DEVICE_PRESETS = [
  { label: "iPhone SE", width: 375, height: 667 },
  { label: "iPhone 14 / 15", width: 393, height: 852 },
  { label: "Pixel 7", width: 412, height: 915 },
  { label: "Narrow stress", width: 320, height: 740 },
] as const;

type Orientation = "portrait" | "landscape";

export function PhonePreviewWorkspace() {
  const [routePath, setRoutePath] = useState<(typeof ROUTES)[number]["path"]>("/");
  const [deviceLabel, setDeviceLabel] = useState<(typeof DEVICE_PRESETS)[number]["label"]>("iPhone 14 / 15");
  const [orientation, setOrientation] = useState<Orientation>("portrait");
  const [refreshKey, setRefreshKey] = useState(0);

  const selectedRoute = ROUTES.find((route) => route.path === routePath) ?? ROUTES[0];
  const selectedDevice = DEVICE_PRESETS.find((device) => device.label === deviceLabel) ?? DEVICE_PRESETS[1];
  const frameSize = orientation === "portrait"
    ? { width: selectedDevice.width, height: selectedDevice.height }
    : { width: selectedDevice.height, height: selectedDevice.width };

  const frameSrc = useMemo(() => {
    const separator = selectedRoute.path.includes("?") ? "&" : "?";
    return `${selectedRoute.path}${separator}phonePreview=${refreshKey}`;
  }, [selectedRoute.path, refreshKey]);

  return (
    <main className="phone-preview-scrollbars min-h-screen bg-[var(--surface)] px-4 py-6 font-sans text-[var(--ink)] sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5">
        <header className="flex flex-col gap-3 border-b border-[var(--border)] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[2px] text-[var(--ink-muted)]">
              Internal QA
            </p>
            <h1 className="mt-2 text-3xl font-black leading-tight text-[var(--ink)]">
              Phone preview workspace
            </h1>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold text-[var(--ink-muted)]">
            <span className="border border-[var(--border)] bg-white px-3 py-2">
              {frameSize.width} x {frameSize.height}
            </span>
            <span className="border border-[var(--border)] bg-white px-3 py-2">
              {selectedRoute.path}
            </span>
          </div>
        </header>

        <section className="grid gap-4 border border-[var(--border)] bg-white p-4 lg:grid-cols-[minmax(220px,280px)_1fr] lg:gap-6">
          <aside className="flex flex-col gap-4">
            <label className="grid gap-2 text-sm font-bold text-[var(--ink)]">
              Route
              <select
                className="h-11 border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-semibold text-[var(--ink)]"
                value={routePath}
                onChange={(event) => setRoutePath(event.target.value as (typeof ROUTES)[number]["path"])}
              >
                {ROUTES.map((route) => (
                  <option key={route.path} value={route.path}>
                    {route.label} ({route.path})
                  </option>
                ))}
              </select>
            </label>

            <label className="grid gap-2 text-sm font-bold text-[var(--ink)]">
              Device
              <select
                className="h-11 border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-semibold text-[var(--ink)]"
                value={deviceLabel}
                onChange={(event) => setDeviceLabel(event.target.value as (typeof DEVICE_PRESETS)[number]["label"])}
              >
                {DEVICE_PRESETS.map((device) => (
                  <option key={device.label} value={device.label}>
                    {device.label} ({device.width} x {device.height})
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-2">
              <span className="text-sm font-bold text-[var(--ink)]">Orientation</span>
              <div className="grid grid-cols-2 gap-2">
                {(["portrait", "landscape"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    className={[
                      "h-10 border px-3 text-sm font-bold capitalize",
                      orientation === mode
                        ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]",
                    ].join(" ")}
                    onClick={() => setOrientation(mode)}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-2 pt-1">
              <button
                type="button"
                className="h-11 border border-[var(--ink)] bg-[var(--ink)] px-4 text-sm font-bold text-white"
                onClick={() => setRefreshKey((current) => current + 1)}
              >
                Reload preview
              </button>
              <a
                className="inline-flex h-11 items-center justify-center border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-bold text-[var(--ink)] no-underline"
                href={selectedRoute.path}
                target="_blank"
                rel="noreferrer"
              >
                Open page
              </a>
            </div>
          </aside>

          <div className="min-w-0 overflow-auto bg-[var(--surface-warm)] p-4">
            <div
              className="relative mx-auto overflow-hidden rounded-[58px] border-[12px] border-[#111318] bg-[#111318] shadow-[0_28px_70px_-48px_rgba(15,17,23,0.85)]"
              style={{
                width: frameSize.width + 24,
                height: frameSize.height + 24,
              }}
            >
              <div
                aria-label="Phone speaker"
                className="pointer-events-none absolute left-1/2 top-0 z-10 h-[28px] w-[122px] -translate-x-1/2 rounded-b-[20px] bg-[#111318]"
              >
                <span className="absolute left-1/2 top-[9px] h-[6px] w-[54px] -translate-x-1/2 rounded-full bg-white/18" />
              </div>
              {/* The sandbox is light containment for an internal same-origin preview, not a strong isolation boundary. */}
              <iframe
                key={frameSrc}
                title={`Phone preview for ${selectedRoute.label}`}
                className="block h-full w-full rounded-[44px] border-0 bg-white"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                src={frameSrc}
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
