import { useState, useMemo } from "react";
import { Link } from "wouter";
import { civilizationsData, getCivilizationSlug } from "@/data/civilizations";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Crown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CornerOrnaments } from "@/components/ui/CornerOrnaments";

interface Legend {
  name: string;
  role: string;
  achievement: string;
  civilization: string;
  civilizationSlug: string;
}

const ALL_FILTER = "All";

const civilizationAccents: Record<string, string> = {
  "Ancient India":  "from-amber-900/30 to-amber-800/10  border-amber-700/30",
  "Ancient Egypt":  "from-yellow-900/30 to-yellow-700/10 border-yellow-600/30",
  "Ancient Greece": "from-sky-900/30   to-sky-800/10    border-sky-700/30",
  "Ancient Rome":   "from-red-900/25   to-red-800/10    border-red-700/25",
};

const civilizationBadge: Record<string, string> = {
  "Ancient India":  "text-amber-400/80  border-amber-500/30  bg-amber-950/40",
  "Ancient Egypt":  "text-yellow-400/80 border-yellow-500/30 bg-yellow-950/40",
  "Ancient Greece": "text-sky-400/80    border-sky-500/30    bg-sky-950/40",
  "Ancient Rome":   "text-red-400/80    border-red-500/30    bg-red-950/40",
};

export default function Legends() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(ALL_FILTER);

  const allLegends: Legend[] = useMemo(
    () =>
      civilizationsData.flatMap((civ) =>
        civ.famous_people.map((p) => ({
          ...p,
          civilization: civ.name,
          civilizationSlug: getCivilizationSlug(civ.name),
        }))
      ),
    []
  );

  const civilizationNames = [ALL_FILTER, ...civilizationsData.map((c) => c.name)];

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return allLegends.filter((l) => {
      const matchesCiv = filter === ALL_FILTER || l.civilization === filter;
      const matchesSearch =
        !q ||
        l.name.toLowerCase().includes(q) ||
        l.role.toLowerCase().includes(q) ||
        l.achievement.toLowerCase().includes(q);
      return matchesCiv && matchesSearch;
    });
  }, [allLegends, search, filter]);

  return (
    <div className="min-h-screen pb-24">
      {/* Page hero */}
      <div className="relative pt-20 pb-16 text-center overflow-hidden border-b border-card-border/30">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_30%,rgba(184,134,11,0.07),transparent)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative z-10"
        >
          <p className="text-xs font-serif text-primary/50 tracking-[0.5em] uppercase mb-5">
            TimeVault Archive
          </p>

          {/* Decorative crown */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/40" />
            <Crown className="w-6 h-6 text-primary/60" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/40" />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-5xl md:text-6xl font-serif text-primary uppercase tracking-[0.2em] drop-shadow-[0_0_30px_rgba(184,134,11,0.2)]"
          >
            Hall of Legends
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="w-40 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto my-5"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground font-serif italic text-sm tracking-wide max-w-lg mx-auto px-4"
          >
            The architects, philosophers, generals, and visionaries who shaped the ancient world.
          </motion.p>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl mt-12">
        {/* Search + filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          {/* Search */}
          <div className="relative flex-grow manuscript-border">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50 w-4 h-4" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, role, or achievement…"
              className="pl-11 py-5 bg-card/30 border-0 focus-visible:ring-primary/30 font-sans text-sm rounded-none"
              data-testid="input-search-legends"
            />
          </div>

          {/* Civilization filter pills */}
          <div className="flex flex-wrap gap-2 items-center">
            {civilizationNames.map((civ) => (
              <Button
                key={civ}
                variant="ghost"
                size="sm"
                onClick={() => setFilter(civ)}
                className={`font-serif text-xs tracking-[0.15em] rounded-none border transition-all duration-300 px-4 py-2 ${
                  filter === civ
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-primary/20 text-muted-foreground hover:text-primary hover:border-primary/40"
                }`}
                data-testid={`filter-${civ.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {civ === ALL_FILTER ? "All Eras" : civ.replace("Ancient ", "")}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Results count */}
        <div className="text-xs font-serif text-muted-foreground tracking-wider mb-8 text-right">
          {filtered.length} figure{filtered.length !== 1 ? "s" : ""} in the archive
        </div>

        {/* Legend cards grid */}
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            >
              {filtered.map((legend, i) => (
                <LegendCard key={`${legend.civilization}-${legend.name}`} legend={legend} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-28 text-muted-foreground font-serif italic"
            >
              No figures found in the archive.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function LegendCard({ legend, index }: { legend: Legend; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const accent = civilizationAccents[legend.civilization] ?? "from-card/40 to-card/20 border-card-border";
  const badge  = civilizationBadge[legend.civilization]  ?? "text-primary/70 border-primary/20 bg-card/40";
  const shortAchievement = legend.achievement.length > 140
    ? legend.achievement.slice(0, 140) + "…"
    : legend.achievement;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.4) }}
      data-testid={`card-legend-${legend.name.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div
        className={`
          group relative h-full flex flex-col overflow-hidden rounded-sm border
          bg-gradient-to-b ${accent}
          ancient-card cursor-default
        `}
      >
        {/* Decorative top bar */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent group-hover:via-primary/70 transition-all duration-500" />

        {/* Corner ornaments — lightweight, no component import overhead */}
        <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-primary/20 group-hover:border-primary/50 transition-colors duration-400 pointer-events-none" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-primary/20 group-hover:border-primary/50 transition-colors duration-400 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-primary/20 group-hover:border-primary/50 transition-colors duration-400 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-primary/20 group-hover:border-primary/50 transition-colors duration-400 pointer-events-none" />

        <div className="flex flex-col flex-grow p-5 pt-6">
          {/* Civilization badge */}
          <div className="mb-4">
            <span className={`inline-block text-[10px] font-serif tracking-[0.3em] uppercase border px-2 py-0.5 ${badge}`}>
              {legend.civilization.replace("Ancient ", "")}
            </span>
          </div>

          {/* Name */}
          <h3 className="font-serif text-lg text-primary tracking-wide leading-snug mb-1 group-hover:text-primary/90 transition-colors">
            {legend.name}
          </h3>

          {/* Role */}
          <p className="text-xs font-serif italic text-muted-foreground mb-4 leading-relaxed">
            {legend.role}
          </p>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-primary/25 via-primary/10 to-transparent mb-4" />

          {/* Achievement */}
          <p className="font-sans text-foreground/70 text-xs leading-relaxed flex-grow">
            {expanded ? legend.achievement : shortAchievement}
          </p>

          {/* Expand toggle */}
          {legend.achievement.length > 140 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-3 self-start text-[10px] font-serif text-primary/60 hover:text-primary tracking-wider uppercase transition-colors"
              data-testid={`button-expand-${legend.name.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {expanded ? "Read less ▲" : "Read more ▼"}
            </button>
          )}

          {/* Link to civilization page */}
          <Link
            href={`/civilization/${legend.civilizationSlug}`}
            className="mt-4 text-[10px] font-serif text-primary/40 hover:text-primary/70 tracking-[0.25em] uppercase transition-colors"
            data-testid={`link-civilization-${legend.civilizationSlug}`}
          >
            View {legend.civilization} →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
