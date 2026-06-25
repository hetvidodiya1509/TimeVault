import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import {
  innovations,
  featuredInnovations,
  innovationsByCivilization,
  civilizationMeta,
  type Innovation,
} from "@/data/innovations";

// ─── Utility ────────────────────────────────────────────────────────────────

const civOrder = ["Ancient India", "Ancient Egypt", "Ancient Greece", "Ancient Rome"];

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────

export default function Innovations() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <HeroSection />
      <HallOfInnovation />
      <IndiaExhibit />
      <EgyptExhibit />
      <GreeceExhibit />
      <RomeExhibit />
      <LegacySection />
    </div>
  );
}

// ─── 1. Hero ─────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden border-b border-card-border/30">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(184,134,11,0.08),transparent)]" />

      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 px-4 max-w-5xl mx-auto"
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.8em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 1.2 }}
          className="text-xs font-serif text-primary/50 uppercase tracking-[0.5em] mb-8"
        >
          TimeVault — Grand Exhibition
        </motion.p>

        {/* Museum exhibition number */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-[12rem] leading-none font-serif text-primary/5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none whitespace-nowrap"
          aria-hidden
        >
          {innovations.length}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="text-4xl sm:text-6xl md:text-7xl font-serif text-primary uppercase tracking-[0.2em] drop-shadow-[0_0_50px_rgba(184,134,11,0.25)] relative z-10"
        >
          Ancient
          <br />
          <span className="text-5xl sm:text-7xl md:text-8xl">Innovations</span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="w-48 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent mx-auto my-8"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-muted-foreground font-serif italic text-base sm:text-lg tracking-wide max-w-xl mx-auto"
        >
          Humanity's greatest discoveries — born before the modern world existed.
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex justify-center gap-12 mt-14"
        >
          {[
            { value: "4", label: "Civilizations" },
            { value: innovations.length.toString(), label: "Innovations" },
            { value: "5,000+", label: "Years of Discovery" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-serif text-primary tracking-wider">{value}</div>
              <div className="text-[10px] font-serif text-muted-foreground tracking-[0.3em] uppercase mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] font-serif text-primary/40 tracking-[0.4em] uppercase">Enter the Exhibition</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-px h-10 bg-gradient-to-b from-primary/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}

// ─── 2. Hall of Innovation (4 featured, alternating) ─────────────────────────

function HallOfInnovation() {
  return (
    <section className="relative py-32">
      <div className="text-center mb-20 px-4">
        <FadeIn>
          <p className="text-xs font-serif text-primary/50 tracking-[0.5em] uppercase mb-4">Gallery I</p>
          <h2 className="text-3xl sm:text-5xl font-serif text-primary uppercase tracking-[0.2em]">
            Hall of Innovation
          </h2>
          <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto mt-5" />
          <p className="text-muted-foreground font-serif italic text-sm mt-4 tracking-wide">
            Four discoveries that permanently altered human civilization.
          </p>
        </FadeIn>
      </div>

      {/* Central spine */}
      <div className="relative max-w-5xl mx-auto px-4">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-primary/15 to-transparent hidden md:block" />

        <div className="space-y-0">
          {featuredInnovations.map((inv, i) => (
            <HallExhibit key={inv.id} innovation={inv} index={i} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HallExhibit({
  innovation,
  index,
  flip,
}: {
  innovation: Innovation;
  index: number;
  flip: boolean;
}) {
  const meta = civilizationMeta[innovation.civilization];
  const num = String(index + 1).padStart(2, "0");

  return (
    <FadeIn delay={index * 0.1}>
      <div className={`relative flex flex-col md:flex-row items-center gap-0 md:gap-0 mb-0 ${flip ? "md:flex-row-reverse" : ""}`}>
        {/* Content panel */}
        <div className={`flex-1 py-16 px-6 md:px-12 ${flip ? "md:text-right" : ""}`}>
          {/* Exhibition number watermark */}
          <div className={`text-[8rem] leading-none font-serif ${meta.number} select-none -mb-8 ${flip ? "text-right" : "text-left"}`} aria-hidden>
            {num}
          </div>

          <div className={`flex items-center gap-3 mb-4 ${flip ? "justify-end" : ""}`}>
            <span className={`text-[10px] font-serif tracking-[0.35em] uppercase border px-3 py-1 ${meta.badge}`}>
              {innovation.civilization.replace("Ancient ", "")}
            </span>
            <span className="text-xs font-serif text-muted-foreground italic">{innovation.era}</span>
          </div>

          <h3 className={`text-3xl sm:text-4xl font-serif ${meta.accent} uppercase tracking-[0.12em] mb-5 leading-tight`}>
            {innovation.name}
          </h3>

          <div className={`w-16 h-px bg-gradient-to-r from-primary/50 to-transparent mb-5 ${flip ? "ml-auto" : ""}`} />

          <p className="font-sans text-foreground/75 leading-relaxed text-sm mb-5 max-w-sm">
            {innovation.description}
          </p>

          <div className={`border-l-2 border-primary/30 pl-4 ${flip ? "border-l-0 border-r-2 pr-4 pl-0 text-right" : ""}`}>
            <p className="text-xs font-serif italic text-muted-foreground leading-relaxed">
              <span className="text-primary/60 not-italic tracking-wider uppercase text-[9px]">Historical Impact — </span>
              {innovation.impact}
            </p>
          </div>
        </div>

        {/* Central spine node */}
        <div className="hidden md:flex flex-col items-center shrink-0 w-12 relative z-10">
          <div className={`w-4 h-4 rounded-full border-2 ${meta.border} bg-background ring-4 ring-background`} />
        </div>

        {/* Decorative artifact frame (right/left side) */}
        <div className="flex-1 flex items-center justify-center py-16 px-6 md:px-12">
          <div className={`relative w-56 h-56 sm:w-64 sm:h-64 border ${meta.border} bg-gradient-to-br from-card/60 to-card/20`}>
            {/* Corner ornaments */}
            <div className={`absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 ${meta.border}`} />
            <div className={`absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 ${meta.border}`} />
            <div className={`absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 ${meta.border}`} />
            <div className={`absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 ${meta.border}`} />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <div className={`text-5xl sm:text-6xl font-serif ${meta.accent} opacity-20 leading-none mb-2`}>
                {innovation.shortName.charAt(0)}
              </div>
              <div className={`text-sm font-serif ${meta.accent} tracking-[0.2em] uppercase`}>
                {innovation.shortName}
              </div>
              <div className="w-8 h-px bg-primary/30 mx-auto my-2" />
              <div className="text-[10px] font-serif text-muted-foreground tracking-wider">{innovation.era}</div>
            </div>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

// ─── 3. India — Horizontal Scroll ─────────────────────────────────────────────

function IndiaExhibit() {
  const items = innovationsByCivilization("Ancient India");
  const meta = civilizationMeta["Ancient India"];

  return (
    <section className="py-24 border-t border-card-border/20 bg-gradient-to-br from-amber-950/10 to-transparent">
      <FadeIn className="px-4 max-w-7xl mx-auto mb-12">
        <ExhibitHeader civ="Ancient India" meta={meta} gallery="Gallery II" />
      </FadeIn>

      {/* Horizontal scroll track */}
      <div
        className="flex gap-5 overflow-x-auto pb-6 px-4 md:px-8 snap-x snap-mandatory scrollbar-thin scrollbar-track-transparent scrollbar-thumb-amber-800/30"
        style={{ scrollbarWidth: "thin" }}
        data-testid="scroll-india"
      >
        {items.map((inv, i) => (
          <HScrollCard key={inv.id} innovation={inv} meta={meta} index={i} />
        ))}
      </div>

      <div className="text-center mt-6">
        <span className="text-[10px] font-serif text-muted-foreground tracking-[0.3em] uppercase opacity-50">
          ← Scroll to explore →
        </span>
      </div>
    </section>
  );
}

function HScrollCard({ innovation, meta, index }: { innovation: Innovation; meta: ReturnType<typeof civilizationMeta[string]["accent"] extends string ? () => typeof civilizationMeta[string] : never>; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="snap-start shrink-0 w-72 sm:w-80"
      data-testid={`card-innovation-${innovation.id}`}
    >
      <div className={`h-full border ${meta.border} bg-gradient-to-b from-amber-950/20 to-card/20 relative overflow-hidden group ancient-card`}>
        <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent group-hover:via-amber-400/70 transition-all duration-500`} />
        <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-amber-700/30 group-hover:border-amber-500/50 transition-colors duration-400" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-amber-700/30 group-hover:border-amber-500/50 transition-colors duration-400" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-amber-700/30 group-hover:border-amber-500/50 transition-colors duration-400" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-amber-700/30 group-hover:border-amber-500/50 transition-colors duration-400" />

        <div className="p-7">
          <div className="text-[8px] font-serif text-amber-400/50 tracking-[0.4em] uppercase mb-4">{innovation.era}</div>
          <h4 className="text-xl font-serif text-amber-400 tracking-wide mb-3 leading-snug">{innovation.name}</h4>
          <div className="w-8 h-px bg-amber-700/50 mb-4" />
          <p className="text-xs font-sans text-foreground/70 leading-relaxed mb-4">{innovation.description}</p>
          <p className="text-[11px] font-serif italic text-amber-400/50 leading-relaxed border-l border-amber-800/40 pl-3">{innovation.impact}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── 4. Egypt — Mosaic Grid ─────────────────────────────────────────────────

function EgyptExhibit() {
  const items = innovationsByCivilization("Ancient Egypt");
  const meta = civilizationMeta["Ancient Egypt"];
  const [featured, ...rest] = items;

  return (
    <section className="py-24 border-t border-card-border/20 bg-gradient-to-bl from-yellow-950/10 to-transparent">
      <FadeIn className="px-4 max-w-7xl mx-auto mb-12">
        <ExhibitHeader civ="Ancient Egypt" meta={meta} gallery="Gallery III" />
      </FadeIn>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 grid-rows-auto gap-4">
        {/* Featured large tile */}
        <FadeIn className="col-span-2 md:col-span-2 lg:col-span-3 row-span-2">
          <MosaicTile innovation={featured} meta={meta} large />
        </FadeIn>

        {/* Remaining tiles */}
        {rest.map((inv, i) => (
          <FadeIn key={inv.id} delay={i * 0.07} className="col-span-1 md:col-span-1 lg:col-span-3">
            <MosaicTile innovation={inv} meta={meta} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function MosaicTile({
  innovation,
  meta,
  large = false,
}: {
  innovation: Innovation;
  meta: typeof civilizationMeta[string];
  large?: boolean;
}) {
  return (
    <div
      className={`relative border ${meta.border} bg-gradient-to-br from-yellow-950/20 to-card/20 group ancient-card overflow-hidden ${large ? "min-h-[320px]" : "min-h-[160px]"}`}
      data-testid={`card-innovation-${innovation.id}`}
    >
      <div className={`absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent group-hover:via-yellow-400/60 transition-all duration-500`} />
      <div className={`absolute inset-0 ${meta.number} text-[6rem] font-serif leading-none flex items-end justify-end p-2 select-none pointer-events-none overflow-hidden`} aria-hidden>
        {innovation.shortName.charAt(0)}
      </div>

      <div className={`relative z-10 p-5 flex flex-col h-full justify-between ${large ? "p-8" : ""}`}>
        <div>
          <span className={`text-[9px] font-serif tracking-[0.35em] uppercase ${meta.accent} opacity-60`}>{innovation.era}</span>
          <h4 className={`font-serif text-yellow-300 tracking-wide leading-snug mt-1 mb-3 ${large ? "text-2xl" : "text-base"}`}>
            {innovation.name}
          </h4>
          {large && (
            <>
              <div className="w-10 h-px bg-yellow-700/50 mb-4" />
              <p className="text-xs font-sans text-foreground/70 leading-relaxed mb-4">{innovation.description}</p>
            </>
          )}
        </div>
        {large && (
          <p className="text-[11px] font-serif italic text-yellow-400/50 leading-relaxed border-l border-yellow-800/40 pl-3">
            {innovation.impact}
          </p>
        )}
        {!large && (
          <p className="text-[10px] font-sans text-foreground/50 leading-relaxed line-clamp-2 mt-1">{innovation.description}</p>
        )}
      </div>
    </div>
  );
}

// ─── 5. Greece — Vertical Timeline ────────────────────────────────────────────

function GreeceExhibit() {
  const items = innovationsByCivilization("Ancient Greece");
  const meta = civilizationMeta["Ancient Greece"];

  return (
    <section className="py-24 border-t border-card-border/20 bg-gradient-to-br from-sky-950/10 to-transparent">
      <FadeIn className="px-4 max-w-4xl mx-auto mb-16">
        <ExhibitHeader civ="Ancient Greece" meta={meta} gallery="Gallery IV" />
      </FadeIn>

      <div className="max-w-4xl mx-auto px-4 relative">
        {/* Central vertical line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sky-700/40 via-sky-700/20 to-transparent hidden sm:block" />

        <div className="space-y-0">
          {items.map((inv, i) => {
            const flip = i % 2 === 1;
            return (
              <FadeIn key={inv.id} delay={i * 0.08}>
                <div className={`relative flex items-center gap-0 ${flip ? "flex-row-reverse" : "flex-row"}`}>
                  {/* Content */}
                  <div className={`flex-1 py-8 ${flip ? "sm:pl-10 text-right" : "sm:pr-10"}`}>
                    <div className={`border ${meta.border} bg-gradient-to-br from-sky-950/20 to-card/20 p-5 relative group ancient-card overflow-hidden`}
                      data-testid={`card-innovation-${inv.id}`}>
                      <div className={`absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-sky-500/30 to-transparent group-hover:via-sky-400/60 transition-all duration-500`} />
                      <span className="text-[9px] font-serif text-sky-400/50 tracking-[0.35em] uppercase">{inv.era}</span>
                      <h4 className="text-lg font-serif text-sky-300 tracking-wide mt-1 mb-3">{inv.name}</h4>
                      <div className={`w-8 h-px bg-sky-700/50 mb-3 ${flip ? "ml-auto" : ""}`} />
                      <p className="text-xs font-sans text-foreground/70 leading-relaxed mb-3">{inv.description}</p>
                      <p className={`text-[10px] font-serif italic text-sky-400/50 leading-relaxed border-sky-800/30 pl-3 ${flip ? "border-r border-l-0 pr-3 pl-0" : "border-l"}`}>
                        {inv.impact}
                      </p>
                    </div>
                  </div>

                  {/* Spine node */}
                  <div className="hidden sm:flex flex-col items-center shrink-0 w-8 z-10">
                    <div className="w-3 h-3 rounded-full bg-sky-700/60 border border-sky-500/50 ring-2 ring-background" />
                  </div>

                  {/* Era label (opposite side) */}
                  <div className={`flex-1 hidden sm:flex items-center py-8 ${flip ? "sm:pr-10 justify-end" : "sm:pl-10"}`}>
                    <span className={`text-xs font-serif text-sky-400/30 tracking-wider italic`}>{inv.era}</span>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── 6. Rome — Bold Alternating Panels ────────────────────────────────────────

function RomeExhibit() {
  const items = innovationsByCivilization("Ancient Rome");
  const meta = civilizationMeta["Ancient Rome"];

  return (
    <section className="py-24 border-t border-card-border/20 bg-gradient-to-bl from-red-950/10 to-transparent">
      <FadeIn className="px-4 max-w-7xl mx-auto mb-16">
        <ExhibitHeader civ="Ancient Rome" meta={meta} gallery="Gallery V" />
      </FadeIn>

      <div className="space-y-0">
        {items.map((inv, i) => {
          const flip = i % 2 === 1;
          return (
            <FadeIn key={inv.id} delay={i * 0.07}>
              <div
                className={`flex flex-col sm:flex-row border-t border-card-border/20 ${flip ? "sm:flex-row-reverse" : ""}`}
                data-testid={`card-innovation-${inv.id}`}
              >
                {/* Large number + name panel */}
                <div className={`flex-1 bg-gradient-to-br from-red-950/20 to-transparent px-8 sm:px-16 py-14 flex flex-col justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 text-[10rem] font-serif text-red-950/20 leading-none flex items-center justify-end pr-4 select-none pointer-events-none" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="text-[9px] font-serif text-red-400/50 tracking-[0.4em] uppercase mb-3">{inv.era}</span>
                  <h4 className="text-2xl sm:text-3xl font-serif text-red-300 uppercase tracking-[0.15em] leading-tight mb-4 relative z-10">
                    {inv.name}
                  </h4>
                  <div className="w-12 h-[2px] bg-gradient-to-r from-red-700/60 to-transparent" />
                </div>

                {/* Description + impact panel */}
                <div className="flex-1 border-l border-red-900/20 px-8 sm:px-12 py-14 flex flex-col justify-center gap-4">
                  <p className="font-sans text-foreground/75 leading-relaxed text-sm">{inv.description}</p>
                  <div className="w-full h-px bg-red-900/20" />
                  <p className="text-[11px] font-serif italic text-red-400/50 leading-relaxed">{inv.impact}</p>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}

// ─── 7. Legacy Closing ────────────────────────────────────────────────────────

function LegacySection() {
  return (
    <section className="relative py-32 text-center border-t border-card-border/30 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(184,134,11,0.05),transparent)]" />

      <FadeIn className="relative z-10 max-w-2xl mx-auto px-4">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-primary/40 mx-auto mb-8" />
        <p className="text-[10px] font-serif text-primary/40 tracking-[0.5em] uppercase mb-6">End of Exhibition</p>
        <h2 className="text-3xl sm:text-4xl font-serif text-primary uppercase tracking-[0.2em] mb-6">
          The Living Legacy
        </h2>
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto mb-6" />
        <p className="text-muted-foreground font-serif italic text-sm leading-relaxed">
          These inventions did not belong to their age. They belong to every age —
          including ours. Every time you write, vote, calculate, or heal, you carry
          the work of ancient hands.
        </p>

        <div className="flex justify-center gap-8 mt-12">
          <Link
            href="/explore"
            className="font-serif text-xs text-primary/60 hover:text-primary tracking-[0.3em] uppercase transition-colors border border-primary/20 hover:border-primary/50 px-6 py-3"
            data-testid="link-explore-civilizations"
          >
            Explore Civilizations
          </Link>
          <Link
            href="/legends"
            className="font-serif text-xs text-primary/60 hover:text-primary tracking-[0.3em] uppercase transition-colors border border-primary/20 hover:border-primary/50 px-6 py-3"
            data-testid="link-hall-of-legends"
          >
            Hall of Legends
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}

// ─── Shared section header ────────────────────────────────────────────────────

function ExhibitHeader({
  civ,
  meta,
  gallery,
}: {
  civ: string;
  meta: typeof civilizationMeta[string];
  gallery: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-card-border/30 pb-8">
      <div>
        <p className="text-[10px] font-serif text-muted-foreground tracking-[0.4em] uppercase mb-3">{gallery}</p>
        <h2 className={`text-3xl sm:text-4xl font-serif ${meta.accent} uppercase tracking-[0.2em]`}>
          {meta.tagline}
        </h2>
        <p className="text-sm font-serif text-muted-foreground italic mt-2">{civ}</p>
      </div>
      <div className="text-right">
        <div className={`text-5xl font-serif ${meta.number.replace("/20", "/30")} leading-none`}>
          {innovationsByCivilization(civ).length}
        </div>
        <div className="text-[9px] font-serif text-muted-foreground tracking-[0.3em] uppercase">Innovations</div>
      </div>
    </div>
  );
}

// Helper to fix TypeScript for civilizationMeta value type
declare module "@/data/innovations" {
  // eslint-disable-next-line @typescript-eslint/no-empty-interface
  interface CivilizationMetaValue {
    accent: string;
    border: string;
    badge: string;
    number: string;
    tagline: string;
  }
}
