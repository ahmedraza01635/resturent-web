import { useState, useEffect, useRef, useCallback } from "react";

// ─── THEME PRESETS ───────────────────────────────────────────────────────────
const THEMES = {
  ember: {
    name: "Ember & Ash",
    bg: "#0D0B07", surface: "#1A1712", card: "#221E17",
    border: "rgba(201,168,76,0.18)", accent: "#C9A84C",
    accentLight: "#E8C97A", text: "#F5EDD6", muted: "rgba(245,237,214,0.5)",
    hero: "radial-gradient(ellipse at 20% 50%,rgba(139,58,26,.35) 0%,transparent 60%),radial-gradient(ellipse at 80% 20%,rgba(201,168,76,.1) 0%,transparent 50%)",
    font: "'Cormorant Garamond', serif",
    bodyFont: "'Jost', sans-serif",
    gfont: "Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400",
  },
  ocean: {
    name: "Azure Tide",
    bg: "#050D17", surface: "#0A1628", card: "#0F1F38",
    border: "rgba(56,189,248,.18)", accent: "#38BDF8",
    accentLight: "#7DD3FC", text: "#E0F2FE", muted: "rgba(224,242,254,0.5)",
    hero: "radial-gradient(ellipse at 30% 60%,rgba(14,116,144,.4) 0%,transparent 60%),radial-gradient(ellipse at 75% 25%,rgba(56,189,248,.12) 0%,transparent 50%)",
    font: "'Playfair Display', serif",
    bodyFont: "'DM Sans', sans-serif",
    gfont: "Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@200;300;400",
  },
  forest: {
    name: "Verdant Table",
    bg: "#060E09", surface: "#0C1A0F", card: "#112415",
    border: "rgba(74,222,128,.15)", accent: "#4ADE80",
    accentLight: "#86EFAC", text: "#ECFDF5", muted: "rgba(236,253,245,0.5)",
    hero: "radial-gradient(ellipse at 25% 55%,rgba(21,128,61,.35) 0%,transparent 60%),radial-gradient(ellipse at 70% 30%,rgba(74,222,128,.1) 0%,transparent 50%)",
    font: "'Libre Baskerville', serif",
    bodyFont: "'Nunito', sans-serif",
    gfont: "Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Nunito:wght@200;300;400",
  },
  rose: {
    name: "La Maison Rose",
    bg: "#120709", surface: "#1E0D11", card: "#28111A",
    border: "rgba(244,114,182,.18)", accent: "#F472B6",
    accentLight: "#F9A8D4", text: "#FDF2F8", muted: "rgba(253,242,248,0.5)",
    hero: "radial-gradient(ellipse at 30% 55%,rgba(157,23,77,.35) 0%,transparent 60%),radial-gradient(ellipse at 72% 25%,rgba(244,114,182,.1) 0%,transparent 50%)",
    font: "'Bodoni Moda', serif",
    bodyFont: "'Raleway', sans-serif",
    gfont: "Bodoni+Moda:ital,wght@0,400;0,700;1,400&family=Raleway:wght@200;300;400",
  },
};

// ─── EDITABLE DATA ───────────────────────────────────────────────────────────
const DEFAULT_DATA = {
  restaurantName: "Ember & Ash",
  tagline: "Where fire meets flavour",
  subtitle: "Fine Dining · Est. 2019 · Karachi",
  heroBtn1: "Reserve Tonight",
  heroBtn2: "View Menu",
  about: "Born from a reverence for open-flame cooking, we offer Karachi's most intimate fine-dining experience. Every dish begins where it always has — with fire, patience, and a relentless pursuit of the extraordinary.",
  stats: [
    { num: "12", label: "Course Menu" },
    { num: "98%", label: "Satisfaction" },
    { num: "5★", label: "Michelin" },
    { num: "6yr", label: "Excellence" },
  ],
  address: "12 Sunset Blvd, DHA Phase VI, Karachi",
  hours: "Tue–Sun · 7 PM – 11:30 PM",
  phone: "+92 21 3456 7890",
  email: "hello@emberandash.pk",
  menuItems: [
    { id: 1, cat: "mains", emoji: "🥩", name: "Ember-Kissed Wagyu", desc: "A5 wagyu charred over binchotan coal with bone marrow jus.", price: "8,400", badge: "Signature" },
    { id: 2, cat: "mains", emoji: "🐟", name: "Cedar-Smoked Sea Bass", desc: "Wild-caught sea bass slow-smoked on cedar with saffron beurre blanc.", price: "5,200", badge: "Chef's Pick" },
    { id: 3, cat: "mains", emoji: "🍖", name: "Slow-Roasted Lamb Rack", desc: "48-hour marinated lamb with pomegranate reduction.", price: "6,800", badge: "" },
    { id: 4, cat: "mains", emoji: "🌿", name: "Truffle Forest Risotto", desc: "Black truffle over Arborio rice with wild porcini broth.", price: "4,600", badge: "Veg" },
    { id: 5, cat: "starters", emoji: "🥗", name: "Burrata & Heirloom", desc: "Imported burrata, heirloom tomatoes, smoked basil oil.", price: "2,400", badge: "" },
    { id: 6, cat: "starters", emoji: "🦪", name: "Oysters Rockefeller", desc: "Six Gillardeau oysters, broiled with Pernod cream.", price: "3,800", badge: "Seasonal" },
    { id: 7, cat: "starters", emoji: "🦞", name: "Lobster Bisque", desc: "Daily lobster bisque finished with crème fraîche.", price: "1,800", badge: "Daily" },
    { id: 8, cat: "desserts", emoji: "🍮", name: "Flambéed Crème Brûlée", desc: "Classic vanilla bean custard torched tableside.", price: "1,600", badge: "Signature" },
    { id: 9, cat: "desserts", emoji: "🍫", name: "Molten Valrhona Cake", desc: "72% dark chocolate fondant with burnt caramel ice cream.", price: "1,900", badge: "" },
  ],
};

// ─── ANIMATION HOOK ──────────────────────────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ─── SMOOTH SCROLL HOOK ──────────────────────────────────────────────────────
function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const h = () => setY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return y;
}

// ─── FONT LOADER ─────────────────────────────────────────────────────────────
function useFont(gfont) {
  useEffect(() => {
    const id = "gfont-link";
    let el = document.getElementById(id);
    if (!el) { el = document.createElement("link"); el.id = id; el.rel = "stylesheet"; document.head.appendChild(el); }
    el.href = `https://fonts.googleapis.com/css2?family=${gfont}&display=swap`;
  }, [gfont]);
}

// ─── CUSTOMIZER PANEL ────────────────────────────────────────────────────────
function Customizer({ data, setData, theme, setTheme, open, setOpen }) {
  const t = THEMES[theme];
  const [tab, setTab] = useState("theme");

  const field = (label, key, isArea = false) => (
    <div style={{ marginBottom: 12 }}>
      <label style={{ display: "block", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: t.accent, marginBottom: 4 }}>{label}</label>
      {isArea
        ? <textarea value={data[key]} onChange={e => setData(p => ({ ...p, [key]: e.target.value }))}
            style={{ width: "100%", background: t.bg, border: `1px solid ${t.border}`, color: t.text, padding: "8px 10px", fontSize: 12, fontFamily: t.bodyFont, borderRadius: 6, resize: "vertical", minHeight: 70, outline: "none" }} />
        : <input value={data[key]} onChange={e => setData(p => ({ ...p, [key]: e.target.value }))}
            style={{ width: "100%", background: t.bg, border: `1px solid ${t.border}`, color: t.text, padding: "8px 10px", fontSize: 12, fontFamily: t.bodyFont, borderRadius: 6, outline: "none" }} />
      }
    </div>
  );

  return (
    <>
      {/* Toggle button */}
      <button onClick={() => setOpen(p => !p)} style={{
        position: "fixed", top: "50%", right: open ? 320 : 0, transform: "translateY(-50%)",
        zIndex: 1000, background: t.accent, color: t.bg, border: "none",
        padding: "12px 10px", cursor: "pointer", borderRadius: "8px 0 0 8px",
        fontSize: 18, fontWeight: 700, transition: "right 0.4s cubic-bezier(.23,1,.32,1)",
        boxShadow: "-4px 0 20px rgba(0,0,0,0.4)",
        writingMode: "vertical-rl", letterSpacing: "0.1em",
      }}>
        {open ? "✕" : "✎"}
      </button>

      {/* Panel */}
      <div style={{
        position: "fixed", top: 0, right: open ? 0 : -320, width: 320, height: "100vh",
        background: t.surface, borderLeft: `1px solid ${t.border}`,
        zIndex: 999, overflowY: "auto", transition: "right 0.4s cubic-bezier(.23,1,.32,1)",
        padding: "1.5rem", boxShadow: open ? "-8px 0 40px rgba(0,0,0,0.6)" : "none",
      }}>
        <p style={{ fontFamily: t.font, fontSize: 22, color: t.accent, marginBottom: 4 }}>Customize</p>
        <p style={{ fontFamily: t.bodyFont, fontSize: 11, color: t.muted, marginBottom: 20, letterSpacing: "0.1em" }}>Live edits · No reload needed</p>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 2, marginBottom: 20, borderBottom: `1px solid ${t.border}`, paddingBottom: 12 }}>
          {["theme", "info", "menu"].map(tb => (
            <button key={tb} onClick={() => setTab(tb)} style={{
              flex: 1, padding: "6px 0", background: tab === tb ? `${t.accent}22` : "transparent",
              border: `1px solid ${tab === tb ? t.accent : t.border}`,
              color: tab === tb ? t.accent : t.muted, cursor: "pointer", fontSize: 10,
              letterSpacing: "0.15em", textTransform: "uppercase", borderRadius: 4,
              fontFamily: t.bodyFont, transition: "all 0.2s",
            }}>{tb}</button>
          ))}
        </div>

        {tab === "theme" && (
          <div>
            <p style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: t.muted, marginBottom: 12 }}>Color Theme</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
              {Object.entries(THEMES).map(([key, th]) => (
                <button key={key} onClick={() => setTheme(key)} style={{
                  padding: "10px 8px", background: th.bg, border: `2px solid ${theme === key ? th.accent : th.border}`,
                  cursor: "pointer", borderRadius: 8, transition: "border-color 0.2s",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: th.accent, boxShadow: `0 0 12px ${th.accent}60` }} />
                  <span style={{ fontFamily: th.font, fontSize: 11, color: th.text }}>{th.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "info" && (
          <div>
            {field("Restaurant Name", "restaurantName")}
            {field("Tagline", "tagline")}
            {field("Subtitle", "subtitle")}
            {field("Hero Button 1", "heroBtn1")}
            {field("Hero Button 2", "heroBtn2")}
            {field("About Text", "about", true)}
            {field("Address", "address")}
            {field("Hours", "hours")}
            {field("Phone", "phone")}
            {field("Email", "email")}
          </div>
        )}

        {tab === "menu" && (
          <div>
            <p style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: t.muted, marginBottom: 12 }}>Menu Items</p>
            {data.menuItems.map((item, i) => (
              <div key={item.id} style={{ background: t.card, borderRadius: 8, padding: 12, marginBottom: 8, border: `1px solid ${t.border}` }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                  <input value={item.emoji} onChange={e => setData(p => ({ ...p, menuItems: p.menuItems.map((m, j) => j === i ? { ...m, emoji: e.target.value } : m) }))}
                    style={{ width: 40, background: t.bg, border: `1px solid ${t.border}`, color: t.text, padding: "4px 6px", borderRadius: 4, fontSize: 14, textAlign: "center", outline: "none" }} />
                  <input value={item.name} onChange={e => setData(p => ({ ...p, menuItems: p.menuItems.map((m, j) => j === i ? { ...m, name: e.target.value } : m) }))}
                    style={{ flex: 1, background: t.bg, border: `1px solid ${t.border}`, color: t.text, padding: "4px 8px", borderRadius: 4, fontSize: 12, fontFamily: t.bodyFont, outline: "none" }} />
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <input value={item.price} onChange={e => setData(p => ({ ...p, menuItems: p.menuItems.map((m, j) => j === i ? { ...m, price: e.target.value } : m) }))}
                    placeholder="Price" style={{ width: 80, background: t.bg, border: `1px solid ${t.border}`, color: t.accent, padding: "4px 8px", borderRadius: 4, fontSize: 12, outline: "none" }} />
                  <select value={item.cat} onChange={e => setData(p => ({ ...p, menuItems: p.menuItems.map((m, j) => j === i ? { ...m, cat: e.target.value } : m) }))}
                    style={{ flex: 1, background: t.bg, border: `1px solid ${t.border}`, color: t.muted, padding: "4px 8px", borderRadius: 4, fontSize: 11, outline: "none" }}>
                    <option value="mains">Mains</option>
                    <option value="starters">Starters</option>
                    <option value="desserts">Desserts</option>
                  </select>
                  <button onClick={() => setData(p => ({ ...p, menuItems: p.menuItems.filter((_, j) => j !== i) }))}
                    style={{ padding: "4px 8px", background: "rgba(220,38,38,.15)", border: "1px solid rgba(220,38,38,.3)", color: "#EF4444", cursor: "pointer", borderRadius: 4, fontSize: 12 }}>✕</button>
                </div>
              </div>
            ))}
            <button onClick={() => setData(p => ({ ...p, menuItems: [...p.menuItems, { id: Date.now(), cat: "mains", emoji: "🍽️", name: "New Dish", desc: "Description here", price: "0", badge: "" }] }))}
              style={{ width: "100%", padding: "10px", background: `${t.accent}15`, border: `1px dashed ${t.accent}60`, color: t.accent, cursor: "pointer", borderRadius: 6, fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", fontFamily: t.bodyFont }}>
              + Add Item
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ─── ANIMATED COUNTER ────────────────────────────────────────────────────────
function Counter({ val }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useInView(0.3);
  useEffect(() => {
    if (!visible) return;
    const num = parseFloat(val.replace(/[^0-9.]/g, ""));
    if (isNaN(num)) return;
    let start = 0; const dur = 1200; const step = 16;
    const inc = num / (dur / step);
    const timer = setInterval(() => {
      start += inc;
      if (start >= num) { setCount(num); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [visible, val]);
  const suffix = val.replace(/[0-9.]/g, "");
  return <span ref={ref}>{visible ? count + suffix : "0"}</span>;
}

// ─── MARQUEE ─────────────────────────────────────────────────────────────────
function Marquee({ name, t }) {
  const words = ["Wood-Fire Cooking", "Seasonal Ingredients", "Craft Cocktails", "Live Jazz", "Private Dining", name, "Fine Dining"];
  const items = [...words, ...words];
  return (
    <div style={{ overflow: "hidden", borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}`, padding: "14px 0", background: t.surface }}>
      <div style={{ display: "flex", gap: "2.5rem", width: "max-content", animation: "marquee 28s linear infinite" }}>
        {items.map((w, i) => (
          <span key={i} style={{ fontFamily: t.font, fontSize: "1rem", fontStyle: "italic", color: `${t.accent}90`, whiteSpace: "nowrap", fontWeight: 300 }}>
            {w} <span style={{ color: t.accent, fontStyle: "normal", margin: "0 4px" }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────
function Nav({ data, t, scrollY }) {
  const scrolled = scrollY > 60;
  const scroll = id => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: scrolled ? "0.9rem 3rem" : "1.6rem 3rem",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      background: scrolled ? `${t.bg}f0` : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? `1px solid ${t.border}` : "none",
      transition: "all 0.4s cubic-bezier(.23,1,.32,1)",
    }}>
      <span style={{ fontFamily: t.font, fontSize: "1.4rem", fontWeight: 300, color: t.accent, letterSpacing: "0.12em" }}>{data.restaurantName}</span>
      <div style={{ display: "flex", gap: "2rem" }}>
        {["about", "menu", "experience", "reservation"].map(id => (
          <button key={id} onClick={() => scroll(id)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: t.bodyFont, fontSize: "0.72rem", letterSpacing: "0.2em",
            textTransform: "uppercase", color: t.muted,
            transition: "color 0.3s", padding: "4px 0",
          }}
            onMouseEnter={e => e.target.style.color = t.text}
            onMouseLeave={e => e.target.style.color = t.muted}>
            {id}
          </button>
        ))}
      </div>
      <button onClick={() => scroll("reservation")} style={{
        fontFamily: t.bodyFont, fontSize: "0.68rem", letterSpacing: "0.2em",
        textTransform: "uppercase", color: t.accent,
        border: `1px solid ${t.border}`, padding: "0.55rem 1.4rem",
        background: "transparent", cursor: "pointer", transition: "all 0.3s",
      }}
        onMouseEnter={e => { e.target.style.background = `${t.accent}18`; e.target.style.borderColor = t.accent; }}
        onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = t.border; }}>
        Reserve
      </button>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero({ data, t }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);
  const reveal = (delay = 0) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(40px)",
    transition: `opacity 1.1s ${delay}s cubic-bezier(.23,1,.32,1), transform 1.1s ${delay}s cubic-bezier(.23,1,.32,1)`,
  });
  const scroll = id => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };

  return (
    <section id="home" style={{ minHeight: "100vh", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: t.hero }} />
      {/* Animated grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(${t.border} 1px,transparent 1px),linear-gradient(90deg,${t.border} 1px,transparent 1px)`,
        backgroundSize: "80px 80px", opacity: 0.5,
        animation: "gridPulse 8s ease-in-out infinite alternate",
      }} />
      {/* Floating orbs */}
      {[0,1,2].map(i => (
        <div key={i} style={{
          position: "absolute",
          width: [300,200,150][i], height: [300,200,150][i],
          borderRadius: "50%",
          background: `radial-gradient(circle,${t.accent}18,transparent 70%)`,
          left: ["10%","65%","40%"][i], top: ["20%","10%","65%"][i],
          animation: `orb${i} ${[9,7,11][i]}s ease-in-out infinite alternate`,
          filter: "blur(20px)",
        }} />
      ))}
      <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 2rem" }}>
        <p style={{ ...reveal(0.15), fontFamily: t.bodyFont, fontSize: "0.68rem", letterSpacing: "0.35em", textTransform: "uppercase", color: t.accent, marginBottom: "1.2rem" }}>{data.subtitle}</p>
        <h1 style={{ ...reveal(0.05), fontFamily: t.font, fontSize: "clamp(4.5rem,11vw,10rem)", fontWeight: 300, lineHeight: 0.9, letterSpacing: "-0.02em", marginBottom: "1rem" }}>
          {data.restaurantName.split(" ").map((w, i) => (
            <span key={i} style={{ display: "block", color: i % 2 === 1 ? t.accentLight : t.text, fontStyle: i % 2 === 1 ? "italic" : "normal" }}>{w}</span>
          ))}
        </h1>
        <p style={{ ...reveal(0.3), fontFamily: t.bodyFont, fontSize: "0.8rem", fontWeight: 200, letterSpacing: "0.3em", textTransform: "uppercase", color: t.muted, marginBottom: "2.5rem" }}>{data.tagline}</p>
        <div style={{ ...reveal(0.45), display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => scroll("reservation")} style={{
            background: t.accent, color: t.bg, border: "none", padding: "1rem 2.5rem",
            fontFamily: t.bodyFont, fontSize: "0.72rem", fontWeight: 400, letterSpacing: "0.2em",
            textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s",
          }}
            onMouseEnter={e => { e.target.style.background = t.accentLight; e.target.style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { e.target.style.background = t.accent; e.target.style.transform = "translateY(0)"; }}>
            {data.heroBtn1}
          </button>
          <button onClick={() => scroll("menu")} style={{
            background: "transparent", color: t.text, border: `1px solid ${t.border}`, padding: "1rem 2.5rem",
            fontFamily: t.bodyFont, fontSize: "0.72rem", fontWeight: 300, letterSpacing: "0.2em",
            textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s",
          }}
            onMouseEnter={e => { e.target.style.borderColor = t.text; e.target.style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { e.target.style.borderColor = t.border; e.target.style.transform = "translateY(0)"; }}>
            {data.heroBtn2}
          </button>
        </div>
      </div>
      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem", ...reveal(0.8) }}>
        <span style={{ fontFamily: t.bodyFont, fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: `${t.muted}80` }}>Scroll</span>
        <div style={{ width: 1, height: 50, background: `linear-gradient(to bottom,${t.accent},transparent)`, animation: "scrollDrop 2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────
function About({ data, t }) {
  const [ref, vis] = useInView();
  const anim = (delay = 0) => ({
    opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(30px)",
    transition: `opacity 0.9s ${delay}s, transform 0.9s ${delay}s cubic-bezier(.23,1,.32,1)`,
  });

  return (
    <section id="about" ref={ref} style={{ background: t.surface, padding: "8rem 4rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
      <div>
        <p style={{ ...anim(0), fontFamily: t.bodyFont, fontSize: "0.65rem", letterSpacing: "0.35em", textTransform: "uppercase", color: t.accent, marginBottom: "0.75rem" }}>Our Story</p>
        <h2 style={{ ...anim(0.08), fontFamily: t.font, fontSize: "clamp(2.2rem,4vw,3.8rem)", fontWeight: 300, lineHeight: 1.05, marginBottom: "1.5rem" }}>
          Crafted with<br /><em style={{ color: t.accentLight }}>fire & soul</em>
        </h2>
        <p style={{ ...anim(0.18), fontFamily: t.bodyFont, fontSize: "1rem", fontWeight: 200, lineHeight: 1.9, color: t.muted, marginBottom: "2.5rem" }}>{data.about}</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
          {data.stats.map((s, i) => (
            <div key={i} style={{ ...anim(0.25 + i * 0.08), background: t.card, padding: "1.75rem 1.5rem" }}>
              <div style={{ fontFamily: t.font, fontSize: "2.8rem", fontWeight: 300, color: t.accent, lineHeight: 1 }}>
                <Counter val={s.num} />
              </div>
              <div style={{ fontFamily: t.bodyFont, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: t.muted, marginTop: "0.4rem" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Animated visual */}
      <div style={{ ...anim(0.2), position: "relative", height: 520 }}>
        <div style={{ position: "absolute", inset: 0, background: t.card, overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 40% 70%,${t.accent}20,transparent 60%)` }} />
          {/* Orbiting ring */}
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 280, height: 280, borderRadius: "50%", border: `1px dashed ${t.border}`, animation: "spinSlow 40s linear infinite" }} />
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 180, height: 180, borderRadius: "50%", border: `1px solid ${t.border}40` }} />
          {/* Center plate */}
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 120, height: 120, borderRadius: "50%", background: t.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem", border: `1px solid ${t.border}`, animation: "bobSlow 5s ease-in-out infinite" }}>🍽️</div>
          {/* Flame strips */}
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{
              position: "absolute", bottom: 0, width: 2 + (i % 2), borderRadius: "2px 2px 0 0",
              left: `${30 + i * 8}%`,
              height: [160, 220, 140, 190, 120, 200][i],
              background: `linear-gradient(to top,${t.accent},${t.accentLight}60,transparent)`,
              animation: `flame ${1.5 + i * 0.3}s ease-in-out infinite alternate`,
              animationDelay: `${i * 0.2}s`,
              transformOrigin: "bottom",
            }} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── MENU ────────────────────────────────────────────────────────────────────
function Menu({ data, t }) {
  const [ref, vis] = useInView();
  const [cat, setCat] = useState("mains");
  const cats = ["mains", "starters", "desserts"];
  const filtered = data.menuItems.filter(m => m.cat === cat);

  return (
    <section id="menu" ref={ref} style={{ background: t.bg, padding: "8rem 4rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3.5rem", flexWrap: "wrap", gap: "1.5rem" }}>
        <div>
          <p style={{ opacity: vis?1:0, transform: vis?"none":"translateY(20px)", transition:"all 0.8s", fontFamily: t.bodyFont, fontSize: "0.65rem", letterSpacing: "0.35em", textTransform: "uppercase", color: t.accent, marginBottom: "0.75rem" }}>Seasonal Selections</p>
          <h2 style={{ opacity: vis?1:0, transform: vis?"none":"translateY(25px)", transition:"all 0.9s 0.08s", fontFamily: t.font, fontSize: "clamp(2.2rem,4vw,3.8rem)", fontWeight: 300 }}>
            The <em style={{ color: t.accentLight }}>Menu</em>
          </h2>
        </div>
        <div style={{ display: "flex", border: `1px solid ${t.border}` }}>
          {cats.map((c, i) => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: "0.65rem 1.5rem", fontFamily: t.bodyFont, fontSize: "0.68rem",
              letterSpacing: "0.18em", textTransform: "uppercase", cursor: "pointer",
              background: cat === c ? `${t.accent}18` : "transparent",
              color: cat === c ? t.accent : t.muted, border: "none",
              borderRight: i < cats.length - 1 ? `1px solid ${t.border}` : "none",
              transition: "all 0.25s",
            }}>{c}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2 }}>
        {filtered.map((item, i) => (
          <MenuCard key={item.id} item={item} t={t} delay={i * 0.07} vis={vis} />
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "4rem", color: t.muted, fontFamily: t.bodyFont }}>No items in this category. Add some in the customizer →</div>
        )}
      </div>
    </section>
  );
}

function MenuCard({ item, t, delay, vis }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? t.card : t.surface, padding: "2.25rem 2rem",
        opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.75s ${delay}s, transform 0.75s ${delay}s cubic-bezier(.23,1,.32,1), background 0.35s`,
        position: "relative", overflow: "hidden", cursor: "default",
      }}>
      {hov && <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg,${t.accent}08,transparent 60%)`, pointerEvents: "none" }} />}
      <span style={{ fontSize: "2rem", display: "block", marginBottom: "0.875rem", transition: "transform 0.4s", transform: hov ? "scale(1.15)" : "scale(1)" }}>{item.emoji}</span>
      <div style={{ fontFamily: t.font, fontSize: "1.4rem", fontWeight: 300, marginBottom: "0.4rem", color: t.text }}>{item.name}</div>
      <div style={{ fontFamily: t.bodyFont, fontSize: "0.8rem", fontWeight: 200, lineHeight: 1.7, color: t.muted }}>{item.desc}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1.5rem", paddingTop: "1.25rem", borderTop: `1px solid ${t.border}` }}>
        <span style={{ fontFamily: t.font, fontSize: "1.35rem", fontWeight: 300, color: t.accent }}>PKR {item.price}</span>
        {item.badge && <span style={{ fontFamily: t.bodyFont, fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", padding: "0.28rem 0.7rem", background: `${t.accent}12`, color: t.accent, border: `1px solid ${t.border}` }}>{item.badge}</span>}
      </div>
    </div>
  );
}

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────
function Experience({ t }) {
  const [ref, vis] = useInView();
  const items = [
    { icon: "🔥", title: "Open Flame Kitchen", desc: "Watch our chefs command fire in a fully open kitchen — theater and cuisine as one." },
    { icon: "🍷", title: "Sommelier Service", desc: "A curated cellar of 400+ labels, paired with precision by our award-winning sommelier." },
    { icon: "🎶", title: "Live Jazz Thursdays", desc: "Every Thursday, musicians set the mood for an unforgettable evening." },
    { icon: "🌙", title: "Private Dining", desc: "An intimate 12-seat private room for celebrations, corporate dinners, or proposals." },
  ];
  return (
    <section id="experience" ref={ref} style={{ background: t.surface, padding: "8rem 4rem" }}>
      <p style={{ opacity: vis?1:0, transition:"all 0.8s", fontFamily: t.bodyFont, fontSize: "0.65rem", letterSpacing: "0.35em", textTransform: "uppercase", color: t.accent, marginBottom: "0.75rem" }}>What We Offer</p>
      <h2 style={{ opacity: vis?1:0, transition:"all 0.9s 0.08s", fontFamily: t.font, fontSize: "clamp(2.2rem,4vw,3.8rem)", fontWeight: 300, marginBottom: "3.5rem" }}>
        The <em style={{ color: t.accentLight }}>Experience</em>
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 2 }}>
        {items.map((it, i) => (
          <div key={i} style={{
            background: t.card, padding: "2.5rem 1.75rem", textAlign: "center",
            opacity: vis?1:0, transform: vis?"none":"translateY(30px)",
            transition: `opacity 0.7s ${0.1+i*0.12}s, transform 0.7s ${0.1+i*0.12}s cubic-bezier(.23,1,.32,1)`,
          }}>
            <span style={{ fontSize: "2.5rem", display: "block", marginBottom: "1.2rem", animation: `bob${i} 4s ease-in-out infinite`, animationDelay: `${i}s` }}>{it.icon}</span>
            <div style={{ fontFamily: t.font, fontSize: "1.25rem", fontWeight: 300, marginBottom: "0.75rem" }}>{it.title}</div>
            <p style={{ fontFamily: t.bodyFont, fontSize: "0.8rem", fontWeight: 200, lineHeight: 1.7, color: t.muted }}>{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── RESERVATION ─────────────────────────────────────────────────────────────
function Reservation({ data, t }) {
  const [ref, vis] = useInView();
  const [form, setForm] = useState({ first: "", last: "", date: "", time: "7:00 PM", guests: "2 Guests", phone: "" });
  const [sent, setSent] = useState(false);

  const anim = (delay = 0) => ({
    opacity: vis?1:0, transform: vis?"none":"translateY(25px)",
    transition: `opacity 0.85s ${delay}s, transform 0.85s ${delay}s cubic-bezier(.23,1,.32,1)`,
  });

  return (
    <section id="reservation" ref={ref} style={{ background: t.bg, padding: "8rem 4rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
      <div>
        <p style={{ ...anim(0), fontFamily: t.bodyFont, fontSize: "0.65rem", letterSpacing: "0.35em", textTransform: "uppercase", color: t.accent, marginBottom: "0.75rem" }}>Join Us</p>
        <h2 style={{ ...anim(0.08), fontFamily: t.font, fontSize: "clamp(2.2rem,4vw,3.8rem)", fontWeight: 300, marginBottom: "2.5rem" }}>
          Make a<br /><em style={{ color: t.accentLight }}>Reservation</em>
        </h2>
        {sent ? (
          <div style={{ ...anim(0.15), background: `${t.accent}12`, border: `1px solid ${t.border}`, padding: "2rem", textAlign: "center" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>✨</div>
            <p style={{ fontFamily: t.font, fontSize: "1.4rem", color: t.accent, marginBottom: "0.5rem" }}>Reservation Confirmed!</p>
            <p style={{ fontFamily: t.bodyFont, fontSize: "0.85rem", color: t.muted }}>We look forward to welcoming you. A confirmation will be sent to your phone.</p>
            <button onClick={() => setSent(false)} style={{ marginTop: "1.5rem", background: "transparent", border: `1px solid ${t.border}`, color: t.muted, padding: "0.6rem 1.5rem", cursor: "pointer", fontFamily: t.bodyFont, fontSize: "0.7rem", letterSpacing: "0.15em" }}>Make Another</button>
          </div>
        ) : (
          <div style={{ ...anim(0.15), display: "flex", flexDirection: "column", gap: 1 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
              {[["First Name","first","text"],["Last Name","last","text"]].map(([l,k,tp]) => (
                <div key={k} style={{ background: t.surface, padding: "1rem 1.2rem" }}>
                  <label style={{ display: "block", fontFamily: t.bodyFont, fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: t.accent, marginBottom: 4 }}>{l}</label>
                  <input type={tp} value={form[k]} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))}
                    style={{ background: "transparent", border: "none", outline: "none", color: t.text, fontFamily: t.bodyFont, fontSize: "0.9rem", fontWeight: 300, width: "100%" }} />
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
              <div style={{ background: t.surface, padding: "1rem 1.2rem" }}>
                <label style={{ display: "block", fontFamily: t.bodyFont, fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: t.accent, marginBottom: 4 }}>Date</label>
                <input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                  style={{ background: "transparent", border: "none", outline: "none", color: t.text, fontFamily: t.bodyFont, fontSize: "0.9rem", width: "100%", colorScheme: "dark" }} />
              </div>
              <div style={{ background: t.surface, padding: "1rem 1.2rem" }}>
                <label style={{ display: "block", fontFamily: t.bodyFont, fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: t.accent, marginBottom: 4 }}>Time</label>
                <select value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
                  style={{ background: t.surface, border: "none", outline: "none", color: t.text, fontFamily: t.bodyFont, fontSize: "0.9rem", width: "100%", cursor: "pointer" }}>
                  {["7:00 PM","7:30 PM","8:00 PM","8:30 PM","9:00 PM","9:30 PM"].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
              <div style={{ background: t.surface, padding: "1rem 1.2rem" }}>
                <label style={{ display: "block", fontFamily: t.bodyFont, fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: t.accent, marginBottom: 4 }}>Guests</label>
                <select value={form.guests} onChange={e => setForm(p => ({ ...p, guests: e.target.value }))}
                  style={{ background: t.surface, border: "none", outline: "none", color: t.text, fontFamily: t.bodyFont, fontSize: "0.9rem", width: "100%", cursor: "pointer" }}>
                  {["2 Guests","3 Guests","4 Guests","5–6 Guests","Private Dining"].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div style={{ background: t.surface, padding: "1rem 1.2rem" }}>
                <label style={{ display: "block", fontFamily: t.bodyFont, fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: t.accent, marginBottom: 4 }}>Phone</label>
                <input type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+92 300 000 0000"
                  style={{ background: "transparent", border: "none", outline: "none", color: t.text, fontFamily: t.bodyFont, fontSize: "0.9rem", width: "100%" }} />
              </div>
            </div>
            <button onClick={() => { if (form.first && form.date) setSent(true); }} style={{
              background: t.accent, color: t.bg, border: "none", padding: "1.2rem",
              fontFamily: t.bodyFont, fontSize: "0.72rem", fontWeight: 400, letterSpacing: "0.25em",
              textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s", marginTop: 1,
            }}
              onMouseEnter={e => { e.target.style.background = t.accentLight; e.target.style.letterSpacing = "0.35em"; }}
              onMouseLeave={e => { e.target.style.background = t.accent; e.target.style.letterSpacing = "0.25em"; }}>
              Confirm Reservation
            </button>
          </div>
        )}
      </div>
      <div style={anim(0.3)}>
        <p style={{ fontFamily: t.bodyFont, fontSize: "0.65rem", letterSpacing: "0.35em", textTransform: "uppercase", color: t.accent, marginBottom: "0.75rem" }}>Find Us</p>
        <h3 style={{ fontFamily: t.font, fontSize: "2rem", fontWeight: 300, marginBottom: "2rem" }}>Visit <em style={{ color: t.accentLight }}>{data.restaurantName}</em></h3>
        {[
          { icon: "📍", label: "Address", val: data.address },
          { icon: "🕐", label: "Hours", val: data.hours },
          { icon: "📞", label: "Phone", val: data.phone },
          { icon: "✉️", label: "Email", val: data.email },
        ].map((d, i) => (
          <div key={i} style={{ display: "flex", gap: "1rem", padding: "1.5rem 0", borderBottom: `1px solid ${t.border}` }}>
            <span style={{ fontSize: "1.25rem", flexShrink: 0, marginTop: 2 }}>{d.icon}</span>
            <div>
              <div style={{ fontFamily: t.bodyFont, fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: t.accent, marginBottom: 4 }}>{d.label}</div>
              <div style={{ fontFamily: t.bodyFont, fontSize: "0.9rem", fontWeight: 200, color: `${t.text}cc`, lineHeight: 1.6 }}>{d.val}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer({ data, t }) {
  return (
    <footer style={{ background: t.surface, padding: "2.5rem 4rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${t.border}`, flexWrap: "wrap", gap: "1rem" }}>
      <span style={{ fontFamily: t.font, fontSize: "1.5rem", fontWeight: 300, color: t.accent }}>{data.restaurantName}</span>
      <div style={{ display: "flex", gap: "1.5rem" }}>
        {["Instagram","Facebook","Privacy"].map(l => (
          <a key={l} href="#" style={{ fontFamily: t.bodyFont, fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", color: `${t.muted}`, textDecoration: "none" }}
            onMouseEnter={e => e.target.style.color = t.accent}
            onMouseLeave={e => e.target.style.color = t.muted}>{l}</a>
        ))}
      </div>
      <span style={{ fontFamily: t.bodyFont, fontSize: "0.68rem", color: `${t.muted}80` }}>© 2025 {data.restaurantName}</span>
    </footer>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [theme, setTheme] = useState("ember");
  const [data, setData] = useState(DEFAULT_DATA);
  const [custOpen, setCustOpen] = useState(false);
  const t = THEMES[theme];
  const scrollY = useScrollY();
  useFont(t.gfont);

  return (
    <div style={{ background: t.bg, color: t.text, fontFamily: t.bodyFont, minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes scrollDrop { 0%,100%{transform:scaleY(0);transform-origin:top} 50%{transform:scaleY(1);transform-origin:top} }
        @keyframes spinSlow { to{transform:translate(-50%,-50%) rotate(360deg)} }
        @keyframes bobSlow { 0%,100%{transform:translate(-50%,-50%) translateY(0)} 50%{transform:translate(-50%,-50%) translateY(-10px)} }
        @keyframes flame { 0%{transform:scaleX(1) skewX(-3deg);opacity:.8} 100%{transform:scaleX(1.4) skewX(5deg);opacity:1} }
        @keyframes gridPulse { 0%{opacity:.3} 100%{opacity:.6} }
        @keyframes orb0 { 0%{transform:translate(0,0)} 100%{transform:translate(40px,-30px)} }
        @keyframes orb1 { 0%{transform:translate(0,0)} 100%{transform:translate(-30px,40px)} }
        @keyframes orb2 { 0%{transform:translate(0,0)} 100%{transform:translate(20px,20px)} }
        * { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:6px; }
        ::-webkit-scrollbar-track { background:${t.bg}; }
        ::-webkit-scrollbar-thumb { background:${t.accent}40; border-radius:3px; }
        input::placeholder { color:${t.muted}; }
      `}</style>

      <Nav data={data} t={t} scrollY={scrollY} />
      <Hero data={data} t={t} />
      <Marquee name={data.restaurantName} t={t} />
      <About data={data} t={t} />
      <Menu data={data} t={t} />
      <Experience t={t} />
      <Reservation data={data} t={t} />
      <Footer data={data} t={t} />

      <Customizer data={data} setData={setData} theme={theme} setTheme={setTheme} open={custOpen} setOpen={setCustOpen} />
    </div>
  );
}
