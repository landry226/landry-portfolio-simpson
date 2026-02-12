import { useState, useEffect, useRef, useCallback } from "react";

// ─── SOUND ENGINE (Web Audio API) ───────────────────────────────────────────
const AudioCtx = typeof window !== "undefined" ? new (window.AudioContext || window.webkitAudioContext)() : null;

function playBeep(freq = 440, type = "square", duration = 0.1, vol = 0.15) {
  if (!AudioCtx) return;
  try {
    const osc = AudioCtx.createOscillator();
    const gain = AudioCtx.createGain();
    osc.connect(gain);
    gain.connect(AudioCtx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, AudioCtx.currentTime);
    gain.gain.setValueAtTime(vol, AudioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, AudioCtx.currentTime + duration);
    osc.start(AudioCtx.currentTime);
    osc.stop(AudioCtx.currentTime + duration);
  } catch (e) {}
}

const sfx = {
  click: () => playBeep(880, "square", 0.08),
  unlock: () => { playBeep(523, "square", 0.1); setTimeout(() => playBeep(659, "square", 0.1), 100); setTimeout(() => playBeep(784, "square", 0.2), 200); },
  coin: () => { playBeep(1046, "sine", 0.08); setTimeout(() => playBeep(1318, "sine", 0.15), 80); },
  hover: () => playBeep(660, "sine", 0.05, 0.08),
  levelup: () => { [523,659,784,1046].forEach((f,i) => setTimeout(() => playBeep(f,"square",0.15),i*120)); },
  error: () => playBeep(180, "sawtooth", 0.2),
};

// ─── DATA ────────────────────────────────────────────────────────────────────
const PLAYER = {
  name: "TAPSOBA Landry",
  fullName: "TAPSOBA Landry Dimitri wendGoudi",
  title: "Développeur Full-Stack Freelance",
  location: "Ouagadougou 🇧🇫",
  bio: "Aventurier du code venu des plaines de Ouagadougou, Landry forge des applications mobiles, web et desktop avec la précision d'un maître artisan. Armé de Python, Flutter et React, il transforme chaque idée en quête digitale accomplie.",
  email: "landrytapsoba7187@gmail.com",
  github: "https://github.com/landry226",
  whatsapp: "+22671870162",
  xp: 4200,
  level: 12,
  hp: 95,
  mp: 87,
};

const SKILLS = [
  { name: "Flutter", icon: "🦋", val: 88, color: "#54C5F8", type: "Mobile" },
  { name: "React", icon: "⚛️", val: 85, color: "#61DAFB", type: "Web" },
  { name: "Python", icon: "🐍", val: 82, color: "#FFD43B", type: "Backend" },
  { name: "Firebase", icon: "🔥", val: 80, color: "#FF6F00", type: "Cloud" },
  { name: "C / C++", icon: "⚙️", val: 75, color: "#FF9800", type: "Système" },
  { name: "SQL/SQLite", icon: "🗄️", val: 83, color: "#4DB6AC", type: "Base de données" },
  { name: "Algorithme", icon: "🧠", val: 90, color: "#CE93D8", type: "Logique" },
  { name: "Pascal", icon: "📜", val: 70, color: "#A5D6A7", type: "Héritage" },
];

const PROJECTS = [
  {
    id: 1,
    name: "SolusP",
    icon: "🧩",
    type: "App Desktop",
    tech: ["Python", "SQLite", "Algorithme"],
    desc: "Solution logicielle desktop de gestion et résolution de problèmes complexes. Interface intuitive et base de données locale.",
    status: "COMPLETED",
    difficulty: "★★★★☆",
    xpReward: 800,
    color: "#FF6F00",
    bgColor: "#FFF3E0",
  },
  {
    id: 2,
    name: "LeRestau",
    icon: "🍽️",
    type: "App Mobile + Web",
    tech: ["Flutter", "Firebase", "React"],
    desc: "Plateforme de gestion de restaurant : commandes en ligne, menu digital, suivi des tables en temps réel.",
    status: "COMPLETED",
    difficulty: "★★★★★",
    xpReward: 1200,
    color: "#E53935",
    bgColor: "#FFEBEE",
  },
  {
    id: 3,
    name: "TalentCathos",
    icon: "✝️",
    type: "Site Web",
    tech: ["React", "Firebase", "Python"],
    desc: "Plateforme de mise en relation de talents au sein de la communauté catholique. Profils, annonces et messagerie.",
    status: "COMPLETED",
    difficulty: "★★★☆☆",
    xpReward: 700,
    color: "#1565C0",
    bgColor: "#E3F2FD",
  },
  {
    id: 4,
    name: "MM",
    icon: "💰",
    type: "App Mobile",
    tech: ["Flutter", "SQLite", "Firebase"],
    desc: "Application de gestion financière mobile : suivi des dépenses, budgets, statistiques et rapports personnalisés.",
    status: "COMPLETED",
    difficulty: "★★★★☆",
    xpReward: 900,
    color: "#2E7D32",
    bgColor: "#E8F5E9",
  },
];

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const injectStyles = () => {
  if (document.getElementById("simpson-styles")) return;
  const style = document.createElement("style");
  style.id = "simpson-styles";
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Bangers&family=Comic+Neue:wght@400;700&display=swap');

    :root {
      --yellow: #FFD90F;
      --yellow-dark: #F0C000;
      --yellow-light: #FFF176;
      --blue-sky: #5BC8F5;
      --blue-dark: #1565C0;
      --orange: #FF6D00;
      --red: #E53935;
      --green: #43A047;
      --white: #FFFDE7;
      --black: #1A0A00;
      --brown: #6D4C41;
      --outline: 3px solid var(--black);
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Comic Neue', cursive;
      background: var(--blue-sky);
      cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20'%3E%3Ccircle cx='10' cy='10' r='8' fill='%23FFD90F' stroke='%231A0A00' stroke-width='2'/%3E%3C/svg%3E") 10 10, auto;
    }

    ::-webkit-scrollbar { width: 12px; }
    ::-webkit-scrollbar-track { background: var(--yellow); }
    ::-webkit-scrollbar-thumb { background: var(--orange); border: 2px solid var(--black); border-radius: 6px; }

    @keyframes bounce {
      0%,100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    @keyframes wiggle {
      0%,100% { transform: rotate(-3deg); }
      50% { transform: rotate(3deg); }
    }
    @keyframes pulse-glow {
      0%,100% { box-shadow: 0 0 10px var(--yellow), 0 0 20px var(--yellow); }
      50% { box-shadow: 0 0 25px var(--yellow), 0 0 50px var(--orange); }
    }
    @keyframes coin-spin {
      0% { transform: rotateY(0deg) scale(1); }
      50% { transform: rotateY(90deg) scale(1.2); }
      100% { transform: rotateY(180deg) scale(1); }
    }
    @keyframes walk {
      0% { transform: scaleX(1) translateX(0); }
      25% { transform: scaleX(1) translateX(5px); }
      50% { transform: scaleX(-1) translateX(0); }
      75% { transform: scaleX(-1) translateX(-5px); }
      100% { transform: scaleX(1) translateX(0); }
    }
    @keyframes float-cloud {
      0% { transform: translateX(-100px); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateX(calc(100vw + 100px)); opacity: 0; }
    }
    @keyframes xp-fill {
      from { width: 0%; }
      to { width: var(--xp-width); }
    }
    @keyframes star-twinkle {
      0%,100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.3; transform: scale(0.7); }
    }
    @keyframes slide-in-left {
      from { transform: translateX(-60px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slide-in-up {
      from { transform: translateY(40px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @keyframes donut-spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes pixel-cursor {
      0%,100% { border-color: transparent; }
      50% { border-color: var(--black); }
    }
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }
    @keyframes pop-in {
      0% { transform: scale(0) rotate(-10deg); opacity: 0; }
      70% { transform: scale(1.1) rotate(2deg); opacity: 1; }
      100% { transform: scale(1) rotate(0); opacity: 1; }
    }
    @keyframes map-path {
      from { stroke-dashoffset: 1000; }
      to { stroke-dashoffset: 0; }
    }

    .simpson-btn {
      font-family: 'Bangers', cursive;
      font-size: 18px;
      letter-spacing: 2px;
      padding: 10px 22px;
      border: var(--outline);
      border-radius: 8px;
      cursor: pointer;
      transition: transform 0.1s, box-shadow 0.1s;
      position: relative;
      top: 0;
    }
    .simpson-btn:hover { transform: translateY(-3px); }
    .simpson-btn:active { transform: translateY(2px); top: 2px; }

    .card-simpson {
      border: var(--outline);
      border-radius: 12px;
      box-shadow: 4px 4px 0 var(--black);
      transition: transform 0.15s, box-shadow 0.15s;
    }
    .card-simpson:hover {
      transform: translate(-3px, -3px);
      box-shadow: 7px 7px 0 var(--black);
    }

    .pixel-text { font-family: 'Press Start 2P', monospace; }
    .bangers-text { font-family: 'Bangers', cursive; letter-spacing: 2px; }

    .nav-btn {
      font-family: 'Bangers', cursive;
      font-size: 20px;
      letter-spacing: 2px;
      padding: 12px 20px;
      border: 3px solid var(--black);
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.15s;
      background: var(--yellow);
      color: var(--black);
      position: relative;
      box-shadow: 4px 4px 0 var(--black);
    }
    .nav-btn:hover { transform: translate(-2px,-2px); box-shadow: 6px 6px 0 var(--black); }
    .nav-btn.active {
      background: var(--orange);
      color: white;
      transform: translate(2px,2px);
      box-shadow: 2px 2px 0 var(--black);
    }
  `;
  document.head.appendChild(style);
};

// ─── CLOUDS BACKGROUND ───────────────────────────────────────────────────────
function Clouds() {
  const clouds = [
    { top: "8%", duration: 25, delay: 0, size: 1 },
    { top: "15%", duration: 35, delay: 8, size: 0.7 },
    { top: "5%", duration: 20, delay: 15, size: 1.3 },
    { top: "22%", duration: 40, delay: 3, size: 0.9 },
  ];
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      {clouds.map((c, i) => (
        <div key={i} style={{
          position: "absolute",
          top: c.top,
          left: 0,
          animation: `float-cloud ${c.duration}s linear ${c.delay}s infinite`,
          transform: `scale(${c.size})`,
          fontSize: "48px",
          filter: "drop-shadow(2px 2px 0 rgba(0,0,0,0.1))",
        }}>☁️</div>
      ))}
      {/* Ground grass */}
      <div style={{
        position: "fixed",
        bottom: 0, left: 0, right: 0,
        height: "60px",
        background: "linear-gradient(to bottom, #66BB6A, #388E3C)",
        borderTop: "4px solid #1B5E20",
        zIndex: 1,
      }}/>
    </div>
  );
}

// ─── HUD / TOPBAR ─────────────────────────────────────────────────────────────
function HUD({ score, section }) {
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "var(--yellow)",
      borderBottom: "4px solid var(--black)",
      padding: "8px 20px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      boxShadow: "0 4px 0 var(--black)",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{ animation: "bounce 2s infinite", fontSize: "28px" }}>🍩</div>
        <span className="bangers-text" style={{ fontSize: "22px", color: "var(--black)" }}>
          LANDRY<span style={{ color: "var(--orange)" }}>.EXE</span>
        </span>
      </div>

      {/* Level + HP + MP */}
      <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
        <div style={{
          background: "var(--orange)",
          border: "3px solid var(--black)",
          borderRadius: "8px",
          padding: "4px 12px",
          display: "flex", alignItems: "center", gap: "6px"
        }}>
          <span style={{ fontSize: "16px" }}>⚔️</span>
          <span className="pixel-text" style={{ fontSize: "9px", color: "white" }}>LVL {PLAYER.level}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "3px", minWidth: "120px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <span style={{ fontSize: "12px" }}>❤️</span>
            <div style={{ flex: 1, height: "10px", background: "#aaa", border: "2px solid var(--black)", borderRadius: "5px", overflow: "hidden" }}>
              <div style={{ width: `${PLAYER.hp}%`, height: "100%", background: "linear-gradient(to right, #E53935, #EF9A9A)", borderRadius: "3px" }} />
            </div>
            <span className="pixel-text" style={{ fontSize: "7px" }}>{PLAYER.hp}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <span style={{ fontSize: "12px" }}>💙</span>
            <div style={{ flex: 1, height: "10px", background: "#aaa", border: "2px solid var(--black)", borderRadius: "5px", overflow: "hidden" }}>
              <div style={{ width: `${PLAYER.mp}%`, height: "100%", background: "linear-gradient(to right, #1565C0, #90CAF9)", borderRadius: "3px" }} />
            </div>
            <span className="pixel-text" style={{ fontSize: "7px" }}>{PLAYER.mp}</span>
          </div>
        </div>

        <div style={{
          background: "var(--black)", border: "3px solid var(--yellow)",
          borderRadius: "8px", padding: "4px 12px",
          display: "flex", alignItems: "center", gap: "6px"
        }}>
          <span style={{ fontSize: "14px" }}>🪙</span>
          <span className="pixel-text" style={{ fontSize: "9px", color: "var(--yellow)" }}>{score.toString().padStart(6, "0")}</span>
        </div>
      </div>
    </div>
  );
}

// ─── NAVIGATION ───────────────────────────────────────────────────────────────
function NavBar({ active, setActive }) {
  const tabs = [
    { id: "hero", label: "🏠 Accueil", emoji: "🏠" },
    { id: "about", label: "👤 Profil", emoji: "👤" },
    { id: "skills", label: "⚔️ Stats", emoji: "⚔️" },
    { id: "projects", label: "🗺️ Quêtes", emoji: "🗺️" },
    { id: "contact", label: "📜 Contact", emoji: "📜" },
  ];

  return (
    <nav style={{
      position: "fixed", bottom: "70px", left: "50%", transform: "translateX(-50%)",
      zIndex: 100, display: "flex", gap: "8px",
      background: "rgba(255,255,255,0.95)",
      padding: "10px 16px", borderRadius: "50px",
      border: "4px solid var(--black)",
      boxShadow: "4px 4px 0 var(--black)",
    }}>
      {tabs.map((t) => (
        <button key={t.id} className={`nav-btn ${active === t.id ? "active" : ""}`}
          onClick={() => { sfx.click(); setActive(t.id); }}>
          {t.label}
        </button>
      ))}
    </nav>
  );
}

// ─── HERO SECTION ─────────────────────────────────────────────────────────────
function HeroSection({ setSection }) {
  const [frame, setFrame] = useState(0);
  // Simple pixel character animation frames
  const frames = ["🧍", "🚶", "🏃", "🧍"];
  useEffect(() => {
    const t = setInterval(() => setFrame(f => (f + 1) % frames.length), 400);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", padding: "80px 20px 160px",
      position: "relative", zIndex: 2,
    }}>
      {/* Title card */}
      <div style={{
        background: "var(--yellow)", border: "6px solid var(--black)",
        borderRadius: "20px", padding: "40px 60px",
        boxShadow: "8px 8px 0 var(--black), -2px -2px 0 var(--black)",
        textAlign: "center", maxWidth: "700px",
        animation: "pop-in 0.6s ease forwards",
        position: "relative",
      }}>
        {/* Stars deco */}
        {["⭐","✨","💫"].map((s,i) => (
          <span key={i} style={{
            position: "absolute", fontSize: "24px",
            top: i===0?"10px":i===1?"20px":"5px",
            left: i===0?"10px":"auto",
            right: i===2?"10px":"auto",
            animation: `star-twinkle ${1+i*0.3}s ease infinite ${i*0.2}s`,
          }}>{s}</span>
        ))}

        {/* Character */}
        <div style={{ fontSize: "80px", marginBottom: "10px", animation: "walk 2s ease infinite" }}>
          👨🏿‍💻
        </div>

        <h1 className="bangers-text" style={{
          fontSize: "clamp(36px, 6vw, 72px)",
          color: "var(--black)", lineHeight: 1.1,
          textShadow: "3px 3px 0 var(--orange)",
        }}>
          TAPSOBA LANDRY
        </h1>
        <div className="bangers-text" style={{
          fontSize: "clamp(18px, 3vw, 28px)",
          color: "var(--orange)", marginTop: "6px",
        }}>
          ⚔️ DÉVELOPPEUR FREELANCE · NIVEAU {PLAYER.level} ⚔️
        </div>
        <div style={{
          display: "flex", gap: "10px", justifyContent: "center",
          flexWrap: "wrap", marginTop: "14px"
        }}>
          {["📱 Mobile", "🌐 Web", "🖥️ Desktop"].map(t => (
            <span key={t} style={{
              background: "var(--black)", color: "var(--yellow)",
              border: "2px solid var(--yellow)", borderRadius: "20px",
              padding: "4px 14px",
              fontFamily: "'Bangers', cursive", fontSize: "16px", letterSpacing: "1px",
            }}>{t}</span>
          ))}
        </div>

        {/* XP bar */}
        <div style={{ marginTop: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
            <span className="pixel-text" style={{ fontSize: "8px", color: "var(--black)" }}>XP</span>
            <span className="pixel-text" style={{ fontSize: "8px", color: "var(--black)" }}>{PLAYER.xp} / 5000</span>
          </div>
          <div style={{
            width: "100%", height: "18px",
            background: "#ccc", border: "3px solid var(--black)", borderRadius: "9px", overflow: "hidden"
          }}>
            <div style={{
              "--xp-width": `${(PLAYER.xp/5000)*100}%`,
              width: `${(PLAYER.xp/5000)*100}%`, height: "100%",
              background: "linear-gradient(to right, #FFD90F, #FF6D00)",
              animation: "xp-fill 1.5s ease-out forwards",
              borderRadius: "6px",
            }} />
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px", justifyContent: "center", marginTop: "24px" }}>
          <button className="simpson-btn" style={{ background: "var(--orange)", color: "white" }}
            onClick={() => { sfx.levelup(); setSection("projects"); }}>
            🗺️ VOIR LES QUÊTES
          </button>
          <button className="simpson-btn" style={{ background: "var(--blue-dark)", color: "white" }}
            onClick={() => { sfx.click(); setSection("about"); }}>
            👤 MON PROFIL
          </button>
        </div>
      </div>

      {/* Location badge */}
      <div style={{
        marginTop: "20px",
        background: "white", border: "3px solid var(--black)",
        borderRadius: "30px", padding: "8px 20px",
        boxShadow: "3px 3px 0 var(--black)",
        fontFamily: "'Bangers',cursive", fontSize: "18px", letterSpacing: "1px",
        animation: "slide-in-up 0.8s ease 0.5s both",
      }}>
        📍 Ouagadougou, Burkina Faso 🇧🇫 &nbsp;•&nbsp; 🕹️ Disponible pour missions
      </div>
    </div>
  );
}

// ─── ABOUT SECTION ────────────────────────────────────────────────────────────
function AboutSection() {
  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center", padding:"80px 20px 160px",
      position:"relative", zIndex:2 }}>
      <div style={{
        background:"var(--yellow)", border:"6px solid var(--black)",
        borderRadius:"20px", padding:"40px", maxWidth:"800px", width:"100%",
        boxShadow:"8px 8px 0 var(--black)",
        animation:"pop-in 0.5s ease forwards",
      }}>
        <h2 className="bangers-text" style={{ fontSize:"40px", textAlign:"center",
          color:"var(--black)", textShadow:"3px 3px 0 var(--orange)", marginBottom:"24px" }}>
          📜 FICHE DU JOUEUR
        </h2>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"20px" }}>
          {/* Left: avatar + info */}
          <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
            <div className="card-simpson" style={{
              background:"white", padding:"20px", textAlign:"center", borderRadius:"12px" }}>
              <div style={{ fontSize:"80px", marginBottom:"8px" }}>👨🏿‍💻</div>
              <div className="bangers-text" style={{ fontSize:"20px" }}>{PLAYER.fullName}</div>
              <div style={{ fontSize:"14px", color:"#666", fontFamily:"'Comic Neue',cursive" }}>
                {PLAYER.title}
              </div>
            </div>

            {[
              { label:"📍 Localisation", val:"Ouagadougou, BF" },
              { label:"💼 Statut", val:"Freelance ⚔️" },
              { label:"⚡ Niveau", val:`Niveau ${PLAYER.level}` },
              { label:"🎯 XP Total", val:`${PLAYER.xp} pts` },
            ].map(item => (
              <div key={item.label} className="card-simpson" style={{
                background:"var(--blue-sky)", padding:"12px 16px",
                display:"flex", justifyContent:"space-between", alignItems:"center",
                borderRadius:"10px",
              }}>
                <span className="bangers-text" style={{ fontSize:"14px" }}>{item.label}</span>
                <span className="bangers-text" style={{ fontSize:"16px", color:"var(--blue-dark)" }}>{item.val}</span>
              </div>
            ))}
          </div>

          {/* Right: bio + traits */}
          <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
            <div className="card-simpson" style={{
              background:"white", padding:"20px", borderRadius:"12px" }}>
              <div className="bangers-text" style={{ fontSize:"20px", marginBottom:"10px" }}>⚔️ HISTOIRE DU HÉROS</div>
              <p style={{ fontFamily:"'Comic Neue',cursive", fontSize:"15px", lineHeight:1.7,
                fontWeight:"700", color:"#333" }}>
                {PLAYER.bio}
              </p>
            </div>

            <div className="card-simpson" style={{ background:"#FFF3E0", padding:"20px", borderRadius:"12px" }}>
              <div className="bangers-text" style={{ fontSize:"18px", marginBottom:"12px" }}>🏆 CLASSES MAÎTRISÉES</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:"8px" }}>
                {["📱 Mobile Dev","🌐 Web Dev","🖥️ Desktop Dev","🔥 Firebase Mage",
                  "🐍 Python Warrior","⚙️ C/C++ Knight"].map(c => (
                  <span key={c} style={{
                    background:"var(--orange)", color:"white",
                    border:"2px solid var(--black)", borderRadius:"6px",
                    padding:"4px 10px",
                    fontFamily:"'Bangers',cursive", fontSize:"13px", letterSpacing:"1px",
                  }}>{c}</span>
                ))}
              </div>
            </div>

            <div className="card-simpson" style={{
              background:"linear-gradient(135deg,#1565C0,#0D47A1)", padding:"20px",
              borderRadius:"12px", color:"white" }}>
              <div className="bangers-text" style={{ fontSize:"18px", marginBottom:"10px" }}>
                🌍 LANGUES
              </div>
              {[{l:"🇫🇷 Français",v:100},{l:"🇬🇧 Anglais",v:65},{l:"🏴󠁢󠁦󠁰󠁲󠁿 Mooré",v:100}].map(lng => (
                <div key={lng.l} style={{ marginBottom:"8px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between",
                    fontFamily:"'Bangers',cursive", fontSize:"14px", marginBottom:"3px" }}>
                    <span>{lng.l}</span><span>{lng.v}%</span>
                  </div>
                  <div style={{ height:"8px", background:"rgba(255,255,255,0.3)",
                    borderRadius:"4px", overflow:"hidden" }}>
                    <div style={{ width:`${lng.v}%`, height:"100%",
                      background:"var(--yellow)", borderRadius:"4px" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SKILLS SECTION ───────────────────────────────────────────────────────────
function SkillsSection() {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { setTimeout(() => setAnimated(true), 100); }, []);

  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center", padding:"80px 20px 160px",
      position:"relative", zIndex:2 }}>
      <div style={{ maxWidth:"900px", width:"100%", animation:"pop-in 0.5s ease" }}>
        <div style={{ textAlign:"center", marginBottom:"30px" }}>
          <div className="bangers-text" style={{
            display:"inline-block", background:"var(--yellow)",
            border:"5px solid var(--black)", borderRadius:"15px",
            padding:"12px 40px", fontSize:"36px",
            boxShadow:"5px 5px 0 var(--black)",
            textShadow:"2px 2px 0 var(--orange)",
          }}>
            ⚔️ STATS DU PERSONNAGE ⚔️
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(380px, 1fr))", gap:"16px" }}>
          {SKILLS.map((skill, i) => (
            <div key={skill.name} className="card-simpson"
              style={{
                background:"white", borderRadius:"12px", padding:"16px 20px",
                animation:`slide-in-left 0.4s ease ${i*0.07}s both`,
              }}
              onMouseEnter={() => sfx.hover()}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"10px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                  <span style={{ fontSize:"28px" }}>{skill.icon}</span>
                  <div>
                    <div className="bangers-text" style={{ fontSize:"20px" }}>{skill.name}</div>
                    <div style={{ fontSize:"11px", color:"#888", fontFamily:"'Press Start 2P',monospace" }}>{skill.type}</div>
                  </div>
                </div>
                <div style={{
                  background:skill.color, border:"3px solid var(--black)",
                  borderRadius:"8px", padding:"4px 10px",
                  fontFamily:"'Bangers',cursive", fontSize:"20px",
                  color:"white", minWidth:"56px", textAlign:"center",
                  boxShadow:"2px 2px 0 var(--black)",
                }}>
                  {skill.val}
                </div>
              </div>

              <div style={{ height:"16px", background:"#eee", border:"3px solid var(--black)",
                borderRadius:"8px", overflow:"hidden" }}>
                <div style={{
                  height:"100%",
                  background:`linear-gradient(to right, ${skill.color}, ${skill.color}88)`,
                  width: animated ? `${skill.val}%` : "0%",
                  transition:`width 1s ease ${i*0.1}s`,
                  borderRadius:"5px",
                  position:"relative",
                }}>
                  <div style={{
                    position:"absolute", right:"4px", top:"50%", transform:"translateY(-50%)",
                    width:"8px", height:"8px", background:"white",
                    borderRadius:"50%", opacity:0.8,
                  }} />
                </div>
              </div>

              {/* Stars rating */}
              <div style={{ marginTop:"6px", display:"flex", gap:"2px" }}>
                {Array.from({length:5}).map((_,si) => (
                  <span key={si} style={{
                    fontSize:"14px", opacity: si < Math.round(skill.val/20) ? 1 : 0.25,
                    animation: si < Math.round(skill.val/20) ? `star-twinkle ${1+si*0.2}s infinite ${si*0.1}s` : "none",
                  }}>⭐</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Total power */}
        <div style={{ textAlign:"center", marginTop:"24px" }}>
          <div className="card-simpson" style={{
            display:"inline-block", background:"var(--black)", color:"var(--yellow)",
            padding:"16px 40px", borderRadius:"12px", border:"4px solid var(--yellow)",
          }}>
            <span className="bangers-text" style={{ fontSize:"24px" }}>
              ⚡ PUISSANCE TOTALE : {Math.round(SKILLS.reduce((a,s)=>a+s.val,0)/SKILLS.length)}% ⚡
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PROJECTS / MAP SECTION ───────────────────────────────────────────────────
function ProjectsSection({ addScore }) {
  const [selected, setSelected] = useState(null);
  const [cleared, setCleared] = useState([]);

  const handleClear = (id) => {
    if (!cleared.includes(id)) {
      setCleared(c => [...c, id]);
      const proj = PROJECTS.find(p => p.id === id);
      addScore(proj.xpReward);
      sfx.levelup();
    }
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center", padding:"80px 20px 160px",
      position:"relative", zIndex:2 }}>

      {selected ? (
        /* Detail view */
        <div style={{
          maxWidth:"600px", width:"100%",
          animation:"pop-in 0.35s ease",
        }}>
          <div className="card-simpson" style={{
            background:selected.bgColor, padding:"30px",
            borderRadius:"16px", position:"relative",
          }}>
            <button onClick={() => { sfx.click(); setSelected(null); }}
              style={{ position:"absolute", top:"16px", right:"16px",
                background:"var(--red)", color:"white",
                border:"3px solid var(--black)", borderRadius:"8px",
                padding:"6px 12px", cursor:"pointer",
                fontFamily:"'Bangers',cursive", fontSize:"18px" }}>
              ✕ FERMER
            </button>

            <div style={{ textAlign:"center", marginBottom:"20px" }}>
              <div style={{ fontSize:"64px" }}>{selected.icon}</div>
              <h3 className="bangers-text" style={{ fontSize:"36px", color:selected.color,
                textShadow:"2px 2px 0 var(--black)" }}>{selected.name}</h3>
              <div className="bangers-text" style={{ fontSize:"18px", color:"#666" }}>{selected.type}</div>
            </div>

            <div style={{ background:"white", border:"3px solid var(--black)",
              borderRadius:"10px", padding:"16px", marginBottom:"16px" }}>
              <p style={{ fontFamily:"'Comic Neue',cursive", fontWeight:"700",
                fontSize:"16px", lineHeight:1.7 }}>{selected.desc}</p>
            </div>

            <div style={{ marginBottom:"16px" }}>
              <div className="bangers-text" style={{ fontSize:"18px", marginBottom:"8px" }}>
                🛠️ ARMES UTILISÉES
              </div>
              <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
                {selected.tech.map(t => (
                  <span key={t} style={{
                    background:selected.color, color:"white",
                    border:"2px solid var(--black)", borderRadius:"6px",
                    padding:"4px 12px",
                    fontFamily:"'Bangers',cursive", fontSize:"16px",
                  }}>{t}</span>
                ))}
              </div>
            </div>

            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div className="bangers-text" style={{ fontSize:"16px" }}>DIFFICULTÉ : {selected.difficulty}</div>
                <div className="bangers-text" style={{ fontSize:"16px", color:"var(--green)" }}>
                  🪙 RÉCOMPENSE : +{selected.xpReward} XP
                </div>
              </div>
              {!cleared.includes(selected.id) ? (
                <button className="simpson-btn"
                  style={{ background:"var(--green)", color:"white", fontSize:"20px" }}
                  onClick={() => handleClear(selected.id)}>
                  ✅ MISSION ACCOMPLIE !
                </button>
              ) : (
                <div className="bangers-text" style={{ color:"var(--green)", fontSize:"22px",
                  animation:"pulse-glow 1s infinite" }}>
                  ✅ COMPLÉTÉE !
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Map view */
        <div style={{ maxWidth:"900px", width:"100%", animation:"pop-in 0.5s ease" }}>
          <div style={{ textAlign:"center", marginBottom:"24px" }}>
            <div className="bangers-text" style={{
              display:"inline-block", background:"var(--yellow)",
              border:"5px solid var(--black)", borderRadius:"15px",
              padding:"12px 40px", fontSize:"36px",
              boxShadow:"5px 5px 0 var(--black)",
            }}>
              🗺️ CARTE DES QUÊTES 🗺️
            </div>
            <div className="pixel-text" style={{ fontSize:"9px", marginTop:"8px", color:"var(--black)" }}>
              {cleared.length}/{PROJECTS.length} quêtes terminées
            </div>
          </div>

          {/* Progress path */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center",
            gap:"0", marginBottom:"24px", overflowX:"auto", padding:"10px" }}>
            {PROJECTS.map((p, i) => (
              <div key={p.id} style={{ display:"flex", alignItems:"center" }}>
                <div
                  className="card-simpson"
                  onClick={() => { sfx.unlock(); setSelected(p); }}
                  onMouseEnter={() => sfx.hover()}
                  style={{
                    background: cleared.includes(p.id) ? "#E8F5E9" : p.bgColor,
                    borderRadius:"50%", width:"90px", height:"90px",
                    display:"flex", flexDirection:"column",
                    alignItems:"center", justifyContent:"center",
                    cursor:"pointer", position:"relative",
                    border: cleared.includes(p.id) ? "4px solid var(--green)" : "4px solid var(--black)",
                    flexShrink:0,
                    boxShadow: cleared.includes(p.id) ? "0 0 20px #4CAF50, 4px 4px 0 var(--black)" : "4px 4px 0 var(--black)",
                  }}>
                  <span style={{ fontSize:"32px" }}>{p.icon}</span>
                  {cleared.includes(p.id) && (
                    <div style={{ position:"absolute", top:"-8px", right:"-8px",
                      background:"var(--green)", border:"2px solid var(--black)",
                      borderRadius:"50%", width:"24px", height:"24px",
                      display:"flex", alignItems:"center", justifyContent:"center",
                      fontSize:"14px" }}>✅</div>
                  )}
                </div>
                {i < PROJECTS.length-1 && (
                  <div style={{
                    width:"50px", height:"6px",
                    background: cleared.includes(p.id) && cleared.includes(PROJECTS[i+1].id)
                      ? "var(--green)" : "var(--yellow-dark)",
                    border:"2px solid var(--black)",
                    position:"relative",
                  }}>
                    <div style={{ position:"absolute", top:"-10px", left:"50%",
                      transform:"translateX(-50%)", fontSize:"16px" }}>⬩</div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Cards grid */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:"16px" }}>
            {PROJECTS.map((p, i) => (
              <div key={p.id} className="card-simpson"
                onClick={() => { sfx.unlock(); setSelected(p); }}
                onMouseEnter={() => sfx.hover()}
                style={{
                  background: cleared.includes(p.id) ? "#E8F5E9" : p.bgColor,
                  borderRadius:"14px", padding:"20px", cursor:"pointer",
                  animation:`slide-in-up 0.4s ease ${i*0.1}s both`,
                  border: cleared.includes(p.id) ? "4px solid var(--green)" : "4px solid var(--black)",
                }}>
                <div style={{ display:"flex", alignItems:"center", gap:"12px", marginBottom:"10px" }}>
                  <span style={{ fontSize:"36px" }}>{p.icon}</span>
                  <div>
                    <div className="bangers-text" style={{ fontSize:"22px", color:p.color }}>{p.name}</div>
                    <div style={{ fontFamily:"'Press Start 2P',monospace", fontSize:"9px", color:"#666" }}>
                      {p.type}
                    </div>
                  </div>
                  {cleared.includes(p.id) && (
                    <div style={{ marginLeft:"auto", fontSize:"24px" }}>✅</div>
                  )}
                </div>

                <p style={{ fontFamily:"'Comic Neue',cursive", fontSize:"13px",
                  fontWeight:"700", color:"#444", marginBottom:"10px", lineHeight:1.5 }}>
                  {p.desc.slice(0,80)}...
                </p>

                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontSize:"13px", fontFamily:"'Bangers',cursive" }}>{p.difficulty}</span>
                  <span style={{ fontFamily:"'Bangers',cursive", fontSize:"16px", color:"var(--green)" }}>
                    +{p.xpReward} XP 🪙
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── CONTACT SECTION ──────────────────────────────────────────────────────────
function ContactSection({ addScore }) {
  const [form, setForm] = useState({ name:"", email:"", msg:"" });
  const [sent, setSent] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.msg) { sfx.error(); return; }
    sfx.levelup();
    setSent(true);
    addScore(500);
    setForm({ name:"", email:"", msg:"" });
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle = {
    width:"100%", padding:"12px 16px",
    fontFamily:"'Comic Neue',cursive", fontWeight:"700", fontSize:"16px",
    border:"3px solid var(--black)", borderRadius:"8px",
    background:"white", outline:"none",
    boxShadow:"3px 3px 0 var(--black)",
    transition:"transform 0.1s",
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center", padding:"80px 20px 160px",
      position:"relative", zIndex:2 }}>
      <div style={{ maxWidth:"800px", width:"100%", animation:"pop-in 0.5s ease" }}>
        <div style={{ textAlign:"center", marginBottom:"24px" }}>
          <div className="bangers-text" style={{
            display:"inline-block", background:"var(--yellow)",
            border:"5px solid var(--black)", borderRadius:"15px",
            padding:"12px 40px", fontSize:"36px",
            boxShadow:"5px 5px 0 var(--black)",
          }}>
            📜 ENVOYER UNE MISSION 📜
          </div>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"20px" }}>
          {/* Contact info */}
          <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
            {[
              { icon:"📧", label:"EMAIL", val:PLAYER.email, href:`mailto:${PLAYER.email}`, color:"#E3F2FD", border:"#1565C0" },
              { icon:"🐙", label:"GITHUB", val:"landry226", href:PLAYER.github, color:"#F3E5F5", border:"#6A1B9A" },
              { icon:"💬", label:"WHATSAPP", val:PLAYER.whatsapp, href:`https://wa.me/${PLAYER.whatsapp.replace(/\+/,"")}`, color:"#E8F5E9", border:"#2E7D32" },
            ].map(item => (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                style={{ textDecoration:"none" }}
                onMouseEnter={() => sfx.hover()}
                onClick={() => sfx.coin()}>
                <div className="card-simpson" style={{
                  background:item.color, padding:"16px 20px",
                  borderRadius:"12px", display:"flex", alignItems:"center", gap:"14px",
                  border:`4px solid ${item.border}`,
                }}>
                  <span style={{ fontSize:"32px" }}>{item.icon}</span>
                  <div>
                    <div className="pixel-text" style={{ fontSize:"9px", color:"#666" }}>{item.label}</div>
                    <div className="bangers-text" style={{ fontSize:"18px" }}>{item.val}</div>
                  </div>
                  <span style={{ marginLeft:"auto", fontSize:"20px" }}>→</span>
                </div>
              </a>
            ))}

            <div className="card-simpson" style={{
              background:"var(--yellow)", padding:"16px",
              borderRadius:"12px", border:"4px solid var(--black)", textAlign:"center" }}>
              <div style={{ fontSize:"40px", animation:"bounce 1.5s infinite" }}>🍩</div>
              <div className="bangers-text" style={{ fontSize:"16px", marginTop:"6px" }}>
                BONUS : +500 XP si tu envoies un message !
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="card-simpson" style={{
            background:"white", padding:"24px", borderRadius:"14px",
            border:"4px solid var(--black)",
          }}>
            {sent ? (
              <div style={{ textAlign:"center", padding:"40px 0", animation:"pop-in 0.4s ease" }}>
                <div style={{ fontSize:"64px", animation:"bounce 0.5s infinite" }}>🎉</div>
                <div className="bangers-text" style={{ fontSize:"28px", color:"var(--green)", marginTop:"12px" }}>
                  MISSION ENVOYÉE !
                </div>
                <div className="bangers-text" style={{ fontSize:"18px", color:"#666" }}>
                  +500 XP gagnés 🪙
                </div>
              </div>
            ) : (
              <form onSubmit={handleSend} style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
                <div className="bangers-text" style={{ fontSize:"22px", textAlign:"center",
                  color:"var(--orange)", marginBottom:"4px" }}>
                  ✉️ ENVOYER UNE QUÊTE
                </div>

                <input placeholder="🧙 Ton nom, aventurier..." value={form.name}
                  onChange={e => setForm({...form, name:e.target.value})}
                  style={inputStyle}
                  onFocus={e => { e.target.style.transform = "scale(1.02)"; sfx.hover(); }}
                  onBlur={e => e.target.style.transform = "scale(1)"} />

                <input type="email" placeholder="📧 Ton email..." value={form.email}
                  onChange={e => setForm({...form, email:e.target.value})}
                  style={inputStyle}
                  onFocus={e => { e.target.style.transform = "scale(1.02)"; sfx.hover(); }}
                  onBlur={e => e.target.style.transform = "scale(1)"} />

                <textarea placeholder="📜 Ta mission / message..." value={form.msg}
                  onChange={e => setForm({...form, msg:e.target.value})}
                  rows={5}
                  style={{ ...inputStyle, resize:"vertical" }}
                  onFocus={e => { e.target.style.transform = "scale(1.02)"; sfx.hover(); }}
                  onBlur={e => e.target.style.transform = "scale(1)"} />

                <button type="submit" className="simpson-btn"
                  style={{ background:"var(--orange)", color:"white",
                    fontSize:"20px", padding:"14px", width:"100%",
                    animation:"pulse-glow 2s infinite" }}>
                  🚀 ENVOYER LA QUÊTE !
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MINI GAME ────────────────────────────────────────────────────────────────
function MiniGame({ addScore, onClose }) {
  const [pos, setPos] = useState(50);
  const [targets, setTargets] = useState([]);
  const [gameScore, setGameScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    const spawnInterval = setInterval(() => {
      if (!running) return;
      setTargets(t => [...t.slice(-8), {
        id: Date.now(),
        x: Math.random() * 80 + 10,
        y: Math.random() * 60 + 10,
      }]);
    }, 1000);

    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { setRunning(false); clearInterval(timer); clearInterval(spawnInterval); return 0; }
        return t - 1;
      });
    }, 1000);

    return () => { clearInterval(spawnInterval); clearInterval(timer); };
  }, [running]);

  const catchTarget = (id) => {
    sfx.coin();
    setTargets(t => t.filter(x => x.id !== id));
    setGameScore(s => s + 100);
  };

  const handleClose = () => {
    addScore(gameScore);
    sfx.levelup();
    onClose();
  };

  return (
    <div style={{ position:"fixed", inset:0, zIndex:200,
      background:"rgba(0,0,0,0.85)", display:"flex",
      alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:"var(--yellow)", border:"6px solid var(--black)",
        borderRadius:"20px", padding:"24px", width:"90%", maxWidth:"600px",
        boxShadow:"10px 10px 0 var(--black)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"16px" }}>
          <div className="bangers-text" style={{ fontSize:"28px" }}>🍩 ATTRAPE LES DONUTS !</div>
          <div style={{ display:"flex", gap:"10px" }}>
            <span className="pixel-text" style={{ fontSize:"10px", background:"var(--orange)",
              color:"white", padding:"6px 12px", borderRadius:"6px", border:"2px solid var(--black)" }}>
              ⏱ {timeLeft}s
            </span>
            <span className="pixel-text" style={{ fontSize:"10px", background:"var(--blue-dark)",
              color:"white", padding:"6px 12px", borderRadius:"6px", border:"2px solid var(--black)" }}>
              🪙 {gameScore}
            </span>
          </div>
        </div>

        <div style={{ position:"relative", width:"100%", height:"300px",
          background:"linear-gradient(to bottom, #87CEEB, #98FB98)",
          border:"4px solid var(--black)", borderRadius:"12px", overflow:"hidden",
          cursor:"crosshair" }}>

          {running && targets.map(t => (
            <div key={t.id}
              onClick={() => catchTarget(t.id)}
              style={{
                position:"absolute",
                left:`${t.x}%`, top:`${t.y}%`,
                transform:"translate(-50%,-50%)",
                fontSize:"36px", cursor:"pointer",
                animation:"bounce 0.5s infinite, coin-spin 2s infinite",
                filter:"drop-shadow(2px 2px 0 var(--black))",
                zIndex:10,
              }}>🍩</div>
          ))}

          {!running && (
            <div style={{ position:"absolute", inset:0, display:"flex",
              flexDirection:"column", alignItems:"center", justifyContent:"center",
              background:"rgba(0,0,0,0.6)" }}>
              <div style={{ fontSize:"60px", animation:"bounce 1s infinite" }}>🏆</div>
              <div className="bangers-text" style={{ fontSize:"36px", color:"var(--yellow)" }}>
                GAME OVER !
              </div>
              <div className="bangers-text" style={{ fontSize:"24px", color:"white" }}>
                Score : {gameScore} pts 🪙
              </div>
              <button className="simpson-btn" style={{ marginTop:"16px",
                background:"var(--green)", color:"white", fontSize:"20px" }}
                onClick={handleClose}>
                ✅ RÉCLAMER +{gameScore} XP !
              </button>
            </div>
          )}
        </div>

        {running && (
          <button className="simpson-btn" style={{ marginTop:"14px",
            background:"var(--red)", color:"white", width:"100%", fontSize:"16px" }}
            onClick={handleClose}>
            ✕ ABANDONNER
          </button>
        )}
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [section, setSection] = useState("hero");
  const [score, setScore] = useState(0);
  const [showGame, setShowGame] = useState(false);

  useEffect(() => { injectStyles(); }, []);

  const addScore = useCallback((pts) => {
    setScore(s => s + pts);
    sfx.coin();
  }, []);

  return (
    <div style={{ minHeight:"100vh", background:"var(--blue-sky)", position:"relative" }}>
      <Clouds />
      <HUD score={score} section={section} />

      {/* Content */}
      <div style={{ position:"relative", zIndex:2 }}>
        {section === "hero" && <HeroSection setSection={setSection} />}
        {section === "about" && <AboutSection />}
        {section === "skills" && <SkillsSection />}
        {section === "projects" && <ProjectsSection addScore={addScore} />}
        {section === "contact" && <ContactSection addScore={addScore} />}
      </div>

      {/* Floating mini-game btn */}
      <button
        onClick={() => { sfx.click(); setShowGame(true); }}
        style={{
          position:"fixed", bottom:"140px", right:"20px", zIndex:100,
          background:"var(--yellow)", border:"4px solid var(--black)",
          borderRadius:"50%", width:"64px", height:"64px",
          fontSize:"28px", cursor:"pointer",
          boxShadow:"4px 4px 0 var(--black)",
          animation:"bounce 2s infinite",
          transition:"transform 0.1s",
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.15)"; sfx.hover(); }}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        title="Mini-Jeu !">
        🎮
      </button>

      <NavBar active={section} setActive={setSection} />

      {showGame && (
        <MiniGame
          addScore={addScore}
          onClose={() => setShowGame(false)}
        />
      )}
    </div>
  );
}
