import { useState, useEffect, useRef, useCallback } from "react";

// ─── MATRIX RAIN CANVAS ────────────────────────────────────────────────────────
function MatrixRain() {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let animId;
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);
        const cols = Math.floor(canvas.width / 16);
        const drops = Array(cols).fill(1);
        const chars = "アイウエオカキクケコサシスセソタチツテトナニヌネノ0101AIMLCVEPYTHON秘密暗号VOID01";
        const draw = () => {
            ctx.fillStyle = "rgba(0,0,0,0.05)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.font = "13px 'Courier New', monospace";
            drops.forEach((y, i) => {
                const ch = chars[Math.floor(Math.random() * chars.length)];
                const bright = Math.random() > 0.92;
                ctx.fillStyle = bright ? "#ffffff" : "#00ff4120";
                if (bright) ctx.shadowColor = "#00ff41";
                else ctx.shadowColor = "transparent";
                ctx.shadowBlur = bright ? 8 : 0;
                ctx.fillText(ch, i * 16, y * 16);
                if (y * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            });
            animId = requestAnimationFrame(draw);
        };
        draw();
        return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
    }, []);
    return <canvas ref={canvasRef} style={{ position: "fixed", top: 0, left: 0, zIndex: 0, opacity: 0.18, pointerEvents: "none" }} />;
}

// ─── CRT OVERLAY ───────────────────────────────────────────────────────────────
function CRTOverlay() {
    return (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", zIndex: 1, pointerEvents: "none" }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=VT323&family=Orbitron:wght@400;700;900&display=swap');
        @keyframes scanlines {
          0% { background-position: 0 0; }
          100% { background-position: 0 100%; }
        }
        @keyframes flicker {
          0%,19%,21%,23%,25%,54%,56%,100% { opacity: 1; }
          20%,22%,24%,55% { opacity: 0.92; }
        }
        @keyframes glitch {
          0% { clip-path: inset(40% 0 61% 0); transform: translate(-4px,0); }
          20% { clip-path: inset(92% 0 1% 0); transform: translate(4px,0); }
          40% { clip-path: inset(43% 0 1% 0); transform: translate(-2px,0); }
          60% { clip-path: inset(25% 0 58% 0); transform: translate(2px,0); }
          80% { clip-path: inset(54% 0 7% 0); transform: translate(-4px,0); }
          100% { clip-path: inset(58% 0 43% 0); transform: translate(0); }
        }
        @keyframes blink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
        @keyframes bootIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse-green { 0%,100%{box-shadow:0 0 8px #00ff41,0 0 16px #00ff4140} 50%{box-shadow:0 0 16px #00ff41,0 0 32px #00ff4180} }
        @keyframes typeIn { from{width:0} to{width:100%} }
        @keyframes slideRight { from{transform:translateX(-30px);opacity:0} to{transform:translateX(0);opacity:1} }
        @keyframes expandDown { from{max-height:0;opacity:0} to{max-height:800px;opacity:1} }
        @keyframes glitchOpen {
          0%{filter:hue-rotate(0deg) blur(0);transform:scaleY(1)}
          10%{filter:hue-rotate(90deg) blur(2px);transform:scaleY(0.97) skewX(2deg)}
          20%{filter:hue-rotate(0deg) blur(0);transform:scaleY(1)}
          30%{filter:hue-rotate(180deg) blur(1px);transform:scaleY(1.02) skewX(-1deg)}
          100%{filter:hue-rotate(0deg) blur(0);transform:scaleY(1)}
        }
        @keyframes termCursor {0%,49%{border-right-color:#00ff41}50%,100%{border-right-color:transparent}}
        @media (max-width: 768px) {
          .layout-container { flex-direction: column !important; }
          .sidebar-container { width: 100% !important; height: auto !important; position: relative !important; border-right: none !important; border-bottom: 1px solid #00ff4130 !important; }
          .sidebar-nav { display: flex !important; flex-wrap: wrap !important; gap: 4px !important; padding: 8px !important; flex-direction: row !important; align-items: center !important; }
          .nav-item { padding: 8px !important; font-size: 11px !important; border-left: none !important; border-bottom: 2px solid transparent !important; text-align: center !important; flex: 1 1 30% !important; }
          .nav-item.active { border-bottom: 2px solid #00ff41 !important; border-left: none !important; background: #00ff4120 !important; }
          .sidebar-footer { display: none !important; }
          .main-content { min-height: auto !important; overflow-y: visible !important; }
          .section-enter { padding: 24px 16px !important; }
          .grid-stats { grid-template-columns: 1fr !important; }
          .boot-modal { width: 95vw !important; padding: 10px !important; }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; background: #000; }
        ::-webkit-scrollbar-thumb { background: #00ff41; }
        body { background: #000; }
        .crt-screen { animation: flicker 8s infinite; }
        .scan { background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px); }
        .glow { text-shadow: 0 0 8px #00ff41, 0 0 16px #00ff4160; }
        .glow-sm { text-shadow: 0 0 4px #00ff41; }
        .glow-border { border: 1px solid #00ff41; box-shadow: 0 0 8px #00ff4140, inset 0 0 8px #00ff4108; }
        .glow-border-dim { border: 1px solid #00ff4150; }
        .pulse { animation: pulse-green 2s ease-in-out infinite; }
        .boot-line { animation: bootIn 0.3s ease forwards; opacity: 0; }
        .glitch-open { animation: glitchOpen 0.4s ease forwards; }
        .nav-item:hover { background: #00ff4115; color: #00ff41; text-shadow: 0 0 8px #00ff41; cursor: pointer; }
        .nav-item.active { background: #00ff4120; color: #00ff41; border-left: 2px solid #00ff41; }
        .payload:hover { border-color: #00ff41; box-shadow: 0 0 16px #00ff4130; }
        .comm-link:hover .cmd-text { color: #ffffff; text-shadow: 0 0 8px #fff; }
        .skill-bar-fill { height: 100%; background: linear-gradient(90deg, #00ff41, #00cc33); transition: width 1.5s ease; }
        .tag { background: #00ff4115; border: 1px solid #00ff4140; color: #00ff41; padding: 2px 8px; border-radius: 2px; font-size: 11px; font-family: 'Share Tech Mono', monospace; }
        .section-enter { animation: slideRight 0.4s ease forwards; }
        .terminal-line { border-right: 2px solid transparent; animation: termCursor 1s step-end infinite; }
      `}</style>
            <div className="scan" style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }} />
            <div style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0, background: "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.6) 100%)" }} />
        </div>
    );
}

// ─── BOOT SEQUENCE ─────────────────────────────────────────────────────────────
const BOOT_LINES = [
    { delay: 0, text: "█ VOID_OS v4.1.9 — KERNEL LOADING...", color: "#00ff41" },
    { delay: 300, text: "[BIOS] Initializing neural subsystems... OK", color: "#00cc33" },
    { delay: 600, text: "[MEM]  Allocating 16GB secure heap... OK", color: "#00cc33" },
    { delay: 900, text: "[SCAN] Detecting academic credentials...", color: "#00ff41" },
    { delay: 1100, text: "  └── B.Tech AI & Data Science — KL University [2025–2029]", color: "#00aa22" },
    { delay: 1300, text: "[NET]  Establishing encrypted uplinks...", color: "#00ff41" },
    { delay: 1500, text: "[AUTH] Student_ID ██████ → 2500080199 — HONORS TRACK", color: "#ffff00" },
    { delay: 1700, text: "[PRIV] Expertise domains: Python | AI | Algorithms | EthHack", color: "#00cc33" },
    { delay: 1900, text: "[SIG]  Identity: SHIVANSHU SATYAJEET // alias: void.shiv", color: "#00ff41" },
    { delay: 2200, text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", color: "#00ff4150" },
    { delay: 2400, text: "[ STATUS: HONORS ] [ ACCESS: GRANTED ] [ UPLINK: SECURE ]", color: "#00ff41" },
    { delay: 2700, text: "▶  LOADING INTERFACE...", color: "#ffffff" },
];

function BootSequence({ onComplete }) {
    const [lines, setLines] = useState([]);
    const [done, setDone] = useState(false);
    useEffect(() => {
        BOOT_LINES.forEach(({ delay, text, color }) => {
            setTimeout(() => setLines(prev => [...prev, { text, color }]), delay);
        });
        setTimeout(() => setDone(true), 3200);
        setTimeout(onComplete, 3800);
    }, []);
    return (
        <div style={{
            position: "fixed", inset: 0, background: "#000", zIndex: 999,
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "opacity 0.6s", opacity: done ? 0 : 1, pointerEvents: done ? "none" : "all"
        }}>
            <div className="boot-modal" style={{ width: "min(700px,90vw)", fontFamily: "'Share Tech Mono', monospace", fontSize: "13px" }}>
                <div style={{ color: "#00ff41", fontSize: "11px", marginBottom: "16px", opacity: 0.5 }}>
                    {`/* VOID_TECH SECURE BOOT PROTOCOL */`}
                </div>
                {lines.map((l, i) => (
                    <div key={i} className="boot-line" style={{ color: l.color, lineHeight: "1.8", animationDelay: `${i * 0.02}s` }}>
                        {l.text}
                    </div>
                ))}
                {lines.length > 0 && (
                    <span style={{ color: "#00ff41", animation: "blink 0.8s step-end infinite", marginLeft: "4px" }}>█</span>
                )}
            </div>
        </div>
    );
}

// ─── SECTION: HOME ─────────────────────────────────────────────────────────────
function HomeSection() {
    const [tick, setTick] = useState(0);
    const titles = ["AI Researcher", "Ethical Hacker", "Data Scientist", "Algorithm Architect"];
    useEffect(() => { const t = setInterval(() => setTick(p => p + 1), 2400); return () => clearInterval(t); }, []);
    return (
        <div className="section-enter" style={{ padding: "48px 40px", maxWidth: "860px" }}>
            <div style={{ color: "#00ff4160", fontFamily: "'Share Tech Mono'", fontSize: "12px", marginBottom: "8px" }}>
                root@void-tech:~$ whoami
            </div>
            <h1 style={{
                fontFamily: "'Orbitron', monospace", fontWeight: 900, fontSize: "clamp(32px,5vw,64px)",
                color: "#00ff41", lineHeight: 1.1, marginBottom: "4px",
                textShadow: "0 0 20px #00ff41, 0 0 40px #00ff4160"
            }}>
                SHIVANSHU<br />SATYAJEET
            </h1>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "16px 0 32px" }}>
                <span style={{ color: "#00ff4160", fontFamily: "'Share Tech Mono'", fontSize: "14px" }}>▶</span>
                <span key={tick} style={{
                    color: "#00ff41", fontFamily: "'Share Tech Mono'", fontSize: "16px",
                    animation: "bootIn 0.4s ease forwards", borderRight: "2px solid #00ff41",
                    padding: "2px 6px"
                }}>
                    {titles[tick % titles.length]}
                </span>
            </div>
            <div style={{ color: "#00aa22", fontFamily: "'Share Tech Mono'", fontSize: "13px", lineHeight: "1.9", maxWidth: "580px" }}>
                <span style={{ color: "#00ff4160" }}>/* </span>
                Pursuing B.Tech (Honors) in Artificial Intelligence &amp; Data Science at{" "}
                <span style={{ color: "#00ff41" }}>KL University</span> (2025–2029).
                Specializing at the intersection of machine intelligence, adversarial security,
                and high-performance algorithms. Student ID:{" "}
                <span style={{ color: "#ffff00" }}>2500080199</span>.
                <span style={{ color: "#00ff4160" }}> */</span>
            </div>
            <div style={{ display: "flex", gap: "12px", marginTop: "32px", flexWrap: "wrap" }}>
                {["Python", "Algorithms", "Artificial Intelligence", "Ethical Hacking", "Data Science"].map(s => (
                    <span key={s} className="tag">{s}</span>
                ))}
            </div>
            <div className="grid-stats" style={{ marginTop: "40px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px", maxWidth: "480px" }}>
                {[
                    { label: "STUDENT ID", val: "2500080199" },
                    { label: "TRACK", val: "Honors" },
                    { label: "BATCH", val: "2025–2029" },
                ].map(({ label, val }) => (
                    <div key={label} className="glow-border" style={{ padding: "12px", background: "#00ff410a" }}>
                        <div style={{ color: "#00ff4160", fontFamily: "'Share Tech Mono'", fontSize: "10px" }}>{label}</div>
                        <div style={{ color: "#00ff41", fontFamily: "'Orbitron'", fontSize: "13px", marginTop: "4px" }}>{val}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─── SECTION: ACADEMICS ────────────────────────────────────────────────────────
function AcademicsSection() {
    const skills = [
        { name: "Python", pct: 90, color: "#00ff41" },
        { name: "Data Structures & Algorithms", pct: 85, color: "#00cc33" },
        { name: "Machine Learning / AI", pct: 78, color: "#00ff41" },
        { name: "Ethical Hacking", pct: 75, color: "#ffcc00" },
        { name: "Web Technologies", pct: 72, color: "#00cc33" },
        { name: "Data Analytics", pct: 80, color: "#00ff41" },
    ];
    const [mounted, setMounted] = useState(false);
    useEffect(() => { setTimeout(() => setMounted(true), 100); }, []);
    return (
        <div className="section-enter" style={{ padding: "48px 40px", maxWidth: "800px" }}>
            <SectionHeader cmd="/Academics" title="ACADEMIC PROFILE" />
            <div className="glow-border" style={{ background: "#00ff4108", padding: "24px", marginBottom: "28px" }}>
                <div style={{ color: "#00ff4160", fontFamily: "'Share Tech Mono'", fontSize: "11px", marginBottom: "8px" }}>
                    [ENROLLMENT_RECORD]
                </div>
                <div style={{ color: "#00ff41", fontFamily: "'Orbitron'", fontSize: "18px" }}>KL University</div>
                <div style={{ color: "#00cc33", fontFamily: "'Share Tech Mono'", fontSize: "14px", margin: "6px 0 2px" }}>
                    B.Tech (Honors) — Artificial Intelligence &amp; Data Science
                </div>
                <div style={{ color: "#00ff4180", fontFamily: "'Share Tech Mono'", fontSize: "12px" }}>2025 – 2029 ▸ Active Enrollment</div>
            </div>
            <div style={{ color: "#00ff4160", fontFamily: "'Share Tech Mono'", fontSize: "11px", marginBottom: "16px" }}>
                [SKILL_MATRIX] — proficiency_index
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {skills.map(({ name, pct, color }) => (
                    <div key={name}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                            <span style={{ color: "#00aa22", fontFamily: "'Share Tech Mono'", fontSize: "12px" }}>{name}</span>
                            <span style={{ color: color, fontFamily: "'Share Tech Mono'", fontSize: "12px" }}>{pct}%</span>
                        </div>
                        <div style={{ height: "4px", background: "#00ff4115", border: "1px solid #00ff4130" }}>
                            <div className="skill-bar-fill" style={{ width: mounted ? `${pct}%` : "0%", background: `linear-gradient(90deg, ${color}, ${color}80)` }} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─── SECTION: CREDENTIALS ──────────────────────────────────────────────────────
function CredentialsSection() {
    const creds = [
        {
            id: "CERT_001",
            title: "Deloitte Australia — Data Analytics Job Simulation",
            issuer: "Deloitte / Forage",
            type: "SIMULATION",
            url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GS_9PBTqmSxAf6zZTseP_S4bAZ76DLF8nq3q3B_1748453696393_completion_certificate.pdf",
            tags: ["Data Analytics", "Business Intelligence", "Consulting"],
        },
        {
            id: "CERT_002",
            title: "Responsive Web Design V8",
            issuer: "freeCodeCamp",
            type: "CERTIFICATION",
            url: "https://www.freecodecamp.org/certification/Shivanshu_satyajeet/responsive-web-design",
            tags: ["HTML5", "CSS3", "Accessibility", "Flexbox"],
        },
        {
            id: "CERT_003",
            title: "JavaScript Algorithms &amp; Data Structures V7",
            issuer: "freeCodeCamp",
            type: "CERTIFICATION",
            url: "https://www.freecodecamp.org/certification/Shivanshu_satyajeet/javascript-algorithms-and-data-structures-v8",
            tags: ["JavaScript", "Algorithms", "DSA"],
        },
        {
            id: "CERT_004",
            title: "CSS (Basic) Certificate",
            issuer: "HackerRank",
            type: "BADGE",
            url: "https://www.hackerrank.com/certificates/iframe/83d71e3de3e1",
            tags: ["CSS", "Selectors", "Specificity"],
        },
    ];
    const typeColor = { SIMULATION: "#00ccff", CERTIFICATION: "#00ff41", BADGE: "#ffcc00" };
    return (
        <div className="section-enter" style={{ padding: "48px 40px", maxWidth: "800px" }}>
            <SectionHeader cmd="/Credentials" title="CREDENTIAL VAULT" />
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {creds.map(c => (
                    <a key={c.id} href={c.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                        <div className="payload glow-border-dim" style={{
                            background: "#00ff4106", padding: "20px", transition: "all 0.2s",
                            cursor: "pointer", borderLeft: `3px solid ${typeColor[c.type]}`
                        }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
                                <div>
                                    <span style={{ color: "#00ff4140", fontFamily: "'Share Tech Mono'", fontSize: "10px" }}>{c.id} ▸ </span>
                                    <span style={{ color: typeColor[c.type], fontFamily: "'Share Tech Mono'", fontSize: "10px", padding: "1px 6px", border: `1px solid ${typeColor[c.type]}40` }}>{c.type}</span>
                                    <div style={{ color: "#00ff41", fontFamily: "'Orbitron'", fontSize: "14px", marginTop: "8px" }} dangerouslySetInnerHTML={{ __html: c.title }} />
                                    <div style={{ color: "#00aa22", fontFamily: "'Share Tech Mono'", fontSize: "12px", marginTop: "4px" }}>Issued by: {c.issuer}</div>
                                </div>
                                <div style={{ color: "#00ff41", fontSize: "20px", flexShrink: 0 }}>↗</div>
                            </div>
                            <div style={{ display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap" }}>
                                {c.tags.map(t => <span key={t} className="tag">{t}</span>)}
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
}

// ─── SECTION: PROJECTS ─────────────────────────────────────────────────────────
const PROJECTS = [
    { id: "PLD_001", name: "void-tech-shiv", desc: "Primary GitHub repository — source of all encrypted payloads, research scripts, and prototype deployments.", tags: ["Python", "AI", "Research"], status: "ACTIVE", url: "https://github.com/void-tech-shiv" },
    { id: "PLD_002", name: "AI Inference Engine", desc: "Custom-built Python inference pipeline optimized for low-latency model serving. Integrates with ML frameworks for real-time predictions.", tags: ["Python", "ML", "Optimization"], status: "WIP", url: "https://github.com/void-tech-shiv" },
    { id: "PLD_003", name: "Adversarial Toolkit", desc: "Ethical hacking research framework for studying network vulnerabilities, traffic analysis, and penetration testing automation.", tags: ["EthHack", "Python", "Security"], status: "RESEARCH", url: "https://github.com/void-tech-shiv" },
    { id: "PLD_004", name: "DataSig Analytics", desc: "Data analytics pipeline built for the Deloitte simulation — features visualizations, anomaly detection, and BI dashboards.", tags: ["Data Analytics", "Pandas", "Visualization"], status: "COMPLETE", url: "https://github.com/void-tech-shiv" },
];
const statusColor = { ACTIVE: "#00ff41", WIP: "#ffcc00", RESEARCH: "#00ccff", COMPLETE: "#aaffaa" };

function ProjectsSection() {
    const [expanded, setExpanded] = useState(null);
    return (
        <div className="section-enter" style={{ padding: "48px 40px", maxWidth: "800px" }}>
            <SectionHeader cmd="/Projects" title="ENCRYPTED PAYLOADS" />
            <div style={{ color: "#00ff4160", fontFamily: "'Share Tech Mono'", fontSize: "12px", marginBottom: "20px" }}>
                $ ls -la /payloads/ — {PROJECTS.length} objects found ▸ click to decrypt
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {PROJECTS.map(p => (
                    <div key={p.id}>
                        <div
                            className="payload glow-border-dim"
                            onClick={() => setExpanded(expanded === p.id ? null : p.id)}
                            style={{
                                background: expanded === p.id ? "#00ff4110" : "#00ff4106",
                                padding: "18px 20px", cursor: "pointer", transition: "all 0.2s",
                                borderLeft: `3px solid ${statusColor[p.status]}`,
                            }}
                        >
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                                    <span style={{ color: "#00ff4140", fontFamily: "'Share Tech Mono'", fontSize: "11px" }}>{p.id}</span>
                                    <span style={{ color: "#00ff41", fontFamily: "'Orbitron'", fontSize: "13px" }}>{p.name}</span>
                                </div>
                                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                                    <span style={{ color: statusColor[p.status], fontFamily: "'Share Tech Mono'", fontSize: "10px" }}>◉ {p.status}</span>
                                    <span style={{ color: "#00ff41", fontSize: "16px", transform: expanded === p.id ? "rotate(90deg)" : "rotate(0)", transition: "transform 0.2s" }}>▶</span>
                                </div>
                            </div>
                        </div>
                        {expanded === p.id && (
                            <div className="glitch-open" style={{
                                background: "#000", border: "1px solid #00ff4140", borderTop: "none",
                                padding: "20px", overflow: "hidden"
                            }}>
                                <div style={{ color: "#00aa22", fontFamily: "'Share Tech Mono'", fontSize: "13px", lineHeight: 1.8, marginBottom: "16px" }}>
                                    <span style={{ color: "#00ff4160" }}>$ cat {p.name}.manifest<br /></span>
                                    {p.desc}
                                </div>
                                <div style={{ display: "flex", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>
                                    {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                                </div>
                                <a href={p.url} target="_blank" rel="noopener noreferrer"
                                    style={{ color: "#00ff41", fontFamily: "'Share Tech Mono'", fontSize: "12px", textDecoration: "none", border: "1px solid #00ff41", padding: "6px 16px", display: "inline-block" }}
                                    onClick={e => e.stopPropagation()}>
                                    ↗ ACCESS REPOSITORY
                                </a>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─── SECTION: COMM LINKS ───────────────────────────────────────────────────────
function CommLinksSection() {
    const links = [
        { cmd: "ssh", host: "github.com/void-tech-shiv", protocol: "git@", label: "GitHub", url: "https://github.com/void-tech-shiv", color: "#00ff41" },
        { cmd: "connect", host: "linkedin.com/in/shivanshu-satyajeet", protocol: "tls://", label: "LinkedIn", url: "https://www.linkedin.com/in/shivanshu-satyajeet-a52013229/", color: "#0088ff" },
        { cmd: "curl", host: "instagram.com/_void.shiv", protocol: "https://", label: "Instagram", url: "https://www.instagram.com/_void.shiv/", color: "#ff44aa" },
        { cmd: "ping", host: "x.com/xt_shivanshu", protocol: "tcp://", label: "X / Twitter", url: "https://x.com/xt_shivanshu/", color: "#aaaaaa" },
        { cmd: "netcat", host: "facebook.com/shivanshu.satyajeet", protocol: "socv6://", label: "Facebook", url: "https://www.facebook.com/shivanshu.satyajeet", color: "#4488ff" },
    ];
    const [active, setActive] = useState(null);
    return (
        <div className="section-enter" style={{ padding: "48px 40px", maxWidth: "800px" }}>
            <SectionHeader cmd="/Uplinks" title="[COMM_LINKS]" />
            <div style={{ color: "#00ff4160", fontFamily: "'Share Tech Mono'", fontSize: "12px", marginBottom: "24px" }}>
                $ netstat -an — {links.length} uplinks established ▸ hover to authenticate
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {links.map((l, i) => (
                    <a key={i} href={l.url} target="_blank" rel="noopener noreferrer"
                        className="comm-link glow-border-dim"
                        onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}
                        style={{
                            display: "flex", alignItems: "center", gap: "0", textDecoration: "none",
                            padding: "14px 20px", background: active === i ? "#00ff410a" : "transparent",
                            transition: "all 0.2s", borderLeft: `3px solid ${active === i ? l.color : "#00ff4130"}`
                        }}
                    >
                        <span style={{ color: "#00ff4150", fontFamily: "'Share Tech Mono'", fontSize: "13px", minWidth: "20px" }}>$</span>
                        <span style={{ color: "#00cc33", fontFamily: "'Share Tech Mono'", fontSize: "14px", marginLeft: "8px", minWidth: "80px" }}>{l.cmd}</span>
                        <span style={{ color: "#00ff4140", fontFamily: "'Share Tech Mono'", fontSize: "13px" }}>{l.protocol}</span>
                        <span className="cmd-text" style={{ color: l.color, fontFamily: "'Share Tech Mono'", fontSize: "14px", transition: "all 0.2s", flexGrow: 1 }}>{l.host}</span>
                        <span style={{ color: "#00ff4150", fontFamily: "'Share Tech Mono'", fontSize: "11px" }}>[{l.label}]</span>
                        {active === i && <span style={{ color: "#00ff41", fontFamily: "'Share Tech Mono'", fontSize: "11px", marginLeft: "16px" }}>✔ AUTH</span>}
                    </a>
                ))}
            </div>
        </div>
    );
}

// ─── HELPERS ───────────────────────────────────────────────────────────────────
function SectionHeader({ cmd, title }) {
    return (
        <div style={{ marginBottom: "28px" }}>
            <div style={{ color: "#00ff4160", fontFamily: "'Share Tech Mono'", fontSize: "12px", marginBottom: "4px" }}>
                root@void-tech:~$ cd {cmd}
            </div>
            <h2 style={{ color: "#00ff41", fontFamily: "'Orbitron'", fontWeight: 700, fontSize: "clamp(18px,3vw,28px)", textShadow: "0 0 12px #00ff4180" }}>
                {title}
            </h2>
            <div style={{ height: "1px", background: "linear-gradient(90deg, #00ff41, transparent)", marginTop: "12px" }} />
        </div>
    );
}

// ─── COMMAND SIDEBAR ───────────────────────────────────────────────────────────
const NAV_ITEMS = [
    { cmd: "~", label: "home", section: "home" },
    { cmd: "/Academics", label: "academics", section: "academics" },
    { cmd: "/Credentials", label: "credentials", section: "credentials" },
    { cmd: "/Projects", label: "projects", section: "projects" },
    { cmd: "/Uplinks", label: "uplinks", section: "uplinks" },
];

function Sidebar({ active, onNav }) {
    const [input, setInput] = useState("");
    const handleKey = e => {
        if (e.key === "Enter") {
            const match = NAV_ITEMS.find(n => n.cmd.toLowerCase() === input.toLowerCase() || n.label === input.toLowerCase());
            if (match) { onNav(match.section); setInput(""); }
        }
    };
    return (
        <div className="sidebar-container" style={{
            width: "220px", flexShrink: 0, borderRight: "1px solid #00ff4130",
            background: "rgba(0,0,0,0.85)", display: "flex", flexDirection: "column",
            height: "100vh", position: "sticky", top: 0
        }}>
            <div style={{ padding: "20px 16px 12px", borderBottom: "1px solid #00ff4120" }}>
                <div style={{ color: "#00ff41", fontFamily: "'Orbitron'", fontWeight: 900, fontSize: "14px", textShadow: "0 0 10px #00ff41" }}>
                    VOID_TECH
                </div>
                <div style={{ color: "#00ff4160", fontFamily: "'Share Tech Mono'", fontSize: "10px", marginTop: "2px" }}>
                    v4.1.9 ◉ ONLINE
                </div>
            </div>
            <div className="sidebar-nav" style={{ padding: "16px 8px", flexGrow: 1 }}>
                <div style={{ color: "#00ff4140", fontFamily: "'Share Tech Mono'", fontSize: "10px", padding: "0 8px", marginBottom: "8px", width: "100%" }}>
                    [DIRECTORY_TREE]
                </div>
                {NAV_ITEMS.map(n => (
                    <div key={n.section}
                        className={`nav-item ${active === n.section ? "active" : ""}`}
                        onClick={() => onNav(n.section)}
                        style={{
                            padding: "10px 12px", color: active === n.section ? "#00ff41" : "#00aa22",
                            fontFamily: "'Share Tech Mono'", fontSize: "13px", transition: "all 0.15s",
                            borderLeft: active === n.section ? "2px solid #00ff41" : "2px solid transparent"
                        }}
                    >
                        <span style={{ color: "#00ff4150" }}>$ </span>{n.cmd}
                    </div>
                ))}
            </div>
            <div className="sidebar-footer" style={{ padding: "12px", borderTop: "1px solid #00ff4120" }}>
                <div style={{ color: "#00ff4150", fontFamily: "'Share Tech Mono'", fontSize: "10px", marginBottom: "6px" }}>TYPE COMMAND:</div>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <span style={{ color: "#00ff41", fontFamily: "'Share Tech Mono'", fontSize: "13px" }}>$</span>
                    <input
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={handleKey}
                        placeholder="cd /..."
                        style={{
                            background: "transparent", border: "none", outline: "none", borderBottom: "1px solid #00ff4140",
                            color: "#00ff41", fontFamily: "'Share Tech Mono'", fontSize: "12px",
                            width: "100%", padding: "2px 4px"
                        }}
                    />
                </div>
            </div>
            <div className="sidebar-footer" style={{ padding: "10px 16px 16px" }}>
                <div style={{ color: "#00ff4130", fontFamily: "'Share Tech Mono'", fontSize: "9px", lineHeight: 1.6 }}>
                    Student_ID: 2500080199<br />
                    Status: HONORS ◉<br />
                    Uplink: SECURE ◉
                </div>
            </div>
        </div>
    );
}

// ─── ROOT ──────────────────────────────────────────────────────────────────────
export default function Portfolio() {
    const [booted, setBooted] = useState(false);
    const [section, setSection] = useState("home");
    const sectionMap = { home: <HomeSection />, academics: <AcademicsSection />, credentials: <CredentialsSection />, projects: <ProjectsSection />, uplinks: <CommLinksSection /> };
    return (
        <div className="crt-screen" style={{ background: "#000", minHeight: "100vh", color: "#00ff41", fontFamily: "'Share Tech Mono', monospace" }}>
            <CRTOverlay />
            <MatrixRain />
            <BootSequence onComplete={() => setBooted(true)} />
            <div className="layout-container" style={{
                position: "relative", zIndex: 2, display: "flex", minHeight: "100vh",
                opacity: booted ? 1 : 0, transition: "opacity 0.8s 0.2s"
            }}>
                <Sidebar active={section} onNav={s => setSection(s)} />
                <main className="main-content" style={{ flexGrow: 1, overflowY: "auto", overflowX: "hidden", minHeight: "100vh", background: "rgba(0,0,0,0.6)" }}>
                    <div key={section}>
                        {sectionMap[section]}
                    </div>
                </main>
            </div>
        </div>
    );
}
