"use client";

import { useEffect, useRef, useCallback } from "react";

interface TurnstileProps {
  onToken: (token: string) => void;
  onExpire?: () => void;
  /** Reset counter — increment to force a new challenge */
  resetKey?: number;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        opts: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          theme?: "light" | "dark" | "auto";
          size?: "normal" | "compact" | "invisible";
        }
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

export function Turnstile({ onToken, onExpire, resetKey = 0 }: TurnstileProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const scriptLoadedRef = useRef(false);

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

  const renderWidget = useCallback(() => {
    if (!containerRef.current || !window.turnstile || !siteKey) return;

    // Remove previous widget if exists
    if (widgetIdRef.current !== null) {
      try { window.turnstile.remove(widgetIdRef.current); } catch {}
      widgetIdRef.current = null;
    }

    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      callback: onToken,
      "expired-callback": onExpire,
      theme: "light",
      size: "normal",
    });
  }, [siteKey, onToken, onExpire]);

  // Load the Turnstile script once
  useEffect(() => {
    if (scriptLoadedRef.current || typeof window === "undefined") return;

    const existing = document.querySelector(
      'script[src*="challenges.cloudflare.com/turnstile"]'
    );
    if (existing) {
      scriptLoadedRef.current = true;
      // Script already loaded, render immediately if turnstile is ready
      if (window.turnstile) renderWidget();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.onload = () => {
      scriptLoadedRef.current = true;
      renderWidget();
    };
    document.head.appendChild(script);
  }, [renderWidget]);

  // Re-render on resetKey change (e.g., after a failed submission)
  useEffect(() => {
    if (scriptLoadedRef.current && window.turnstile) {
      renderWidget();
    }
  }, [resetKey, renderWidget]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (widgetIdRef.current !== null && window.turnstile) {
        try { window.turnstile.remove(widgetIdRef.current); } catch {}
      }
    };
  }, []);

  return <div ref={containerRef} className="flex justify-center my-3" />;
}
