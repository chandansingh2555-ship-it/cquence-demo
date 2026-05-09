import { useState, useEffect } from "react";

const C = {
  bg: "#fafaf7", surface: "#ffffff", card: "#ffffff",
  border: "#e6e3dc", borderDark: "#d4cfc4",
  ink: "#1a1810", inkMid: "#4a4438", inkLight: "#8a8276",
  brand: "#1a3a5c", brandLight: "#e8eef5",
  accent: "#c4411a", accentLight: "#fdf0ec",
  green: "#2a7a4a", greenLight: "#e6f2ec",
  amber: "#a06a10", amberLight: "#faf0d8",
  red: "#a02828", redLight: "#fae6e6",
  purple: "#5a3a8a", purpleLight: "#efe8f5",
};

const TABS = [
  { id: "intro", label: "Welcome", icon: "01" },
  { id: "arch", label: "How It Fits", icon: "02" },
  { id: "credential", label: "Credential Guardian", icon: "03" },
  { id: "fill", label: "FillMaster", icon: "04" },
  { id: "checkin", label: "CheckIn Shield", icon: "05" },
  { id: "roi", label: "ROI Calculator", icon: "06" },
  { id: "next", label: "Next Steps", icon: "07" },
];

// ── PRIMITIVES ────────────────────────────────────────────────────────────────

function Tag({ color, bg, children, size }) {
  return (
    <span style={{
      background: bg || color + "15",
      border: "1px solid " + color + "30",
      color, padding: "3px 10px", borderRadius: 4,
      fontSize: size || 11, fontFamily: "monospace", fontWeight: 700,
      letterSpacing: "0.04em", whiteSpace: "nowrap",
    }}>{children}</span>
  );
}

function Card({ children, accent }) {
  return (
    <div style={{
      background: C.card, border: "1px solid " + C.border,
      borderLeft: accent ? "3px solid " + accent : "1px solid " + C.border,
      borderRadius: 10, padding: "20px 24px", marginBottom: 14,
    }}>{children}</div>
  );
}

function Button({ onClick, primary, color, children, size }) {
  const c = color || C.brand;
  return (
    <button onClick={onClick} style={{
      padding: size === "lg" ? "12px 24px" : "8px 16px",
      background: primary ? c : "transparent",
      border: "1px solid " + (primary ? c : C.borderDark),
      color: primary ? "#fff" : c,
      borderRadius: 6, cursor: "pointer",
      fontSize: size === "lg" ? 14 : 12,
      fontWeight: 600, fontFamily: "inherit",
      transition: "all 0.15s",
    }}>{children}</button>
  );
}

// ── INTRO TAB ────────────────────────────────────────────────────────────────

function IntroTab({ goNext }) {
  return (
    <div>
      <Card>
        <Tag color={C.accent}>FOR UK HEALTHCARE STAFFING AGENCIES</Tag>
        <h1 style={{ margin: "16px 0 12px", fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", color: C.ink, lineHeight: 1.25 }}>
          See how your operation runs after the AI workflows are in place.
        </h1>
        <p style={{ margin: 0, fontSize: 15, color: C.inkMid, lineHeight: 1.7 }}>
          This is an interactive demonstration of the system C-Quence builds for
          UK healthcare staffing agencies. You will walk through three live workflows
          exactly as they would operate in your business — credential monitoring,
          shift fill orchestration, and pre-shift attendance management.
        </p>
        <p style={{ margin: "12px 0 0", fontSize: 15, color: C.inkMid, lineHeight: 1.7 }}>
          At the end you will calculate the financial impact on your specific operation.
          The whole demo takes about 6 minutes.
        </p>
      </Card>

      <Card accent={C.brand}>
        <div style={{ color: C.brand, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 12 }}>WHAT YOU WILL SEE</div>
        {[
          ["How the system sits on top of your existing ATS — no migration, no disruption", C.brand],
          ["Credential Guardian — automated NMC, DBS, and training expiry monitoring", C.green],
          ["FillMaster — your most urgent shift filled automatically in under 20 minutes", C.amber],
          ["CheckIn Shield — first-shift no-shows caught 48 hours before they happen", C.purple],
          ["ROI calculator using your real shift volume and team size", C.accent],
        ].map(([txt, color], i) => (
          <div key={i} style={{ display: "flex", gap: 12, padding: "8px 0", alignItems: "flex-start", borderBottom: i < 4 ? "1px solid " + C.border : "none" }}>
            <div style={{
              width: 22, height: 22, borderRadius: "50%",
              background: color + "15", border: "1px solid " + color + "30",
              color, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 700, flexShrink: 0,
            }}>{i + 1}</div>
            <div style={{ color: C.inkMid, fontSize: 13, lineHeight: 1.6, paddingTop: 2 }}>{txt}</div>
          </div>
        ))}
      </Card>

      <Card>
        <p style={{ margin: 0, fontSize: 13, color: C.inkLight, fontStyle: "italic", lineHeight: 1.7 }}>
          The demo uses anonymised illustrative data. The system is configured to your
          specific ATS, worker base, and operational rules during build.
        </p>
      </Card>

      <div style={{ textAlign: "right", marginTop: 20 }}>
        <Button onClick={goNext} primary size="lg">Begin demo →</Button>
      </div>
    </div>
  );
}

// ── ARCHITECTURE TAB ──────────────────────────────────────────────────────────

function ArchTab({ goNext }) {
  return (
    <div>
      <Card>
        <Tag color={C.brand}>ARCHITECTURE OVERVIEW</Tag>
        <h2 style={{ margin: "12px 0 10px", fontSize: 22, fontWeight: 700, color: C.ink, lineHeight: 1.3 }}>
          The system sits on top of what you already use.
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: C.inkMid, lineHeight: 1.7 }}>
          You do not migrate your ATS. You do not retrain your team. The AI middleware
          reads from your existing system, runs the automation, and writes back to it.
          Your coordinators see the same dashboard they always did — with less to do.
        </p>
      </Card>

      <Card>
        <div style={{ position: "relative", padding: "20px 0" }}>

          {/* Layer: Your Existing ATS */}
          <div style={{
            background: C.brandLight, border: "1px solid " + C.brand + "40",
            borderRadius: 8, padding: "14px 18px", marginBottom: 24,
          }}>
            <Tag color={C.brand} size={10}>YOUR EXISTING SYSTEM</Tag>
            <div style={{ marginTop: 8, fontSize: 14, color: C.brand, fontWeight: 700 }}>
              Your ATS (JobAdder, Bullhorn, Access Group, or spreadsheets)
            </div>
            <div style={{ marginTop: 4, fontSize: 12, color: C.inkMid }}>
              Worker records · Shift requests · Bookings · Credentials data
            </div>
          </div>

          {/* Connection lines */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              <div style={{ width: 1, height: 12, background: C.borderDark }} />
              <div style={{ fontSize: 10, color: C.inkLight, fontFamily: "monospace" }}>read + write</div>
              <div style={{ width: 1, height: 12, background: C.borderDark }} />
            </div>
          </div>

          {/* Layer: C-Quence Middleware */}
          <div style={{
            background: C.accentLight, border: "2px solid " + C.accent,
            borderRadius: 8, padding: "16px 20px", marginBottom: 24,
          }}>
            <Tag color={C.accent} size={10}>C-QUENCE AI MIDDLEWARE</Tag>
            <div style={{ marginTop: 10, fontSize: 14, color: C.accent, fontWeight: 700 }}>
              Three AI agents running 24/7 on your operational data
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 12 }}>
              {[
                ["Credential Guardian", "Compliance monitoring", C.green],
                ["FillMaster", "Shift orchestration", C.amber],
                ["CheckIn Shield", "Attendance risk", C.purple],
              ].map(([name, role, c]) => (
                <div key={name} style={{
                  background: "#fff", border: "1px solid " + c + "40",
                  borderRadius: 6, padding: "10px 12px",
                }}>
                  <div style={{ color: c, fontSize: 12, fontWeight: 700, marginBottom: 3 }}>{name}</div>
                  <div style={{ color: C.inkLight, fontSize: 11 }}>{role}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Connection lines */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              <div style={{ width: 1, height: 12, background: C.borderDark }} />
              <div style={{ fontSize: 10, color: C.inkLight, fontFamily: "monospace" }}>communications + dashboards</div>
              <div style={{ width: 1, height: 12, background: C.borderDark }} />
            </div>
          </div>

          {/* Layer: Worker / Coordinator */}
          <div style={{
            background: C.greenLight, border: "1px solid " + C.green + "40",
            borderRadius: 8, padding: "14px 18px",
          }}>
            <Tag color={C.green} size={10}>YOUR PEOPLE</Tag>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 10 }}>
              <div>
                <div style={{ color: C.green, fontSize: 13, fontWeight: 700, marginBottom: 3 }}>Workers</div>
                <div style={{ color: C.inkMid, fontSize: 12 }}>Receive SMS, WhatsApp, email — respond on their phone</div>
              </div>
              <div>
                <div style={{ color: C.green, fontSize: 13, fontWeight: 700, marginBottom: 3 }}>Coordinators</div>
                <div style={{ color: C.inkMid, fontSize: 12 }}>Review escalations and approve safety-critical actions</div>
              </div>
            </div>
          </div>

        </div>
      </Card>

      <Card accent={C.green}>
        <div style={{ color: C.green, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 10 }}>WHAT THIS MEANS FOR YOU</div>
        {[
          "Your ATS stays exactly where it is. We do not touch it beyond reading and writing data through its API.",
          "All data stays in UK/EU jurisdiction — Supabase EU, Cloudflare R2 EU, Twilio UK numbers.",
          "Audit trail is immutable and retained for 7 years to satisfy CQC Regulation 17 requirements.",
          "Your coordinators retain full control. The AI flags, the human decides on anything safety-critical.",
        ].map((txt, i) => (
          <div key={i} style={{ display: "flex", gap: 10, padding: "6px 0", alignItems: "flex-start" }}>
            <div style={{ width: 4, height: 4, borderRadius: "50%", background: C.green, marginTop: 9, flexShrink: 0 }} />
            <div style={{ color: C.inkMid, fontSize: 13, lineHeight: 1.7 }}>{txt}</div>
          </div>
        ))}
      </Card>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
        <span></span>
        <Button onClick={goNext} primary size="lg">See Credential Guardian →</Button>
      </div>
    </div>
  );
}

// ── CREDENTIAL GUARDIAN TAB ──────────────────────────────────────────────────

function CredentialTab({ goNext }) {
  const workers = [
    { name: "Sarah Mitchell", role: "RGN — Band 5", credential: "NMC PIN", expiry: "12 days", risk: "RED", action: "Coordinator alert" },
    { name: "James Adeola", role: "HCA", credential: "DBS Enhanced", expiry: "23 days", risk: "AMBER", action: "Nudge sent" },
    { name: "Priya Kapoor", role: "RGN — Band 6", credential: "Mandatory Training", expiry: "67 days", risk: "YELLOW", action: "Nudge sent" },
    { name: "David Okonkwo", role: "HCA", credential: "NMC PIN", expiry: "0 days", risk: "BLOCK", action: "Awaiting approval" },
    { name: "Aisha Rahman", role: "RGN — Band 5", credential: "Right to Work", expiry: "112 days", risk: "GREEN", action: "Compliant" },
  ];

  const riskColors = { RED: C.red, AMBER: C.amber, YELLOW: C.amber, GREEN: C.green, BLOCK: C.red };

  return (
    <div>
      <Card>
        <Tag color={C.green}>WORKFLOW 1 — CREDENTIAL GUARDIAN</Tag>
        <h2 style={{ margin: "12px 0 10px", fontSize: 22, fontWeight: 700, color: C.ink, lineHeight: 1.3 }}>
          Every credential. Every worker. Watched continuously.
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: C.inkMid, lineHeight: 1.7 }}>
          Every night, the system scans your worker records for credential expiry —
          NMC pins, DBS certificates, Right to Work documents, mandatory training.
          It nudges workers before things lapse. It raises a coordinator alert when
          something needs attention. And it never blocks a worker without your approval.
        </p>
      </Card>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ color: C.ink, fontSize: 14, fontWeight: 700 }}>Live Compliance Dashboard</div>
          <Tag color={C.green} size={10}>247 WORKERS · 5 SHOWN</Tag>
        </div>
        <div style={{ background: "#f8f6f1", border: "1px solid " + C.border, borderRadius: 6, overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 0.8fr 0.8fr 1fr", padding: "10px 14px", background: "#ede9df", fontSize: 10, fontWeight: 700, color: C.inkMid, fontFamily: "monospace", letterSpacing: "0.05em" }}>
            <div>WORKER</div><div>ROLE</div><div>CREDENTIAL</div><div>EXPIRES</div><div>RISK</div><div>STATUS</div>
          </div>
          {workers.map((w, i) => (
            <div key={i} style={{
              display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 0.8fr 0.8fr 1fr",
              padding: "12px 14px", fontSize: 12, color: C.ink,
              borderTop: "1px solid " + C.border,
              background: i % 2 === 0 ? "transparent" : "#fdfcf8",
              alignItems: "center",
            }}>
              <div style={{ fontWeight: 600 }}>{w.name}</div>
              <div style={{ color: C.inkMid }}>{w.role}</div>
              <div style={{ color: C.inkMid, fontSize: 11 }}>{w.credential}</div>
              <div style={{ color: C.inkMid, fontFamily: "monospace", fontSize: 11 }}>{w.expiry}</div>
              <div>
                <span style={{
                  background: riskColors[w.risk] + "15",
                  color: riskColors[w.risk],
                  border: "1px solid " + riskColors[w.risk] + "30",
                  padding: "2px 7px", borderRadius: 3,
                  fontSize: 10, fontWeight: 700, fontFamily: "monospace",
                }}>{w.risk}</span>
              </div>
              <div style={{ fontSize: 11, color: C.inkLight }}>{w.action}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card accent={C.red}>
        <div style={{ color: C.red, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 10 }}>HUMAN-IN-LOOP MOMENT</div>
        <div style={{ background: C.redLight, border: "1px solid " + C.red + "30", borderRadius: 6, padding: 14 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: C.red, color: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 14, fontWeight: 700, flexShrink: 0,
            }}>!</div>
            <div style={{ flex: 1 }}>
              <div style={{ color: C.red, fontSize: 13, fontWeight: 700, marginBottom: 4 }}>David Okonkwo — NMC PIN expired today</div>
              <div style={{ color: C.inkMid, fontSize: 12, lineHeight: 1.6, marginBottom: 12 }}>
                The system is asking for your approval before blocking this worker from shift allocation.
                David has been nudged at 90, 30, and 7 days. Last nudge: 6 hours ago, no response.
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Button color={C.red} primary>Approve block</Button>
                <Button color={C.brand}>Override (contact worker)</Button>
                <Button color={C.inkLight}>Escalate to manager</Button>
              </div>
            </div>
          </div>
        </div>
        <div style={{ color: C.inkLight, fontSize: 11, marginTop: 10, fontStyle: "italic" }}>
          Every decision is logged with your name, timestamp, and reason. CQC inspectors see the full chain.
        </div>
      </Card>

      <Card>
        <div style={{ color: C.green, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 12 }}>WHAT REPLACES YOUR CURRENT PROCESS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ background: "#f8f6f1", border: "1px solid " + C.border, borderRadius: 6, padding: 14 }}>
            <div style={{ color: C.red, fontSize: 11, fontWeight: 700, marginBottom: 8 }}>BEFORE — TODAY</div>
            <div style={{ color: C.inkMid, fontSize: 12, lineHeight: 1.7 }}>
              Spreadsheet that goes out of date. Coordinator manually checks expiry weekly.
              Worker arrives at trust with expired credential. Discovered too late.
              CQC fine exposure starts at six figures.
            </div>
          </div>
          <div style={{ background: C.greenLight, border: "1px solid " + C.green + "40", borderRadius: 6, padding: 14 }}>
            <div style={{ color: C.green, fontSize: 11, fontWeight: 700, marginBottom: 8 }}>AFTER — WITH C-QUENCE</div>
            <div style={{ color: C.inkMid, fontSize: 12, lineHeight: 1.7 }}>
              Continuous nightly scan. Workers nudged automatically. Coordinator only
              involved on flagged cases. No worker ever placed on shift with expired credential.
              Full audit trail for inspections.
            </div>
          </div>
        </div>
      </Card>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
        <span></span>
        <Button onClick={goNext} primary size="lg">See FillMaster →</Button>
      </div>
    </div>
  );
}

// ── FILLMASTER TAB ────────────────────────────────────────────────────────────

function FillMasterTab({ goNext }) {
  const [stage, setStage] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  const stages = [
    { time: "T+0", action: "Shift request received from your ATS", actor: "System" },
    { time: "T+0:08", action: "Top 5 candidates identified, ranked by fit", actor: "Matching engine" },
    { time: "T+0:12", action: "SMS sent to worker 1 — Sarah Mitchell", actor: "FillMaster" },
    { time: "T+8:00", action: "No response — SMS sent to worker 2 — James Adeola", actor: "FillMaster" },
    { time: "T+12:30", action: "James replies YES via SMS", actor: "Worker" },
    { time: "T+12:32", action: "ATS booking created. Trust notified. Sarah's offer cancelled.", actor: "System" },
  ];

  useEffect(() => {
    if (stage < stages.length - 1 && !confirmed) {
      const timer = setTimeout(() => setStage(s => s + 1), 1400);
      return () => clearTimeout(timer);
    }
    if (stage === stages.length - 1) setConfirmed(true);
  }, [stage, confirmed]);

  return (
    <div>
      <Card>
        <Tag color={C.amber}>WORKFLOW 2 — FILLMASTER</Tag>
        <h2 style={{ margin: "12px 0 10px", fontSize: 22, fontWeight: 700, color: C.ink, lineHeight: 1.3 }}>
          The shift fill that took 40 minutes now takes 12.
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: C.inkMid, lineHeight: 1.7 }}>
          A trust calls. A shift comes in. Right now your coordinator opens WhatsApp
          and starts messaging people manually. With FillMaster, the system identifies
          your top five eligible workers, broadcasts the shift in a tiered sequence, and
          updates your ATS automatically the moment someone confirms.
        </p>
      </Card>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ color: C.ink, fontSize: 14, fontWeight: 700 }}>Live Shift Fill Sequence</div>
          <Tag color={C.amber} size={10}>RGN — ROYAL FREE — TONIGHT 19:00</Tag>
        </div>

        <div style={{ background: "#f8f6f1", border: "1px solid " + C.border, borderRadius: 6, padding: 16 }}>
          {stages.map((s, i) => (
            <div key={i} style={{
              display: "flex", gap: 12, padding: "10px 0",
              opacity: i <= stage ? 1 : 0.25,
              transition: "opacity 0.3s",
              borderBottom: i < stages.length - 1 ? "1px solid " + C.border : "none",
            }}>
              <div style={{
                background: i <= stage ? (i === stages.length - 1 ? C.green : C.amber) : C.inkLight,
                color: "#fff", padding: "3px 10px", borderRadius: 3,
                fontSize: 10, fontFamily: "monospace", fontWeight: 700,
                minWidth: 60, textAlign: "center", height: "fit-content",
              }}>{s.time}</div>
              <div style={{ flex: 1 }}>
                <div style={{ color: C.ink, fontSize: 13, fontWeight: i <= stage ? 600 : 400, marginBottom: 2 }}>{s.action}</div>
                <div style={{ color: C.inkLight, fontSize: 11 }}>{s.actor}</div>
              </div>
              {i <= stage && (
                <div style={{
                  width: 18, height: 18, borderRadius: "50%",
                  background: i === stages.length - 1 ? C.green : C.amber,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <div style={{ color: "#fff", fontSize: 10, fontWeight: 700 }}>✓</div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 14, display: "flex", gap: 8 }}>
          <Button onClick={() => { setStage(0); setConfirmed(false); setTimeout(() => setStage(0), 100); }} color={C.amber}>Replay sequence</Button>
        </div>
      </Card>

      <Card accent={C.amber}>
        <div style={{ color: C.amber, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 10 }}>WORKER'S VIEW — WHAT JAMES RECEIVED</div>
        <div style={{ background: "#f0f4f8", border: "1px solid " + C.borderDark, borderRadius: 8, padding: 14, maxWidth: 380 }}>
          <div style={{ background: "#dcf8c6", padding: "10px 12px", borderRadius: 8, fontSize: 13, color: "#1a1810", lineHeight: 1.5 }}>
            Hi James, shift available at Royal Free NHS Trust tonight 19:00–07:00 — Band 5 RGN, Ward 4 Medical.
            Reply <strong>YES</strong> to accept or <strong>NO</strong> to decline. Ref: SF-7741
          </div>
          <div style={{ fontSize: 10, color: C.inkLight, textAlign: "right", marginTop: 4 }}>delivered · 12:30</div>
          <div style={{ background: "#fff", padding: "10px 12px", borderRadius: 8, fontSize: 13, color: "#1a1810", marginTop: 8, marginLeft: 80 }}>
            YES
          </div>
          <div style={{ fontSize: 10, color: C.inkLight, textAlign: "right", marginTop: 4 }}>read · 12:32</div>
        </div>
        <div style={{ color: C.inkLight, fontSize: 11, marginTop: 10, fontStyle: "italic" }}>
          Two messages, one tap. Worker confirms in seconds — no app, no portal, no friction.
        </div>
      </Card>

      <Card>
        <div style={{ color: C.amber, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 12 }}>WHAT REPLACES YOUR CURRENT PROCESS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ background: "#f8f6f1", border: "1px solid " + C.border, borderRadius: 6, padding: 14 }}>
            <div style={{ color: C.red, fontSize: 11, fontWeight: 700, marginBottom: 8 }}>BEFORE — TODAY</div>
            <div style={{ color: C.inkMid, fontSize: 12, lineHeight: 1.7 }}>
              Coordinator on WhatsApp, manually messaging 10 workers. Waiting for replies.
              Chasing up. Updating ATS by hand. 30–45 minutes per shift on average.
              Some shifts go unfilled.
            </div>
          </div>
          <div style={{ background: "#fdf6e8", border: "1px solid " + C.amber + "40", borderRadius: 6, padding: 14 }}>
            <div style={{ color: C.amber, fontSize: 11, fontWeight: 700, marginBottom: 8 }}>AFTER — WITH C-QUENCE</div>
            <div style={{ color: C.inkMid, fontSize: 12, lineHeight: 1.7 }}>
              System matches, broadcasts, confirms, updates ATS. Coordinator notified
              when filled. Average fill time under 20 minutes. Coordinator focuses on
              relationships, not chase work.
            </div>
          </div>
        </div>
      </Card>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
        <span></span>
        <Button onClick={goNext} primary size="lg">See CheckIn Shield →</Button>
      </div>
    </div>
  );
}

// ── CHECKIN SHIELD TAB ────────────────────────────────────────────────────────

function CheckInTab({ goNext }) {
  const messages = [
    { from: "system", text: "Hi Aisha, you're booked for tomorrow's shift at Royal Free NHS Trust 07:00–19:30 — Band 5 RGN. Still good to attend? Reply YES, NO, or MAYBE.", time: "T-48h" },
    { from: "worker", text: "I'll try", time: "T-47h" },
    { from: "system_inner", text: "Sentiment classifier flagged AMBER. Ambiguous response.", time: "" },
    { from: "system", text: "Thanks Aisha. Just to confirm — are you definitely able to attend? YES or NO.", time: "T-47h" },
    { from: "worker", text: "Sorry, I'm not feeling great. I don't think I can make it.", time: "T-46h" },
    { from: "system_inner", text: "Classified as RED. CheckIn Shield triggers FillMaster shadow. Backup worker pre-positioned.", time: "" },
    { from: "coord", text: "Coordinator notified: Aisha unavailable. James Adeola pre-positioned as backup. Trust unaffected.", time: "T-46h" },
  ];

  return (
    <div>
      <Card>
        <Tag color={C.purple}>WORKFLOW 3 — CHECKIN SHIELD</Tag>
        <h2 style={{ margin: "12px 0 10px", fontSize: 22, fontWeight: 700, color: C.ink, lineHeight: 1.3 }}>
          The 6am call from the ward never happens.
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: C.inkMid, lineHeight: 1.7 }}>
          48 hours before every shift, the worker gets a check-in message. The AI
          reads their reply — not just the text, but the sentiment. If they say
          something ambiguous, the system asks for clarification. If they cannot
          attend, a backup is positioned silently and your coordinator is alerted —
          all before the trust even knows there was a problem.
        </p>
      </Card>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ color: C.ink, fontSize: 14, fontWeight: 700 }}>Live Conversation — Aisha Rahman</div>
          <Tag color={C.purple} size={10}>SENTIMENT MONITORED</Tag>
        </div>

        <div style={{ background: "#f0f4f8", borderRadius: 8, padding: 16, border: "1px solid " + C.borderDark }}>
          {messages.map((m, i) => {
            if (m.from === "system_inner") {
              return (
                <div key={i} style={{
                  background: C.purpleLight, border: "1px dashed " + C.purple + "60",
                  borderRadius: 6, padding: "8px 12px", margin: "8px 0",
                  fontSize: 11, color: C.purple, fontFamily: "monospace", textAlign: "center",
                }}>↳ {m.text}</div>
              );
            }
            if (m.from === "coord") {
              return (
                <div key={i} style={{
                  background: C.amberLight, border: "1px solid " + C.amber + "40",
                  borderRadius: 6, padding: "10px 12px", margin: "10px 0",
                  fontSize: 12, color: C.amber, fontWeight: 600,
                }}>
                  <div style={{ fontSize: 10, fontFamily: "monospace", marginBottom: 3, opacity: 0.8 }}>SYSTEM ACTION · {m.time}</div>
                  {m.text}
                </div>
              );
            }
            const isWorker = m.from === "worker";
            return (
              <div key={i} style={{ display: "flex", justifyContent: isWorker ? "flex-end" : "flex-start", marginBottom: 8 }}>
                <div style={{ maxWidth: "75%" }}>
                  <div style={{
                    background: isWorker ? "#dcf8c6" : "#fff",
                    border: "1px solid " + (isWorker ? "#bce5a0" : C.borderDark),
                    padding: "10px 12px", borderRadius: 8,
                    fontSize: 13, color: C.ink, lineHeight: 1.5,
                  }}>{m.text}</div>
                  <div style={{ fontSize: 10, color: C.inkLight, textAlign: isWorker ? "right" : "left", marginTop: 3, fontFamily: "monospace" }}>
                    {m.time}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card accent={C.purple}>
        <div style={{ color: C.purple, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 12 }}>RISK SCORING IN ACTION</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            ["GREEN", "Confirmed attending", C.green, "No action. Logged."],
            ["AMBER", "Ambiguous or uncertain", C.amber, "Follow-up sent. Coordinator notified. Backup ready."],
            ["RED", "Cannot attend or distress signal", C.red, "Backup positioned. Coordinator alerted. No penalty for worker."],
          ].map(([level, desc, c, action]) => (
            <div key={level} style={{
              background: c + "10", border: "1px solid " + c + "30",
              borderRadius: 6, padding: 14,
            }}>
              <div style={{
                color: c, fontSize: 11, fontFamily: "monospace", fontWeight: 700,
                marginBottom: 6,
              }}>{level}</div>
              <div style={{ color: C.ink, fontSize: 12, fontWeight: 600, marginBottom: 8 }}>{desc}</div>
              <div style={{ color: C.inkMid, fontSize: 11, lineHeight: 1.6 }}>{action}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div style={{ color: C.purple, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 12 }}>WHAT REPLACES YOUR CURRENT PROCESS</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ background: "#f8f6f1", border: "1px solid " + C.border, borderRadius: 6, padding: 14 }}>
            <div style={{ color: C.red, fontSize: 11, fontWeight: 700, marginBottom: 8 }}>BEFORE — TODAY</div>
            <div style={{ color: C.inkMid, fontSize: 12, lineHeight: 1.7 }}>
              Worker confirms shift. Worker doesn't show up. Trust calls at 6am.
              Coordinator scrambles to find a replacement at the worst possible time.
              Trust loses confidence. Future shifts at risk.
            </div>
          </div>
          <div style={{ background: C.purpleLight, border: "1px solid " + C.purple + "40", borderRadius: 6, padding: 14 }}>
            <div style={{ color: C.purple, fontSize: 11, fontWeight: 700, marginBottom: 8 }}>AFTER — WITH C-QUENCE</div>
            <div style={{ color: C.inkMid, fontSize: 12, lineHeight: 1.7 }}>
              Risk spotted 46 hours in advance. Backup quietly in place.
              Trust never knows there was an issue. Your fill rate goes up.
              Your reputation with trusts goes up with it.
            </div>
          </div>
        </div>
      </Card>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
        <span></span>
        <Button onClick={goNext} primary size="lg">Calculate your ROI →</Button>
      </div>
    </div>
  );
}

// ── ROI TAB ────────────────────────────────────────────────────────────────────

function ROITab({ goNext }) {
  const [staff, setStaff] = useState(30);
  const [shiftsPerWeek, setShiftsPerWeek] = useState(200);
  const [unfilledRate, setUnfilledRate] = useState(15);
  const [avgShiftMargin, setAvgShiftMargin] = useState(35);
  const [coordinators, setCoordinators] = useState(3);

  const unfilledShifts = Math.round((shiftsPerWeek * 4.33) * (unfilledRate / 100));
  const newUnfilledRate = Math.max(2, unfilledRate - 8);
  const newUnfilledShifts = Math.round((shiftsPerWeek * 4.33) * (newUnfilledRate / 100));
  const recoveredShifts = unfilledShifts - newUnfilledShifts;
  const recoveredRevenue = recoveredShifts * avgShiftMargin * 12;

  const coordHoursSaved = coordinators * 30 * 4.33;
  const coordValue = coordHoursSaved * 25 * 12;

  const driftRate = 0.025;
  const driftRevenue = shiftsPerWeek * 52 * avgShiftMargin * driftRate;

  const totalAnnualValue = recoveredRevenue + coordValue;
  const investmentY1 = 22500;
  const paybackMonths = (investmentY1 / (totalAnnualValue / 12)).toFixed(1);
  const y1Roi = ((totalAnnualValue - investmentY1) / investmentY1 * 100).toFixed(0);

  const Slider = ({ label, value, onChange, min, max, step, suffix }) => (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ color: C.inkMid, fontSize: 12 }}>{label}</span>
        <span style={{ color: C.brand, fontSize: 13, fontWeight: 700, fontFamily: "monospace" }}>{value}{suffix}</span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: "100%", accentColor: C.brand }}
      />
    </div>
  );

  return (
    <div>
      <Card>
        <Tag color={C.brand}>ROI CALCULATOR</Tag>
        <h2 style={{ margin: "12px 0 10px", fontSize: 22, fontWeight: 700, color: C.ink, lineHeight: 1.3 }}>
          Adjust the sliders to your numbers.
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: C.inkMid, lineHeight: 1.7 }}>
          Estimates only — your actual numbers will be mapped precisely on your
          AI Opportunity Audit call. The maths below is conservative.
        </p>
      </Card>

      <Card>
        <div style={{ color: C.brand, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 16 }}>YOUR OPERATION</div>
        <Slider label="Internal staff (coordinators, ops, admin)" value={staff} onChange={setStaff} min={10} max={80} step={1} suffix=" people" />
        <Slider label="Shifts placed per week" value={shiftsPerWeek} onChange={setShiftsPerWeek} min={50} max={1000} step={10} suffix=" shifts" />
        <Slider label="Current unfilled rate" value={unfilledRate} onChange={setUnfilledRate} min={5} max={35} step={1} suffix="%" />
        <Slider label="Average margin per shift filled" value={avgShiftMargin} onChange={setAvgShiftMargin} min={15} max={80} step={1} suffix=" GBP" />
        <Slider label="Active shift-fill coordinators" value={coordinators} onChange={setCoordinators} min={1} max={10} step={1} suffix="" />
      </Card>

      <Card accent={C.green}>
        <div style={{ color: C.green, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 16 }}>YOUR ANNUAL VALUE</div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
          <div style={{ background: C.greenLight, border: "1px solid " + C.green + "40", borderRadius: 6, padding: 14 }}>
            <div style={{ color: C.inkMid, fontSize: 11, marginBottom: 4 }}>Recovered shift revenue</div>
            <div style={{ color: C.green, fontSize: 22, fontWeight: 800, fontFamily: "monospace" }}>£{recoveredRevenue.toLocaleString()}</div>
            <div style={{ color: C.inkLight, fontSize: 10, marginTop: 4 }}>{recoveredShifts} more shifts filled per month</div>
          </div>
          <div style={{ background: C.brandLight, border: "1px solid " + C.brand + "40", borderRadius: 6, padding: 14 }}>
            <div style={{ color: C.inkMid, fontSize: 11, marginBottom: 4 }}>Coordinator time recovered</div>
            <div style={{ color: C.brand, fontSize: 22, fontWeight: 800, fontFamily: "monospace" }}>£{coordValue.toLocaleString()}</div>
            <div style={{ color: C.inkLight, fontSize: 10, marginTop: 4 }}>{Math.round(coordHoursSaved)} hours/month redirected to growth</div>
          </div>
        </div>

        <div style={{ background: "#fbf9f3", border: "2px solid " + C.green, borderRadius: 8, padding: 18 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: 16, alignItems: "center" }}>
            <div>
              <div style={{ color: C.inkMid, fontSize: 11, marginBottom: 4 }}>Total annual value</div>
              <div style={{ color: C.ink, fontSize: 28, fontWeight: 800, fontFamily: "monospace" }}>£{totalAnnualValue.toLocaleString()}</div>
            </div>
            <div>
              <div style={{ color: C.inkMid, fontSize: 11, marginBottom: 4 }}>Year 1 investment</div>
              <div style={{ color: C.inkMid, fontSize: 18, fontWeight: 700, fontFamily: "monospace" }}>£22,500</div>
              <div style={{ color: C.inkLight, fontSize: 10, marginTop: 2 }}>flat fee, free maintenance</div>
            </div>
            <div>
              <div style={{ color: C.inkMid, fontSize: 11, marginBottom: 4 }}>Payback period</div>
              <div style={{ color: C.green, fontSize: 18, fontWeight: 700, fontFamily: "monospace" }}>{paybackMonths} months</div>
              <div style={{ color: C.inkLight, fontSize: 10, marginTop: 2 }}>{y1Roi}% Y1 ROI</div>
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <div style={{ color: C.inkLight, fontSize: 11, lineHeight: 1.7, fontStyle: "italic" }}>
          The calculation assumes an 8% improvement in fill rate (conservative — many agencies see 10–15%),
          30 hours per coordinator recovered per month (industry benchmark from C-Quence implementations),
          and £25/hour fully-loaded coordinator cost. CQC fine exposure (£500k+ per regulatory incident)
          is not included in this calculation — it is value-protective rather than value-creating.
        </div>
      </Card>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
        <span></span>
        <Button onClick={goNext} primary size="lg">See next steps →</Button>
      </div>
    </div>
  );
}

// ── NEXT STEPS TAB ────────────────────────────────────────────────────────────

function NextTab() {
  return (
    <div>
      <Card>
        <Tag color={C.accent}>NEXT STEP</Tag>
        <h2 style={{ margin: "12px 0 10px", fontSize: 24, fontWeight: 800, color: C.ink, lineHeight: 1.3 }}>
          Book your AI Opportunity Audit.
        </h2>
        <p style={{ margin: 0, fontSize: 14, color: C.inkMid, lineHeight: 1.75 }}>
          A 30-minute call. I will map your specific operation, identify exactly
          where your margin is leaking, and show you precisely what the fix looks
          like for your agency. Not a pitch. Not a generic deck.
        </p>
        <p style={{ margin: "10px 0 0", fontSize: 14, color: C.inkMid, lineHeight: 1.75 }}>
          You will leave the call knowing exactly what is possible —
          whether you work with me or not.
        </p>
      </Card>

      <Card accent={C.brand}>
        <div style={{ color: C.brand, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 16 }}>WHAT TO EXPECT ON THE CALL</div>
        {[
          ["First 5 minutes", "Quick orientation. I confirm we are talking to the right kind of agency for what we build."],
          ["Next 20 minutes", "Discovery questions about your specific operation — pain points, current process, what you have tried."],
          ["Final 5 minutes", "I tell you what I see, what I would build, and what the second conversation would look like if you want one."],
        ].map(([when, what], i) => (
          <div key={i} style={{ display: "flex", gap: 14, padding: "10px 0", borderBottom: i < 2 ? "1px solid " + C.border : "none" }}>
            <div style={{
              minWidth: 100, color: C.brand, fontSize: 11,
              fontFamily: "monospace", fontWeight: 700,
            }}>{when.toUpperCase()}</div>
            <div style={{ color: C.inkMid, fontSize: 13, lineHeight: 1.6 }}>{what}</div>
          </div>
        ))}
      </Card>

      <Card>
        <div style={{ color: C.green, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 14 }}>HOW TO BOOK</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <a
            href="https://cquence.tech"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "block",
              background: C.brand, color: "#fff",
              padding: "20px 24px", borderRadius: 8,
              textDecoration: "none", textAlign: "center",
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", opacity: 0.7, marginBottom: 8 }}>OPTION 1</div>
            <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Book directly</div>
            <div style={{ fontSize: 12, opacity: 0.85 }}>Pick a slot that works for you →</div>
          </a>
          <a
            href="mailto:auditor@cquence.tech?subject=AI%20Opportunity%20Audit%20Request"
            style={{
              display: "block",
              background: "#fff", color: C.brand,
              border: "2px solid " + C.brand,
              padding: "20px 24px", borderRadius: 8,
              textDecoration: "none", textAlign: "center",
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", opacity: 0.7, marginBottom: 8 }}>OPTION 2</div>
            <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Email me</div>
            <div style={{ fontSize: 12 }}>auditor@cquence.tech</div>
          </a>
        </div>
      </Card>

      <Card accent={C.accent}>
        <div style={{ color: C.accent, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 12 }}>ABOUT CHANDAN SINGH</div>
        <p style={{ margin: 0, fontSize: 13, color: C.inkMid, lineHeight: 1.7 }}>
          Founder and Chief Auditor at C-Quence Consulting. AI workflow specialist
          focused exclusively on UK healthcare staffing. Founded the company after
          identifying that agencies at your size needed bespoke automation,
          not generic SaaS — and that nobody was building it specifically for them.
        </p>
        <div style={{ marginTop: 14, fontSize: 11, color: C.inkLight, fontFamily: "monospace" }}>
          C-Quence Consulting · auditor@cquence.tech · cquence.tech<br />
          UK +44 7782 335612 · India +91 9123626845
        </div>
      </Card>
    </div>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [active, setActive] = useState(0);

  const tabs = [
    <IntroTab goNext={() => setActive(1)} />,
    <ArchTab goNext={() => setActive(2)} />,
    <CredentialTab goNext={() => setActive(3)} />,
    <FillMasterTab goNext={() => setActive(4)} />,
    <CheckInTab goNext={() => setActive(5)} />,
    <ROITab goNext={() => setActive(6)} />,
    <NextTab />,
  ];

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'IBM Plex Sans', 'Segoe UI', sans-serif", color: C.ink }}>

      {/* Header */}
      <div style={{
        background: C.surface, borderBottom: "1px solid " + C.border,
        padding: "16px 24px",
      }}>
        <div style={{ maxWidth: 920, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 8,
              background: C.brand, color: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, fontWeight: 800,
            }}>CQ</div>
            <div>
              <div style={{ color: C.brand, fontSize: 11, fontWeight: 700, fontFamily: "monospace", letterSpacing: "0.15em" }}>C-QUENCE CONSULTING</div>
              <div style={{ color: C.inkLight, fontSize: 11, marginTop: 1 }}>AI for UK Healthcare Staffing — Live Demo</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.green }} />
            <span style={{ color: C.inkLight, fontSize: 11 }}>Live demo · 6 min walkthrough</span>
          </div>
        </div>
      </div>

      {/* Progress + Tabs */}
      <div style={{ background: C.surface, borderBottom: "1px solid " + C.border, padding: "10px 24px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 920, margin: "0 auto", display: "flex", overflowX: "auto", gap: 4 }}>
          {TABS.map((t, i) => (
            <button key={t.id} onClick={() => setActive(i)} style={{
              padding: "6px 10px", background: "transparent",
              border: "none", display: "flex", alignItems: "center", gap: 6,
              cursor: "pointer", whiteSpace: "nowrap",
              borderBottom: "2px solid " + (active === i ? C.accent : "transparent"),
              color: active === i ? C.accent : (i < active ? C.inkMid : C.inkLight),
              fontFamily: "inherit", fontSize: 11, fontWeight: active === i ? 700 : 500,
            }}>
              <span style={{ fontFamily: "monospace", fontSize: 10, opacity: 0.7 }}>{t.icon}</span>
              <span>{t.label}</span>
              {i < active && <span style={{ color: C.green, fontSize: 12 }}>✓</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: 24, maxWidth: 920, margin: "0 auto" }}>
        {tabs[active]}
      </div>

      {/* Footer */}
      <div style={{
        borderTop: "1px solid " + C.border, padding: "14px 24px",
        background: C.surface,
      }}>
        <div style={{ maxWidth: 920, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <span style={{ color: C.inkLight, fontSize: 10 }}>C-Quence Consulting · 1 West GP Road, Bhatpara, Kolkata, West Bengal, India 743125</span>
          <span style={{ color: C.inkLight, fontSize: 10 }}>+44 7782 335612 · auditor@cquence.tech · cquence.tech</span>
        </div>
      </div>
    </div>
  );
}