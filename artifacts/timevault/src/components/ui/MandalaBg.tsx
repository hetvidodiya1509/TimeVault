/**
 * MandalaBg — ancient gold mandala artwork for the hero section background.
 * Pure SVG, stroke-only (no fill), rendered at low opacity with CSS animations.
 * Three distinct designs: Egyptian Solar, Greek Geometric, Mesopotamian Star.
 */

import { motion } from "framer-motion";

// ─── Utility helpers ─────────────────────────────────────────────────────────

function pt(r: number, angleDeg: number): [number, number] {
  const rad = (angleDeg * Math.PI) / 180;
  return [r * Math.cos(rad), r * Math.sin(rad)];
}

function spokes(n: number, r1: number, r2: number, sw = 0.35) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 360;
    const [x1, y1] = pt(r1, a);
    const [x2, y2] = pt(r2, a);
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={sw} />;
  });
}

function petalRing(n: number, r: number, rx: number, ry: number, offset = 0) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 360 + offset;
    const [cx, cy] = pt(r, a);
    return (
      <ellipse
        key={i}
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        transform={`rotate(${a}, ${cx}, ${cy})`}
        strokeWidth={0.4}
      />
    );
  });
}

function diamondRing(n: number, r: number, size: number, offset = 0) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 360 + offset;
    const [cx, cy] = pt(r, a);
    return (
      <rect
        key={i}
        x={cx - size}
        y={cy - size}
        width={size * 2}
        height={size * 2}
        transform={`rotate(${a + 45}, ${cx}, ${cy})`}
        strokeWidth={0.3}
      />
    );
  });
}

function triangleRing(n: number, rInner: number, rOuter: number, offset = 0) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 360 + offset;
    const [ax, ay] = pt(rOuter, a);
    const [bx, by] = pt(rInner, a - 5);
    const [cx, cy] = pt(rInner, a + 5);
    return (
      <polygon
        key={i}
        points={`${ax},${ay} ${bx},${by} ${cx},${cy}`}
        strokeWidth={0.35}
      />
    );
  });
}

function starPolygon(n: number, rOuter: number, rInner: number) {
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 === 0 ? rOuter : rInner;
    const [x, y] = pt(r, (i / (n * 2)) * 360 - 90);
    return `${x},${y}`;
  }).join(" ");
  return <polygon points={pts} strokeWidth={0.5} />;
}

function dashCircle(r: number, dashArray: string, sw = 0.35) {
  return <circle r={r} strokeDasharray={dashArray} strokeWidth={sw} />;
}

// ─── Mandala A: Egyptian Solar Wheel (12-fold) ────────────────────────────────

function MandalaEgyptian({ animClass }: { animClass: string }) {
  const R = 320;
  return (
    <g fill="none" stroke="currentColor" className={animClass}>
      {/* Outer boundary rings */}
      <circle r={R} strokeWidth={0.6} />
      {dashCircle(R - 12, "6 4", 0.3)}
      <circle r={R - 24} strokeWidth={0.4} />

      {/* Outer triangular rays */}
      {triangleRing(12, R - 30, R - 8, 0)}
      {triangleRing(12, R - 30, R - 8, 15)}

      {/* Spoke band */}
      {spokes(24, R - 50, R - 80, 0.25)}

      {/* Main spoke ring */}
      <circle r={R - 50} strokeWidth={0.4} />
      {spokes(12, 80, R - 55, 0.35)}

      {/* Outer petal ring */}
      {petalRing(12, R - 75, 14, 32, 0)}
      {diamondRing(12, R - 75, 5, 15)}

      {/* First mid ring */}
      <circle r={R - 100} strokeWidth={0.5} />
      {dashCircle(R - 116, "2 3", 0.28)}
      <circle r={R - 130} strokeWidth={0.4} />

      {/* Mid diamond markers */}
      {diamondRing(24, R - 115, 5, 0)}

      {/* Second petal layer */}
      {petalRing(12, R - 160, 12, 28, 15)}
      {petalRing(12, R - 160, 5, 10, 0)}

      {/* Inner spoke ring */}
      <circle r={R - 190} strokeWidth={0.5} />
      {spokes(12, 80, R - 195, 0.3)}

      {/* Inner decorative band */}
      {dashCircle(R - 210, "3 3", 0.3)}
      <circle r={R - 230} strokeWidth={0.4} />
      {diamondRing(12, R - 220, 6, 0)}
      {diamondRing(12, R - 220, 3, 15)}

      {/* Inner lotus petals */}
      {petalRing(16, 115, 8, 20, 0)}
      {petalRing(16, 115, 4, 8, 11.25)}

      {/* Centre rings */}
      <circle r={90} strokeWidth={0.5} />
      {dashCircle(78, "2 2", 0.28)}

      {/* Inner 12-point star */}
      {starPolygon(12, 70, 38)}

      <circle r={32} strokeWidth={0.4} />
      {dashCircle(22, "1 2", 0.3)}
      <circle r={12} strokeWidth={0.5} />
      <circle r={5} strokeWidth={0.6} />
    </g>
  );
}

// ─── Mandala B: Greek Geometric Wheel (16-fold) ───────────────────────────────

function MandalaGreek({ animClass }: { animClass: string }) {
  const R = 290;
  return (
    <g fill="none" stroke="currentColor" className={animClass}>
      {/* Outer double ring */}
      <circle r={R} strokeWidth={0.6} />
      <circle r={R - 10} strokeWidth={0.3} />

      {/* Outer sawtooth: alternating short triangles */}
      {triangleRing(16, R - 18, R - 4, 0)}
      {triangleRing(16, R - 18, R - 4, 11.25)}

      {/* Band rings */}
      <circle r={R - 28} strokeWidth={0.45} />
      {dashCircle(R - 40, "4 2 1 2", 0.28)}
      <circle r={R - 52} strokeWidth={0.4} />

      {/* Diamond ring */}
      {diamondRing(32, R - 40, 5, 0)}

      {/* 16-spoke main grid */}
      {spokes(16, 70, R - 56, 0.35)}

      {/* Outer petal ring */}
      {petalRing(16, R - 80, 10, 26, 0)}
      {petalRing(16, R - 80, 4, 8, 11.25)}

      <circle r={R - 105} strokeWidth={0.5} />
      {dashCircle(R - 120, "2 4", 0.28)}
      <circle r={R - 135} strokeWidth={0.4} />

      {/* Square diamond lattice ring */}
      {diamondRing(16, R - 120, 7, 0)}
      {diamondRing(16, R - 120, 4, 11.25)}

      {/* Inner spokes */}
      {spokes(16, 70, R - 138, 0.25)}

      {/* Intermediate petal layer */}
      {petalRing(16, R - 165, 9, 22, 11.25)}
      {triangleRing(16, R - 180, R - 152, 5.625)}

      <circle r={R - 192} strokeWidth={0.5} />
      {dashCircle(R - 205, "3 3", 0.3)}
      <circle r={R - 220} strokeWidth={0.4} />

      {/* Inner diamond ring */}
      {diamondRing(16, R - 206, 5, 0)}

      {/* Inner lotus */}
      {petalRing(16, 100, 7, 18, 0)}
      {petalRing(8, 100, 4, 10, 11.25)}

      {/* Centre */}
      <circle r={80} strokeWidth={0.4} />
      {dashCircle(68, "2 2", 0.28)}

      {/* Inner 16-point star (two overlapping 8-point stars) */}
      {starPolygon(8, 60, 32)}
      <g transform="rotate(22.5)">{starPolygon(8, 60, 32)}</g>

      <circle r={28} strokeWidth={0.4} />
      <circle r={16} strokeWidth={0.45} />
      <circle r={7} strokeWidth={0.5} />
      <circle r={2.5} strokeWidth={0.6} />
    </g>
  );
}

// ─── Mandala C: Mesopotamian Ishtar Star (8-fold) ────────────────────────────

function MandalaMesopotamian({ animClass }: { animClass: string }) {
  const R = 250;
  return (
    <g fill="none" stroke="currentColor" className={animClass}>
      {/* Outer rings */}
      <circle r={R} strokeWidth={0.6} />
      {dashCircle(R - 8, "5 3", 0.3)}
      <circle r={R - 20} strokeWidth={0.4} />

      {/* Large triangular rays — Ishtar star points */}
      {triangleRing(8, R - 30, R - 5, 0)}
      {triangleRing(8, R - 25, R - 10, 22.5)}

      {/* Outer petal band */}
      <circle r={R - 45} strokeWidth={0.45} />
      {petalRing(8, R - 60, 14, 38, 0)}
      {petalRing(8, R - 60, 14, 38, 22.5)}
      {diamondRing(16, R - 60, 6, 0)}

      <circle r={R - 80} strokeWidth={0.5} />
      {dashCircle(R - 95, "2 3", 0.28)}
      <circle r={R - 110} strokeWidth={0.4} />

      {/* 8-spoke main */}
      {spokes(8, 60, R - 112, 0.4)}
      {spokes(8, 60, R - 112, 0.28)}

      {/* Mid ring decoration */}
      {diamondRing(8, R - 95, 8, 0)}
      {diamondRing(8, R - 95, 5, 22.5)}
      {petalRing(16, R - 140, 7, 18, 0)}

      <circle r={R - 155} strokeWidth={0.45} />
      {dashCircle(R - 168, "3 3", 0.28)}
      <circle r={R - 180} strokeWidth={0.4} />

      {/* Inner triangles */}
      {triangleRing(8, R - 188, R - 162, 0)}
      {triangleRing(8, R - 188, R - 162, 22.5)}

      {/* Inner lotus */}
      {petalRing(8, 90, 10, 28, 0)}
      {petalRing(8, 90, 10, 28, 22.5)}
      {petalRing(8, 90, 5, 12, 11.25)}

      {/* Centre star */}
      <circle r={68} strokeWidth={0.45} />
      {starPolygon(8, 58, 28)}
      <g transform="rotate(22.5)">{starPolygon(8, 58, 28)}</g>

      <circle r={24} strokeWidth={0.4} />
      {dashCircle(16, "1 2", 0.3)}
      <circle r={8} strokeWidth={0.5} />
      <circle r={3} strokeWidth={0.6} />
    </g>
  );
}

// ─── Shimmer overlay — slow diagonal gold sweep ───────────────────────────────

function ShimmerSweep() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          "linear-gradient(105deg, transparent 30%, rgba(212,175,55,0.04) 50%, transparent 70%)",
        backgroundSize: "200% 200%",
      }}
      animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
    />
  );
}

// ─── Exported component ───────────────────────────────────────────────────────

export function MandalaBg() {
  return (
    <>
      {/* ── Top-left: Egyptian Solar, large, partially cropped ── */}
      <motion.div
        className="absolute pointer-events-none z-[3] text-primary"
        style={{ top: "-38%", left: "-18%", width: "70vw", maxWidth: 760 }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
      >
        <svg
          viewBox="-320 -320 640 640"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: "blur(0.4px)", opacity: 0.07 }}
        >
          <MandalaEgyptian animClass="" />
        </svg>
      </motion.div>

      {/* Outer ring counter-rotates for depth */}
      <motion.div
        className="absolute pointer-events-none z-[3] text-primary"
        style={{ top: "-38%", left: "-18%", width: "70vw", maxWidth: 760, opacity: 0.03 }}
        animate={{ rotate: [0, -360] }}
        transition={{ duration: 240, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="-320 -320 640 640" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke="currentColor">
            <circle r={318} strokeWidth={1.2} />
            <circle r={310} strokeWidth={0.4} strokeDasharray="8 6" />
          </g>
        </svg>
      </motion.div>

      {/* ── Bottom-right: Greek Geometric, large, partially cropped ── */}
      <motion.div
        className="absolute pointer-events-none z-[3] text-primary"
        style={{ bottom: "-35%", right: "-16%", width: "65vw", maxWidth: 720 }}
        animate={{ rotate: [0, -360] }}
        transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
      >
        <svg
          viewBox="-290 -290 580 580"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: "blur(0.3px)", opacity: 0.065 }}
        >
          <MandalaGreek animClass="" />
        </svg>
      </motion.div>

      {/* Outer ring co-rotates slowly */}
      <motion.div
        className="absolute pointer-events-none z-[3] text-primary"
        style={{ bottom: "-35%", right: "-16%", width: "65vw", maxWidth: 720, opacity: 0.025 }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 300, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="-290 -290 580 580" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke="currentColor">
            <circle r={288} strokeWidth={1.0} />
          </g>
        </svg>
      </motion.div>

      {/* ── Top-right edge: Mesopotamian Star, medium ── */}
      <motion.div
        className="absolute pointer-events-none z-[3] text-primary"
        style={{ top: "-22%", right: "-12%", width: "38vw", maxWidth: 420 }}
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 260, repeat: Infinity, ease: "linear" }}
      >
        <svg
          viewBox="-250 -250 500 500"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: "blur(0.5px)", opacity: 0.055 }}
        >
          <MandalaMesopotamian animClass="" />
        </svg>
      </motion.div>

      {/* ── Bottom-left edge: smaller Egyptian echo ── */}
      <motion.div
        className="absolute pointer-events-none z-[3] text-primary"
        style={{ bottom: "-18%", left: "-10%", width: "32vw", maxWidth: 380 }}
        animate={{ rotate: [0, -360] }}
        transition={{ duration: 220, repeat: Infinity, ease: "linear" }}
      >
        <svg
          viewBox="-320 -320 640 640"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: "blur(0.6px)", opacity: 0.045 }}
        >
          <MandalaEgyptian animClass="" />
        </svg>
      </motion.div>

      {/* ── Dead-center ghost mandala: Mesopotamian at very low opacity ── */}
      <motion.div
        className="absolute pointer-events-none z-[2] text-primary inset-0 flex items-center justify-center"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 400, repeat: Infinity, ease: "linear" }}
      >
        <svg
          viewBox="-250 -250 500 500"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "55vw", maxWidth: 600, filter: "blur(1px)", opacity: 0.03 }}
        >
          <MandalaMesopotamian animClass="" />
        </svg>
      </motion.div>

      {/* ── Diagonal shimmer sweep ── */}
      <ShimmerSweep />

      {/* ── Radial gold glow at center ── */}
      <div
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(184,134,11,0.055) 0%, transparent 70%)",
        }}
      />
    </>
  );
}
