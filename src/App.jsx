import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Menu as MenuIcon,
  X,
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Star,
  ArrowUp,
  ExternalLink,
} from "lucide-react";

/* ---------------------------------------------------------------------- */
/*  Design tokens — pulled from the kitchen, not a palette generator.     */
/*  Char  = the blackened bones & onions that start every broth.          */
/*  Amber = the broth itself once it's done.                              */
/*  Lacquer = chili oil / lacquerware red.                                 */
/*  Herb  = the fistful of greens dropped on top.                          */
/*  Bone  = the foam on the broth, the paper of the order ticket.          */
/* ---------------------------------------------------------------------- */
const C = {
  char: "#1b130d",
  charDeep: "#100b07",
  amber: "#c9802f",
  amberDeep: "#9c5e1f",
  lacquer: "#a2291c",
  herb: "#637c4c",
  herbDeep: "#3c4d2e",
  bone: "#f4ead8",
  boneDim: "#e3d6bc",
  ink: "#1c140d",
};

const IMG = {
  hero: "https://thanhkoch.shop/public/media/thanhkoch-shop/1.jpg",
  warm: "https://thanhkoch.shop/public/media/thanhkoch-shop/3.jpg",
  local: "https://thanhkoch.shop/public/media/thanhkoch-shop/4.jpg",
  logo: "https://thanhkoch.shop/public/media/thanhkoch-shop/logo-share.jpg",
  p1: "https://thanhkoch.shop/public/media/thanhkoch-shop/photo-1.jpg",
  p2: "https://thanhkoch.shop/public/media/thanhkoch-shop/photo-2.jpg",
  p3: "https://thanhkoch.shop/public/media/thanhkoch-shop/photo-3.jpg",
  p4: "https://thanhkoch.shop/public/media/thanhkoch-shop/photo-4.jpg",
  p5: "https://thanhkoch.shop/public/media/thanhkoch-shop/photo-5.jpg",
  p6: "https://thanhkoch.shop/public/media/thanhkoch-shop/photo-6.jpg",
};

const NAV_ITEMS = [
  { id: "about", label: "Về chúng tôi" },
  { id: "menu", label: "Ticket" },
  { id: "gallery", label: "Gallery" },
  { id: "reviews", label: "Reviews" },
  { id: "visit", label: "Visit" },
];

const DISHES = [
  {
    no: "01",
    viet: "Phở Bò Tái Nạm Gầu",
    en: "Beef pho — rare steak, brisket, fatty flank",
    desc:
      "The bowl people drive across the city for. Bones simmered for hours, then rare beef and brisket dropped straight into the broth at your table.",
  },
  {
    no: "02",
    viet: "Bún Cá",
    en: "Turmeric fish noodle soup",
    desc:
      "A Northern classic built around turmeric-fried fish and fresh dill. Lighter than phở, just as deep.",
  },
  {
    no: "03",
    viet: "Cơm Rang Dưa Bò",
    en: "Wok-fried rice, pickled mustard greens, beef",
    desc:
      "The dish regulars order for the whole table to share. Sharp, smoky, gone fast.",
  },
  {
    no: "04",
    viet: "Canh",
    en: "House soup of the day",
    desc: "The soup our grandmothers made. Simple, green, exactly what you didn't know you needed.",
  },
  {
    no: "05",
    viet: "Gỏi Đu Đủ",
    en: "Shredded green papaya salad",
    desc: "Sharp, bright, and built to reset your palate between courses.",
  },
  {
    no: "06",
    viet: "Cà Phê Sữa Đá",
    en: "Vietnamese iced milk coffee",
    desc: "Slow-dripped over condensed milk and ice. Strong enough to argue with.",
  },
];

const REVIEWS = [
  {
    name: "Huyền My Nguyễn",
    text:
      "Calls it the best phở in the city — the rare beef and brisket bowl and the fried rice are her go-tos, and she always asks for the Vietnamese menu first.",
  },
  {
    name: "Kevin Gelking",
    text:
      "Says the house soup and the coffee taste exactly like the ones he had all over Vietnam — strong, unfussy, the real thing.",
  },
  {
    name: "Sikhumbuzo Ntsada",
    text:
      "Brought kids in and found the whole place relaxed about it. The papaya salad won the table over.",
  },
  {
    name: "Trâm Nguyễn",
    text:
      "Northern-style and properly done. Her tip: order the fried dough and dunk it straight into the broth.",
  },
  {
    name: "Minh Long",
    text:
      "Sticks to the Northern dishes on purpose — the fish noodle soup and the phở are the ones worth your seat at the table.",
  },
];

/* ---------------------------------------------------------------------- */

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

function Reveal({ children, delay = 0, className = "", style = {} }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(26px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s cubic-bezier(.2,.8,.2,1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Steam({ style }) {
  return (
    <div className="steam-wrap" style={style} aria-hidden="true">
      <span className="steam steam-1" />
      <span className="steam steam-2" />
      <span className="steam steam-3" />
      <span className="steam steam-4" />
    </div>
  );
}

function TicketCard({ dish, bg }) {
  return (
    <div className="ticket-card" style={{ "--punch-bg": bg }}>
      <div className="ticket-card-top">
        <span className="ticket-no">No. {dish.no}</span>
        <span className="ticket-stub-label">THÀNH KOCH</span>
      </div>
      <div className="ticket-divider" />
      <h3
        style={{
          fontFamily: "'Be Vietnam Pro', sans-serif",
          fontWeight: 700,
          fontSize: "1.35rem",
          color: C.ink,
          margin: "0.9rem 0 0.15rem",
        }}
      >
        {dish.viet}
      </h3>
      <p
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.72rem",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          color: C.amberDeep,
          margin: "0 0 0.7rem",
        }}
      >
        {dish.en}
      </p>
      <p style={{ fontSize: "0.95rem", lineHeight: 1.55, color: "#3a2e22", margin: 0 }}>
        {dish.desc}
      </p>
    </div>
  );
}

export default function ThanhKochSite() {
  const [navSolid, setNavSolid] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [active, setActive] = useState("hero");
  const sectionRefs = useRef({});

  useEffect(() => {
    const onScroll = () => {
      setNavSolid(window.scrollY > 40);
      setShowTop(window.scrollY > 900);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...NAV_ITEMS.map((n) => n.id)];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  }, []);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: C.bone, color: C.ink }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;700;800;900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }

        .tk-link { position: relative; }
        .tk-link::after {
          content: "";
          position: absolute;
          left: 0; bottom: -6px;
          height: 2px; width: 0%;
          background: ${C.amber};
          transition: width 0.25s ease;
        }
        .tk-link.is-active::after, .tk-link:hover::after { width: 100%; }

        button:focus-visible, a:focus-visible {
          outline: 2px solid ${C.amber};
          outline-offset: 3px;
        }

        .steam-wrap { position: absolute; pointer-events: none; width: 130px; height: 170px; }
        .steam {
          position: absolute;
          bottom: 0;
          width: 38px; height: 90px;
          background: radial-gradient(circle, rgba(244,234,216,0.55), rgba(244,234,216,0) 72%);
          filter: blur(7px);
          border-radius: 50%;
          opacity: 0;
          animation: steamRise 7s ease-in infinite;
        }
        .steam-1 { left: 0px; animation-delay: 0s; }
        .steam-2 { left: 34px; width: 28px; height: 70px; animation-delay: 1.8s; }
        .steam-3 { left: 68px; animation-delay: 3.6s; }
        .steam-4 { left: 96px; width: 24px; height: 60px; animation-delay: 5.2s; }

        @keyframes steamRise {
          0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
          18% { opacity: 0.55; }
          55% { transform: translateY(-90px) translateX(8px) scale(1.35); opacity: 0.3; }
          100% { transform: translateY(-170px) translateX(-8px) scale(1.7); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .steam { animation: none; opacity: 0; }
        }

        .ticket-card {
          position: relative;
          background: ${C.bone};
          border-radius: 6px;
          padding: 1.6rem 1.5rem 1.7rem;
          box-shadow: 0 16px 30px -18px rgba(0,0,0,0.55);
        }
        .ticket-card::before, .ticket-card::after {
          content: "";
          position: absolute;
          top: 46px;
          width: 18px; height: 18px;
          border-radius: 50%;
          background: var(--punch-bg);
        }
        .ticket-card::before { left: -9px; }
        .ticket-card::after { right: -9px; }
        .ticket-card-top { display: flex; justify-content: space-between; align-items: baseline; }
        .ticket-no {
          font-family: 'JetBrains Mono', monospace;
          font-weight: 700;
          color: ${C.lacquer};
          font-size: 0.95rem;
        }
        .ticket-stub-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.12em;
          color: #a99a82;
        }
        .ticket-divider {
          margin-top: 0.85rem;
          border-top: 2px dashed #d8c8aa;
        }

        .hours-row {
          display: flex; justify-content: space-between;
          padding: 0.55rem 0;
          border-bottom: 1px dotted rgba(244,234,216,0.28);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.92rem;
        }

        .gallery-img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.6s ease;
        }
        .gallery-frame { overflow: hidden; border-radius: 4px; }
        .gallery-frame:hover .gallery-img { transform: scale(1.06); }

        .cta-btn {
          display: inline-flex; align-items: center; gap: 0.5rem;
          padding: 0.85rem 1.5rem;
          border-radius: 3px;
          font-family: 'Be Vietnam Pro', sans-serif;
          font-weight: 700;
          font-size: 0.95rem;
          letter-spacing: 0.01em;
          text-decoration: none;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }
        .cta-btn:hover { transform: translateY(-2px); }

        .about-grid { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1.1fr); gap: 3rem; align-items: center; }
        .visit-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; }
        .gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(2, 220px); gap: 1rem; }

        @media (max-width: 720px) {
          .hide-mobile { display: none !important; }
          .about-grid { grid-template-columns: 1fr; gap: 1.8rem; }
          .visit-grid { grid-template-columns: 1fr; gap: 2rem; }
          .gallery-grid { grid-template-columns: repeat(2, 1fr); grid-template-rows: repeat(3, 160px); }
        }
        @media (min-width: 721px) {
          .show-mobile { display: none !important; }
        }
      `}</style>

      {/* ---------------- NAV ---------------- */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: navSolid ? C.charDeep : "transparent",
          boxShadow: navSolid ? "0 6px 24px -10px rgba(0,0,0,0.6)" : "none",
          transition: "background 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: "1180px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1rem 1.5rem",
          }}
        >
          <button
            onClick={() => scrollTo("hero")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: 0,
            }}
          >
            <img
              src={IMG.logo}
              alt=""
              style={{ width: 30, height: 30, borderRadius: "50%", objectFit: "cover" }}
            />
            <span
              style={{
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontWeight: 800,
                fontSize: "1.05rem",
                color: C.bone,
                letterSpacing: "0.03em",
              }}
            >
              THÀNH KOCH
            </span>
          </button>

          <nav className="hide-mobile" style={{ display: "flex", gap: "2rem" }}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`tk-link ${active === item.id ? "is-active" : ""}`}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: C.bone,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.92rem",
                  fontWeight: 500,
                  padding: "0.2rem 0",
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <a
            href="tel:+493057799686"
            className="hide-mobile cta-btn"
            style={{ background: C.lacquer, color: C.bone }}
          >
            <Phone size={15} /> Reserve
          </a>

          <button
            className="show-mobile"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            style={{ background: "none", border: "none", color: C.bone, cursor: "pointer" }}
          >
            {mobileOpen ? <X size={26} /> : <MenuIcon size={26} />}
          </button>
        </div>

        {mobileOpen && (
          <div
            className="show-mobile"
            style={{ background: C.charDeep, padding: "0.5rem 1.5rem 1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                style={{
                  background: "none",
                  border: "none",
                  textAlign: "left",
                  color: C.bone,
                  fontSize: "1rem",
                  cursor: "pointer",
                  padding: "0.4rem 0",
                }}
              >
                {item.label}
              </button>
            ))}
            <a href="tel:+493057799686" className="cta-btn" style={{ background: C.lacquer, color: C.bone, justifyContent: "center" }}>
              <Phone size={15} /> Reserve by phone
            </a>
          </div>
        )}
      </header>

      {/* ---------------- HERO ---------------- */}
      <section
        id="hero"
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "flex-end",
          backgroundImage: `linear-gradient(180deg, rgba(16,11,7,0.25) 0%, rgba(16,11,7,0.55) 55%, rgba(16,11,7,0.96) 100%), url(${IMG.hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Steam style={{ right: "8%", bottom: "30%" }} />
        <Steam style={{ left: "12%", bottom: "22%" }} />

        <div style={{ maxWidth: "1180px", margin: "0 auto", padding: "0 1.5rem 5.5rem", width: "100%" }}>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.78rem",
              letterSpacing: "0.18em",
              color: C.amber,
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Lichtenberg, Berlin — since the bowl came first
          </p>
          <h1
            style={{
              fontFamily: "'Be Vietnam Pro', sans-serif",
              fontWeight: 900,
              fontSize: "clamp(2.8rem, 9vw, 6.2rem)",
              lineHeight: 0.95,
              color: C.bone,
              margin: 0,
            }}
          >
            THÀNH KOCH
          </h1>
          <p
            style={{
              fontSize: "clamp(1.05rem, 2vw, 1.35rem)",
              color: C.boneDim,
              maxWidth: "560px",
              marginTop: "1.3rem",
              lineHeight: 1.5,
            }}
          >
            Northern Vietnamese phở, cooked the way it's cooked in Hanoi —
            not adjusted for anyone's palate but yours.
          </p>
          <div style={{ display: "flex", gap: "1rem", marginTop: "2.2rem", flexWrap: "wrap" }}>
            <a href="tel:+493057799686" className="cta-btn" style={{ background: C.lacquer, color: C.bone }}>
              <Phone size={16} /> Reserve a table
            </a>
            <button
              onClick={() => scrollTo("menu")}
              className="cta-btn"
              style={{ background: "transparent", color: C.bone, border: `1.5px solid ${C.boneDim}`, cursor: "pointer" }}
            >
              See today's ticket
            </button>
          </div>
        </div>
      </section>

      {/* ---------------- ABOUT ---------------- */}
      <section id="about" style={{ background: C.bone, padding: "6.5rem 1.5rem" }}>
        <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
          <div className="about-grid">
            <Reveal>
              <div className="gallery-frame" style={{ borderRadius: "6px" }}>
                <img src={IMG.warm} alt="Inside Thành Koch, Berlin" className="gallery-img" style={{ aspectRatio: "4/5" }} />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem", letterSpacing: "0.14em", color: C.amberDeep, textTransform: "uppercase", marginBottom: "0.8rem" }}>
                Về chúng tôi — about us
              </p>
              <h2 style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", margin: "0 0 1.1rem", color: C.ink }}>
                A Hanoi kitchen, dropped into Lichtenberg.
              </h2>
              <p style={{ fontSize: "1.02rem", lineHeight: 1.7, color: "#3a2e22", marginBottom: "1.1rem" }}>
                THÀNH KOCH has been feeding Herzbergstraße for years on Northern
                Vietnamese cooking — long-simmered broths, herbs by the fistful,
                and a kitchen that doesn't soften its recipes for anyone. Pull
                up a chair indoors or out, bring the whole family, and ask for
                the Vietnamese menu if you want to eat the way the regulars do.
              </p>
              <p style={{ fontSize: "1.02rem", lineHeight: 1.7, color: "#3a2e22", marginBottom: "1.8rem" }}>
                We also cook for groups and private events — get in touch and
                we'll set the table.
              </p>
              <div style={{ display: "flex", gap: "2.2rem", flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 900, fontSize: "2rem", color: C.lacquer }}>4.8</div>
                  <div style={{ fontSize: "0.8rem", color: "#6b5d49" }}>average rating</div>
                </div>
                <div>
                  <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 900, fontSize: "2rem", color: C.lacquer }}>1,800+</div>
                  <div style={{ fontSize: "0.8rem", color: "#6b5d49" }}>guest reviews</div>
                </div>
                <div>
                  <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 900, fontSize: "2rem", color: C.lacquer }}>50+</div>
                  <div style={{ fontSize: "0.8rem", color: "#6b5d49" }}>dishes on the menu</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- MENU / TICKET ---------------- */}
      <section
        id="menu"
        style={{
          position: "relative",
          background: `linear-gradient(180deg, ${C.char} 0%, ${C.charDeep} 100%)`,
          padding: "6.5rem 1.5rem 7rem",
          overflow: "hidden",
        }}
      >
        <Steam style={{ left: "6%", top: "-20px" }} />
        <div style={{ maxWidth: "1180px", margin: "0 auto", position: "relative" }}>
          <Reveal>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem", letterSpacing: "0.14em", color: C.amber, textTransform: "uppercase", marginBottom: "0.8rem" }}>
              Today's ticket
            </p>
            <h2 style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: C.bone, margin: "0 0 0.8rem" }}>
              Six bowls worth ordering
            </h2>
            <p style={{ color: C.boneDim, maxWidth: "560px", marginBottom: "3rem", lineHeight: 1.6 }}>
              The full menu runs longer — ask your server for the Vietnamese
              copy, that's where the rest of the regulars order from.
            </p>
          </Reveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "2.6rem 2rem",
            }}
          >
            {DISHES.map((dish, i) => (
              <Reveal key={dish.no} delay={(i % 3) * 0.08}>
                <TicketCard dish={dish} bg={C.char} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- GALLERY ---------------- */}
      <section id="gallery" style={{ background: C.bone, padding: "6.5rem 1.5rem" }}>
        <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem", letterSpacing: "0.14em", color: C.amberDeep, textTransform: "uppercase", marginBottom: "0.8rem" }}>
              From the dining room
            </p>
            <h2 style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: C.ink, margin: "0 0 3rem" }}>
              What's actually on the table
            </h2>
          </Reveal>

          <div className="gallery-grid">
            {[
              { src: IMG.p1, span: "span 2 / span 1" },
              { src: IMG.p2, span: "span 1 / span 1" },
              { src: IMG.p3, span: "span 1 / span 1" },
              { src: IMG.p4, span: "span 1 / span 1" },
              { src: IMG.p5, span: "span 1 / span 1" },
              { src: IMG.p6, span: "span 1 / span 1" },
            ].map((g, i) => (
              <Reveal key={i} delay={(i % 3) * 0.06} style={{ gridRow: i === 0 ? "span 2" : "auto" }}>
                <div className="gallery-frame" style={{ height: "100%" }}>
                  <img src={g.src} alt="Dishes and moments at Thành Koch" className="gallery-img" style={{ height: "100%" }} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- REVIEWS ---------------- */}
      <section
        id="reviews"
        style={{
          background: `linear-gradient(180deg, ${C.herbDeep} 0%, ${C.herb} 100%)`,
          padding: "6.5rem 1.5rem",
        }}
      >
        <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem", letterSpacing: "0.14em", color: C.bone, opacity: 0.75, textTransform: "uppercase", marginBottom: "0.8rem" }}>
              From the regulars
            </p>
            <h2 style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: C.bone, margin: "0 0 3rem" }}>
              Said over a hot bowl
            </h2>
          </Reveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.6rem",
            }}
          >
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={(i % 3) * 0.08}>
                <div
                  style={{
                    background: "rgba(244,234,216,0.1)",
                    border: "1px solid rgba(244,234,216,0.22)",
                    borderRadius: "6px",
                    padding: "1.6rem",
                    height: "100%",
                  }}
                >
                  <div style={{ display: "flex", gap: "2px", marginBottom: "0.9rem" }}>
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={14} color={C.amber} fill={C.amber} />
                    ))}
                  </div>
                  <p style={{ color: C.bone, fontSize: "0.97rem", lineHeight: 1.6, margin: "0 0 1rem" }}>
                    {r.text}
                  </p>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.8rem", color: C.boneDim, margin: 0 }}>
                    — {r.name}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- VISIT ---------------- */}
      <section
        id="visit"
        style={{
          position: "relative",
          background: `linear-gradient(180deg, ${C.char} 0%, ${C.charDeep} 100%)`,
          padding: "6.5rem 1.5rem",
          overflow: "hidden",
        }}
      >
        <div className="visit-grid" style={{ maxWidth: "1180px", margin: "0 auto" }}>
          <Reveal>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem", letterSpacing: "0.14em", color: C.amber, textTransform: "uppercase", marginBottom: "0.8rem" }}>
              Find us
            </p>
            <h2 style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: C.bone, margin: "0 0 1.8rem" }}>
              Pull up a chair
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem", marginBottom: "2rem" }}>
              <a href="https://www.google.com/maps/search/?api=1&query=Herzbergstra%C3%9Fe+104+10365+Berlin" target="_blank" rel="noreferrer" style={{ display: "flex", gap: "0.8rem", color: C.bone, textDecoration: "none" }}>
                <MapPin size={20} color={C.amber} style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>Herzbergstraße 104, 10365 Berlin (Lichtenberg)</span>
              </a>
              <a href="tel:+493057799686" style={{ display: "flex", gap: "0.8rem", color: C.bone, textDecoration: "none" }}>
                <Phone size={20} color={C.amber} style={{ flexShrink: 0 }} />
                <span>+49 30 57799686</span>
              </a>
              <a href="mailto:thanhkoch.shop@gmail.com" style={{ display: "flex", gap: "0.8rem", color: C.bone, textDecoration: "none" }}>
                <Mail size={20} color={C.amber} style={{ flexShrink: 0 }} />
                <span>thanhkoch.shop@gmail.com</span>
              </a>
            </div>

            <div style={{ display: "flex", gap: "1rem", marginBottom: "2.2rem" }}>
              <a href="https://m.facebook.com/301774056605784/" target="_blank" rel="noreferrer" aria-label="Facebook" style={{ color: C.bone }}>
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/p/CcdN5nqMN-b/" target="_blank" rel="noreferrer" aria-label="Instagram" style={{ color: C.bone }}>
                <Instagram size={20} />
              </a>
              <a href="https://www.tripadvisor.com/Restaurant_Review-g187323-d7155524-Reviews-Thanh_Koch-Berlin.html" target="_blank" rel="noreferrer" style={{ color: C.bone, display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.85rem" }}>
                TripAdvisor <ExternalLink size={13} />
              </a>
              <a href="https://www.yelp.com/biz/vietnam-quan-berlin" target="_blank" rel="noreferrer" style={{ color: C.bone, display: "flex", alignItems: "center", gap: "0.3rem", fontSize: "0.85rem" }}>
                Yelp <ExternalLink size={13} />
              </a>
            </div>

            <a href="tel:+493057799686" className="cta-btn" style={{ background: C.lacquer, color: C.bone }}>
              <Phone size={16} /> Call to reserve
            </a>
          </Reveal>

          <Reveal delay={0.12}>
            <div
              style={{
                background: "rgba(244,234,216,0.06)",
                border: "1px solid rgba(244,234,216,0.18)",
                borderRadius: "6px",
                padding: "1.8rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.1rem" }}>
                <Clock size={18} color={C.amber} />
                <span style={{ fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 700, color: C.bone }}>
                  Open hours
                </span>
              </div>
              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((d) => (
                <div className="hours-row" key={d}>
                  <span style={{ color: C.boneDim }}>{d}</span>
                  <span style={{ color: C.bone }}>11:00 – 00:00</span>
                </div>
              ))}
              <div style={{ marginTop: "1.5rem", borderRadius: "4px", overflow: "hidden", border: "1px solid rgba(244,234,216,0.18)" }}>
                <iframe
                  title="Map to Thành Koch"
                  src="https://maps.google.com/maps?q=Herzbergstra%C3%9Fe%20104%2C%2010365%20Berlin&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="200"
                  style={{ border: 0, filter: "grayscale(0.2) contrast(1.05)" }}
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer style={{ background: C.charDeep, padding: "2.2rem 1.5rem", borderTop: "1px solid rgba(244,234,216,0.1)" }}>
        <div
          style={{
            maxWidth: "1180px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.78rem", color: C.boneDim }}>
            © 2026 Thành Koch · Herzbergstraße 104, Berlin
          </span>
          {showTop && (
            <button
              onClick={() => scrollTo("hero")}
              aria-label="Back to top"
              style={{
                background: "rgba(244,234,216,0.08)",
                border: "1px solid rgba(244,234,216,0.2)",
                color: C.bone,
                borderRadius: "50%",
                width: "38px",
                height: "38px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <ArrowUp size={16} />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
