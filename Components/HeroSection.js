// Components/HeroSection.js
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import CalDotComModal from "@/Components/CalDotComModal"; // ⟵ Cal.com modal

/**
 * Visual — unchanged functionally, wrapper has an id for CSS.
 */
function HeroVisual() {
  const SIZE = 520;
  const cx = SIZE / 2,
    cy = SIZE / 2;
  const R_DISC = 245;
  const R_RING = 235;
  const R_DEFAULT = R_RING + 12;

  const CHIPS = [
    { label: "AI Workflows", angle: 350, rFromRing: 12, dx: -14, anchor: "top" },
    { label: "ERP / CRM", angle: 50, rFromRing: 12, dx: -10, anchor: "auto" },
    { label: "API Integration", angle: 115, rFromRing: 12, dx: -92, anchor: "auto" },
    { label: "Portals", angle: 189, rFromRing: 12, dx: -12, anchor: "bottom" },
    {
      label: "Web Apps",
      angle: 245,
      rFromRing: 0,
      dx: -130,
      dy: -2,
      outward: 0,
      anchor: "center",
    },
    {
      label: "SaaS",
      angle: 310,
      rFromRing: 12,
      dx: -136,
      outward: 4,
      anchor: "left",
    },
  ];

  const toXY = (deg, r) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a), a };
  };

  const anchorTransform = (a, forced) => {
    if (forced && forced !== "auto") {
      switch (forced) {
        case "left":
          return "translate(-100%, -50%)";
        case "right":
          return "translate(0, -50%)";
        case "top":
          return "translate(-50%, -100%)";
        case "bottom":
          return "translate(-50%, 0)";
        case "center":
          return "translate(-50%, -50%)";
        default:
          break;
      }
    }
    const cos = Math.cos(a),
      sin = Math.sin(a);
    if (Math.abs(cos) > Math.abs(sin)) {
      // left / right
      return cos > 0 ? "translate(0, -50%)" : "translate(-100%, -50%)";
    } else {
      // top / bottom
      return sin > 0 ? "translate(-50%, 0)" : "translate(-50%, -100%)";
    }
  };

  const chips = CHIPS.map((c, i) => {
    const baseR =
      c.rFromRing !== undefined ? R_RING + c.rFromRing : c.radius ?? R_DEFAULT;
    const { x: px, y: py, a } = toXY(c.angle, baseR);
    const out = c.outward ?? 0;
    let x = px + out * Math.cos(a);
    let y = py + out * Math.sin(a);
    x += c.dx ?? 0;
    y += c.dy ?? 0;
    return {
      label: c.label,
      left: `${x}px`,
      top: `${y}px`,
      transform: anchorTransform(a, c.anchor),
      delay: 0.25 + i * 0.12,
    };
  });

  return (
    <div id="hero-visual" className="relative w-[520px] h-[520px] pointer-events-none">
      <div className="absolute inset-0 rounded-full overflow-hidden opacity-90 z-0">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Animated system network"
        >
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
            <radialGradient id="disc" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#000" stopOpacity="0.85" />
            </radialGradient>
          </defs>

          <circle cx={cx} cy={cy} r={R_DISC} fill="url(#disc)" />
          <circle
            cx={cx}
            cy={cy}
            r={R_RING}
            fill="none"
            stroke="url(#g1)"
            strokeWidth="2"
            strokeLinecap="round"
            className="orbit"
          />

          <g stroke="url(#g1)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.9">
            <path className="draw d1" d={`M150 180 L260 120 L370 180`} />
            <path className="draw d2" d={`M150 180 L160 320 L260 380`} />
            <path className="draw d3" d={`M370 180 L370 320 L260 380`} />
            <path className="draw d4" d={`M160 320 L260 260 L370 320`} />
            <path className="draw d5" d={`M260 120 L260 260`} />
          </g>

          <g fill="none" stroke="url(#g1)" strokeWidth="2">
            {[
              [150, 180],
              [260, 120],
              [370, 180],
              [160, 320],
              [260, 380],
              [370, 320],
              [260, 260],
            ].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="9" opacity="0.35" />
                <circle className="pulse" cx={x} cy={y} r="4.5" />
              </g>
            ))}
          </g>

          <g stroke="url(#g1)" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.95">
            <path className="tick" d={`M244 262 L256 274 L280 248`} />
          </g>

          <style>{`
            .orbit{ stroke-dasharray: 280 1500; animation: orbit 6s linear infinite }
            @keyframes orbit { to { stroke-dashoffset: -1780 } }
            .draw{ stroke-dasharray:400; stroke-dashoffset:400; animation:draw 2.2s ease-out infinite }
            .d2{ animation-delay:.35s } .d3{ animation-delay:.7s } .d4{ animation-delay:1.05s } .d5{ animation-delay:1.4s }
            .pulse{ animation:pulse 2.4s ease-in-out infinite; transform-origin:center }
            .tick{ stroke-dasharray:80; stroke-dashoffset:80; animation:tick 1.2s ease-out infinite; animation-delay:1.9s }
            @keyframes draw{ 0%{stroke-dashoffset:400;opacity:0} 15%{opacity:.9} 60%{stroke-dashoffset:0;opacity:.9} 100%{stroke-dashoffset:0;opacity:.15} }
            @keyframes pulse{ 0%,100%{r:4.5;opacity:1} 50%{r:7.5;opacity:.5} }
            @keyframes tick{ 0%{stroke-dashoffset:80;opacity:0} 40%{stroke-dashoffset:0;opacity:1} 100%{stroke-dashoffset:0;opacity:.2} }
            @media (prefers-reduced-motion: reduce){ .orbit,.draw,.pulse,.tick{ animation:none !important } }
          `}</style>
        </svg>
      </div>

      <div className="absolute inset-0 z-10">
        {chips.map((p) => (
          <motion.span
            key={p.label}
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, delay: p.delay }}
            className="
              absolute inline-flex items-center
              gap-1.5 rounded-full
              border border-neutral-800 bg-black/60
              text-gray-200 text-xs md:text-sm
              px-3 py-1 leading-[1.05]
              backdrop-blur-[2px]
              whitespace-nowrap
              shadow-[0_0_12px_rgba(0,0,0,0.35)]
            "
            style={{ top: p.top, left: p.left, transform: p.transform }}
          >
            <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="relative top-[0.5px]">{p.label}</span>
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [showCal, setShowCal] = useState(false);

  // Cal.com event URL (transparent, dark, your brand colors)
  const calUrl =
    "https://cal.com/optimion/30min?embed=true&theme=dark&backgroundColor=transparent&primaryColor=22d3ee&textColor=e5e7eb&layout=month_view";

  return (
    <section
      id="hero"
      className="
        section-fade relative
        min-h-0 md:min-h-screen
        text-white
        flex items-start md:items-center
        justify-between
        px-6 md:px-16
        pt-10 pb-6 md:pt-0 md:pb-0
        overflow-visible
      "
    >
      <div className="max-w-3xl z-10">
        <motion.p
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-cyan-300"
        >
          Custom Software Development
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-balance text-4xl font-semibold leading-[1.08] text-white md:text-6xl"
        >
          We build software around the way you work.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300 md:text-xl"
        >
          Optimion designs and develops web apps, SaaS products, and customer portals. We take your idea from the first prototype to launch and connect it to the tools you already use.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <button
            type="button"
            onClick={() => setShowCal(true)}
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-cyan-500 to-pink-500 px-5 py-3 text-sm font-medium text-white shadow-md transition hover:brightness-110"
            data-evt="cta_click"
            data-place="hero"
          >
            Book a Free Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <Link href="/services/custom-business-software" className="inline-flex min-h-11 items-center justify-center rounded-md border border-neutral-700 bg-neutral-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-neutral-800">
            Explore Software Development
          </Link>
        </motion.div>

        <ul className="mt-9 flex max-w-2xl flex-wrap gap-x-5 gap-y-2 text-sm text-gray-400" aria-label="Technology experience">
          {["React", "Next.js", "Node.js", "PostgreSQL", "Azure", "Business Central"].map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>

      {/* RIGHT VISUAL — hidden on mobile via CSS id */}
      <div className="pointer-events-none hidden lg:flex absolute lg:static right-0 top-0 bottom-0 w-full lg:w-1/2 items-center justify-center">
        <HeroVisual />
      </div>

      {/* New modal (Cal.com) – UI unchanged */}
      <CalDotComModal open={showCal} onClose={() => setShowCal(false)} url={calUrl} place="hero" />
    </section>
  );
}
