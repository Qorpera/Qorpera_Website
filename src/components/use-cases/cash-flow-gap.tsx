"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface Scene {
  id: string;
  duration: number;
}

const SCENES: Scene[] = [
  { id: "title", duration: 7875 },
  { id: "the-forecast", duration: 9625 },
  { id: "the-signals", duration: 10500 },
  { id: "detection", duration: 10500 },
  { id: "action", duration: 9625 },
  { id: "close", duration: 7875 },
];
const TOTAL = SCENES.reduce((a, s) => a + s.duration, 0);

interface FadeProps {
  show: boolean;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

const Fade = ({ show, delay = 0, duration = 600, direction = "up", distance = 24, children, style = {} }: FadeProps) => {
  const [vis, setVis] = useState(false);
  useEffect(() => { if (show) { const t = setTimeout(() => setVis(true), delay * .5); return () => clearTimeout(t); } setVis(false); }, [show, delay]);
  const d = { up:[0,distance], down:[0,-distance], left:[distance,0], right:[-distance,0], none:[0,0] }[direction]||[0,0];
  return <div style={{ opacity:vis?1:0, transform:vis?"translate(0,0)":`translate(${d[0]}px,${d[1]}px)`, transition:`opacity ${duration * .5}ms cubic-bezier(.22,1,.36,1), transform ${duration * .5}ms cubic-bezier(.22,1,.36,1)`, ...style }}>{children}</div>;
};

export default function CashFlowGap() {
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const restartTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startAnimation = useCallback((fromElapsed: number = 0) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current); if (restartTimerRef.current) { clearTimeout(restartTimerRef.current); restartTimerRef.current = null; }
    setElapsed(fromElapsed);
    startRef.current = Date.now() - fromElapsed;
    const tick = () => {
      if (!startRef.current) return;
      const now = Date.now() - startRef.current;
      setElapsed(now);
      if (now < TOTAL) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        startRef.current = null;
        restartTimerRef.current = setTimeout(() => {
          startAnimation();
        }, 3000);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const goToScene = useCallback((index: number) => {
    let target = 0;
    for (let i = 0; i < index; i++) target += SCENES[i].duration;
    startAnimation(target);
  }, [startAnimation]);

  useEffect(() => {
    startAnimation();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
    };
  }, [startAnimation]);

  let acc = 0, currentScene = SCENES[SCENES.length - 1].id, currentSceneIndex = SCENES.length - 1;
  for (let i = 0; i < SCENES.length; i++) { if (elapsed < acc + SCENES[i].duration) { currentScene = SCENES[i].id; currentSceneIndex = i; break; } acc += SCENES[i].duration; }
  const show = (id: string) => currentScene === id;
  const progress = Math.min(elapsed / TOTAL, 1);

  return (
    <div style={{ width: "100%", minHeight: "85vh", background: "#0a0a1a", overflow: "hidden", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,500;9..40,700&family=JetBrains+Mono:wght@400;600&family=Space+Grotesk:wght@400;600;700&display=swap');
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(1.8)}}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}
      `}</style>
      <div style={{ position: "absolute", inset: 0, opacity: .02, backgroundImage: "linear-gradient(#ef4444 1px,transparent 1px),linear-gradient(90deg,#ef4444 1px,transparent 1px)", backgroundSize: "40px 40px" }} />

      <div style={{ width: "100%", maxWidth: 1080, padding: "0 40px", minHeight: 400, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>

        {/* Scene 1: Title */}
        {show("title") && (
          <div style={{ textAlign: "center" }}>
            <Fade show delay={200} duration={600}><div style={{ fontSize: 18, fontWeight: 600, letterSpacing: 3, color: "#ef4444", textTransform: "uppercase", marginBottom: 16, fontFamily: "'JetBrains Mono'" }}>Use Case — Finance</div></Fade>
            <Fade show delay={500} duration={800}><div style={{ fontSize: 60, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Space Grotesk'", marginBottom: 16, lineHeight: 1.2 }}>The Cash Flow Cliff</div></Fade>
            <Fade show delay={1000} duration={700}><div style={{ fontSize: 24, color: "#94a3b8", maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>Three major client payments due next month. Two clients are showing signs of delay. Payroll is in 12 days. The forecast doesn&apos;t reflect reality.</div></Fade>
            <Fade show delay={2200} duration={600}><div style={{ fontSize: 19, color: "#64748b", marginTop: 24, fontStyle: "italic" }}>Cash flow forecasts are only as good as<br/>the signals behind them.</div></Fade>
          </div>
        )}

        {/* Scene 2: The Forecast */}
        {show("the-forecast") && (
          <div style={{ display: "flex", alignItems: "center", gap: 50, width: "100%", padding: "0 60px" }}>
            <div style={{ flex: 1 }}>
              <Fade show delay={200} duration={600}><div style={{ fontSize: 15, fontWeight: 600, letterSpacing: 3, color: "#64748b", textTransform: "uppercase", marginBottom: 16, fontFamily: "'JetBrains Mono'" }}>Cash Flow Forecast</div></Fade>
              <Fade show delay={500} duration={500}>
                <div style={{ padding: "20px 22px", background: "#12122a", border: "1px solid #1e1e3a", borderRadius: 14, marginBottom: 12 }}>
                  <div style={{ fontSize: 13, color: "#22c55e", fontFamily: "'JetBrains Mono'", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10 }}>Expected Inflows</div>
                  {[
                    { client: "Client A", amount: "€45,000", due: "Due 15th" },
                    { client: "Client B", amount: "€32,000", due: "Due 20th" },
                    { client: "Client C", amount: "€28,000", due: "Due 25th" },
                  ].map((row, i) => (
                    <Fade key={i} show delay={700 + i * 250} duration={300}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: i < 2 ? "1px solid #1a1a2e" : "none" }}>
                        <span style={{ fontSize: 15, color: "#e2e8f0" }}>{row.client}</span>
                        <span style={{ fontSize: 15, color: "#22c55e", fontFamily: "'JetBrains Mono'", fontWeight: 600 }}>{row.amount}</span>
                        <span style={{ fontSize: 13, color: "#64748b", fontFamily: "'JetBrains Mono'" }}>{row.due}</span>
                      </div>
                    </Fade>
                  ))}
                  <Fade show delay={1500} duration={300}>
                    <div style={{ borderTop: "1px solid #2a2a4a", marginTop: 8, paddingTop: 8, display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 15, color: "#94a3b8", fontWeight: 600 }}>Total expected</span>
                      <span style={{ fontSize: 16, color: "#22c55e", fontWeight: 700, fontFamily: "'JetBrains Mono'" }}>&euro;105,000</span>
                    </div>
                  </Fade>
                </div>
              </Fade>
              <Fade show delay={1800} duration={500}>
                <div style={{ padding: "16px 22px", background: "#12122a", border: "1px solid #1e1e3a", borderRadius: 14 }}>
                  <div style={{ fontSize: 13, color: "#ef4444", fontFamily: "'JetBrains Mono'", textTransform: "uppercase", letterSpacing: 2, marginBottom: 10 }}>Outflows</div>
                  {[
                    { item: "Payroll", amount: "€68,000", due: "12th" },
                    { item: "Rent", amount: "€15,000", due: "1st" },
                    { item: "Suppliers", amount: "€34,000", due: "Various" },
                  ].map((row, i) => (
                    <Fade key={i} show delay={2000 + i * 200} duration={250}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 0", borderBottom: i < 2 ? "1px solid #1a1a2e" : "none" }}>
                        <span style={{ fontSize: 15, color: "#e2e8f0" }}>{row.item}</span>
                        <span style={{ fontSize: 15, color: "#ef4444", fontFamily: "'JetBrains Mono'" }}>{row.amount}</span>
                        <span style={{ fontSize: 13, color: "#64748b", fontFamily: "'JetBrains Mono'" }}>{row.due}</span>
                      </div>
                    </Fade>
                  ))}
                  <Fade show delay={2700} duration={300}>
                    <div style={{ borderTop: "1px solid #2a2a4a", marginTop: 8, paddingTop: 8, display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 15, color: "#94a3b8", fontWeight: 600 }}>Net forecast</span>
                      <span style={{ fontSize: 16, color: "#22c55e", fontWeight: 700, fontFamily: "'JetBrains Mono'" }}>+&euro;28,000</span>
                    </div>
                  </Fade>
                </div>
              </Fade>
            </div>
            <div style={{ flex: 1, paddingLeft: 20 }}>
              <Fade show delay={1400} duration={700}><div style={{ fontSize: 39, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Space Grotesk'", marginBottom: 12, lineHeight: 1.3 }}>The spreadsheet says you&apos;re fine.</div></Fade>
              <Fade show delay={2200} duration={600}><div style={{ fontSize: 21, color: "#94a3b8", lineHeight: 1.7 }}>The signals say otherwise.</div></Fade>
            </div>
          </div>
        )}

        {/* Scene 3: The Signals */}
        {show("the-signals") && (
          <div style={{ display: "flex", alignItems: "center", gap: 50, width: "100%", padding: "0 60px" }}>
            <div style={{ flex: 1 }}>
              <Fade show delay={200} duration={600}><div style={{ fontSize: 15, fontWeight: 600, letterSpacing: 3, color: "#64748b", textTransform: "uppercase", marginBottom: 16, fontFamily: "'JetBrains Mono'" }}>Warning Signals</div></Fade>
              {[
                { client: "Client A — €45K", signals: ["AR aging 45 days (was 30)", "Email: \"Can we discuss payment terms?\""], status: "AT RISK", color: "#f59e0b" },
                { client: "Client B — €32K", signals: ["Support tickets up 400%", "Meeting cancellations, no PO issued"], status: "HIGH RISK", color: "#ef4444" },
                { client: "Client C — €28K", signals: ["On track, no concerns"], status: "ON TRACK", color: "#22c55e" },
              ].map((c, i) => (
                <Fade key={i} show delay={400 + i * 600} duration={500}>
                  <div style={{ padding: "14px 18px", background: `${c.color}06`, border: `1px solid ${c.color}18`, borderRadius: 10, marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <span style={{ fontSize: 16, color: "#e2e8f0", fontWeight: 600 }}>{c.client}</span>
                      <span style={{ fontSize: 12, color: c.color, fontFamily: "'JetBrains Mono'", fontWeight: 600, padding: "2px 8px", background: `${c.color}10`, border: `1px solid ${c.color}25`, borderRadius: 4 }}>{c.status}</span>
                    </div>
                    {c.signals.map((s, j) => (
                      <div key={j} style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.5, paddingLeft: 12, borderLeft: `2px solid ${c.color}30` , marginBottom: j < c.signals.length - 1 ? 4 : 0 }}>{s}</div>
                    ))}
                  </div>
                </Fade>
              ))}
              <Fade show delay={2400} duration={400}>
                <div style={{ padding: "10px 16px", background: "#ef444408", border: "1px solid #ef444418", borderRadius: 10, marginTop: 8 }}>
                  <div style={{ fontSize: 14, color: "#ef4444", fontFamily: "'JetBrains Mono'" }}>Realistic inflow: &euro;28K (C only) to &euro;73K (A+C)</div>
                  <div style={{ fontSize: 14, color: "#ef4444", fontFamily: "'JetBrains Mono'", fontWeight: 700 }}>Payroll gap risk: up to &euro;40K</div>
                </div>
              </Fade>
            </div>
            <div style={{ flex: 1, paddingLeft: 20 }}>
              <Fade show delay={1000} duration={700}><div style={{ fontSize: 36, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Space Grotesk'", marginBottom: 12, lineHeight: 1.3 }}>Two of three payments are <span style={{ color: "#ef4444" }}>at risk.</span></div></Fade>
              <Fade show delay={1800} duration={600}><div style={{ fontSize: 21, color: "#94a3b8", lineHeight: 1.7 }}>The forecast assumes all three arrive on time.</div></Fade>
            </div>
          </div>
        )}

        {/* Scene 4: Detection */}
        {show("detection") && (
          <div style={{ textAlign: "center", width: "100%", padding: "0 50px" }}>
            <Fade show delay={200} duration={600}><div style={{ fontSize: 18, fontWeight: 600, letterSpacing: 3, color: "#ef4444", textTransform: "uppercase", marginBottom: 16, fontFamily: "'JetBrains Mono'" }}>Qorpera sees the cliff</div></Fade>
            <Fade show delay={600} duration={800}>
              <div style={{ maxWidth: 680, margin: "0 auto 24px", padding: "20px 28px", background: "#ef444408", border: "1px solid #ef444420", borderRadius: 14, textAlign: "left" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ef4444", animation: "pulse 2s infinite" }} />
                  <span style={{ fontSize: 20, fontWeight: 700, color: "#ef4444" }}>CASH FLOW RISK: 2 of 3 expected payments showing delay signals</span>
                </div>
                <div style={{ fontSize: 19, color: "#cbd5e1", lineHeight: 1.8 }}>
                  Client A: AR aging +50%, requesting term changes. Client B: engagement declining, no PO issued. If both delay: &euro;77K shortfall vs &euro;68K payroll due in 12 days. Gap: up to &euro;40K.
                </div>
              </div>
            </Fade>
            <Fade show delay={2200} duration={700}>
              <div style={{ display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap" }}>
                {[
                  { value: "€77K", label: "At-risk inflow", color: "#ef4444" },
                  { value: "€68K", label: "Payroll due", color: "#f59e0b" },
                  { value: "12d", label: "Until payroll", color: "#ef4444" },
                  { value: "€40K", label: "Potential gap", color: "#ef4444" },
                ].map((stat, i) => (
                  <Fade key={i} show delay={2400 + i * 300} duration={400}>
                    <div style={{ padding: "16px 24px", background: "#12122a", border: `1px solid ${stat.color}30`, borderRadius: 12, minWidth: 120, textAlign: "center" }}>
                      <div style={{ fontSize: 28, fontWeight: 700, color: stat.color, fontFamily: "'Space Grotesk'", marginBottom: 4 }}>{stat.value}</div>
                      <div style={{ fontSize: 15, color: "#64748b", fontFamily: "'JetBrains Mono'" }}>{stat.label}</div>
                    </div>
                  </Fade>
                ))}
              </div>
            </Fade>
          </div>
        )}

        {/* Scene 5: Action */}
        {show("action") && (
          <div style={{ textAlign: "center", width: "100%", padding: "0 50px" }}>
            <Fade show delay={200} duration={600}><div style={{ fontSize: 18, fontWeight: 600, letterSpacing: 3, color: "#ef4444", textTransform: "uppercase", marginBottom: 16, fontFamily: "'JetBrains Mono'" }}>Proposed Actions</div></Fade>
            <Fade show delay={600} duration={800}><div style={{ fontSize: 45, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Space Grotesk'", marginBottom: 28, lineHeight: 1.3 }}>12 days to close<br/><span style={{ color: "#ef4444" }}>a &euro;40K gap.</span></div></Fade>
            <Fade show delay={1400} duration={500}>
              <div style={{ maxWidth: 640, margin: "0 auto" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {[
                    { n: "1", text: "Contact Client A — offer early payment discount (2% net 10)", color: "#f59e0b" },
                    { n: "2", text: "Escalate Client B — no PO issued 20 days before due date", color: "#ef4444" },
                    { n: "3", text: "Arrange credit line standby for €40K gap", color: "#3b82f6" },
                    { n: "4", text: "Adjust forecast to reflect realistic payment timing", color: "#22c55e" },
                  ].map((a, i) => (
                    <Fade key={i} show delay={1600 + i * 400} duration={350} direction="left" distance={15}>
                      <div style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 16px", background: "#1a1a2e", border: "1px solid #2a2a4a", borderRadius: 10, textAlign: "left" }}>
                        <div style={{ width: 24, height: 24, borderRadius: 6, background: `${a.color}15`, border: `1px solid ${a.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: a.color, flexShrink: 0 }}>{a.n}</div>
                        <div style={{ fontSize: 18, color: "#cbd5e1", lineHeight: 1.4 }}>{a.text}</div>
                      </div>
                    </Fade>
                  ))}
                </div>
              </div>
            </Fade>
          </div>
        )}

        {/* Scene 6: Close */}
        {show("close") && (
          <div style={{ textAlign: "center" }}>
            <Fade show delay={200} duration={800}><div style={{ fontSize: 53, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Space Grotesk'", marginBottom: 16, lineHeight: 1.3 }}>Forecasts track what&apos;s expected.<br/><span style={{ color: "#ef4444" }}>Qorpera tracks what&apos;s likely.</span></div></Fade>
            <Fade show delay={1000} duration={700}><div style={{ fontSize: 24, color: "#94a3b8", maxWidth: 560, margin: "0 auto 28px", lineHeight: 1.7 }}>Every company trusts the forecast until payroll is due. Activity intelligence reads the signals behind the numbers — late emails, missing POs, shifting conversations — and flags the gap before it becomes a crisis.</div></Fade>
            <Fade show delay={2400} duration={600}><div style={{ fontSize: 18, color: "#64748b", fontFamily: "'JetBrains Mono'" }}>qorpera.com</div></Fade>
          </div>
        )}
      </div>

      <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 12, alignItems: "center", zIndex: 10 }}>
        {currentSceneIndex > 0 && (<button onClick={() => goToScene(currentSceneIndex - 1)} style={{ padding: "8px 20px", borderRadius: 8, background: "#1a1a2e", border: "1px solid #2a2a4a", color: "#94a3b8", fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>&larr; Back</button>)}
        {currentSceneIndex === SCENES.length - 1 ? (<a href="https://app.qorpera.com/register" style={{ display: "inline-block", padding: "8px 24px", borderRadius: 8, background: "linear-gradient(135deg, #ef4444, #dc2626)", color: "#fff", fontSize: 14, fontWeight: 600, fontFamily: "'DM Sans', sans-serif", textDecoration: "none" }}>Get Qorpera &rarr;</a>) : (<button onClick={() => goToScene(currentSceneIndex + 1)} style={{ padding: "8px 20px", borderRadius: 8, background: "linear-gradient(135deg, #ef4444, #dc2626)", color: "#fff", border: "none", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>Next &rarr;</button>)}
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: "#1a1a2e" }}><div style={{ height: "100%", background: "linear-gradient(90deg,#ef4444,#dc2626)", width: `${progress * 100}%`, transition: "width 0.1s linear" }} /></div>
      <div style={{ position: "absolute", top: 16, right: 20, fontSize: 14, color: "#2a2a4a", fontFamily: "'JetBrains Mono'", letterSpacing: 1, textTransform: "uppercase" }}>{currentScene} - {Math.ceil((TOTAL - elapsed) / 1000)}s</div>
    </div>
  );
}
