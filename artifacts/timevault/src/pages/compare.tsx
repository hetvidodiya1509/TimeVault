import { useState } from "react";
import { civilizationsData } from "@/data/civilizations";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { CornerOrnaments } from "@/components/ui/CornerOrnaments";

export default function Compare() {
  const [civ1, setCiv1] = useState(civilizationsData[0].name);
  const [civ2, setCiv2] = useState(civilizationsData[1].name);

  const c1 = civilizationsData.find((c) => c.name === civ1)!;
  const c2 = civilizationsData.find((c) => c.name === civ2)!;

  const compareSections = [
    { id: "religion" as const, title: "Beliefs & Religion" },
    { id: "culture" as const, title: "Society & Culture" },
    { id: "architecture" as const, title: "Architecture" },
    { id: "inventions" as const, title: "Innovations" },
  ];

  return (
    <div className="container mx-auto px-4 py-16 min-h-screen">
      {/* Page header */}
      <div className="text-center mb-16">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs font-serif text-primary/50 tracking-[0.5em] uppercase mb-4"
        >
          TimeVault Archive
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif text-primary mb-2 uppercase tracking-[0.25em]"
        >
          A Convergence of Eras
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.2 }}
          className="w-32 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto my-4"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="text-muted-foreground font-serif italic text-sm tracking-wide"
        >
          Place two realms side-by-side upon the examining table.
        </motion.p>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 max-w-3xl mx-auto">
        <div className="space-y-2">
          <label className="text-xs font-serif text-primary/70 uppercase tracking-[0.3em] ml-1">
            First Subject
          </label>
          <Select value={civ1} onValueChange={setCiv1}>
            <SelectTrigger
              className="bg-card/50 border-card-border font-serif text-base rounded-none py-6"
              data-testid="select-civilization-1"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-card-border rounded-none">
              {civilizationsData.map((c) => (
                <SelectItem key={c.name} value={c.name} className="font-serif">
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-serif text-primary/70 uppercase tracking-[0.3em] ml-1">
            Second Subject
          </label>
          <Select value={civ2} onValueChange={setCiv2}>
            <SelectTrigger
              className="bg-card/50 border-card-border font-serif text-base rounded-none py-6"
              data-testid="select-civilization-2"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-card-border rounded-none">
              {civilizationsData.map((c) => (
                <SelectItem key={c.name} value={c.name} className="font-serif">
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Comparison grid */}
      <div className="space-y-14">
        {compareSections.map((section, idx) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="space-y-5"
          >
            {/* Section label */}
            <div className="flex items-center gap-4">
              <div className="h-px bg-gradient-to-r from-transparent to-primary/25 flex-grow" />
              <h3 className="text-sm font-serif text-primary/80 uppercase tracking-[0.3em] bg-card/40 border border-primary/15 px-5 py-2">
                {section.title}
              </h3>
              <div className="h-px bg-gradient-to-l from-transparent to-primary/25 flex-grow" />
            </div>

            {/* Side-by-side panels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Card
                className="ancient-card bg-card/30 border-card-border/50 rounded-sm relative overflow-hidden parchment-section"
                data-testid={`compare-${section.id}-left`}
              >
                <CornerOrnaments size="sm" opacity="opacity-10" />
                <CardContent className="p-6">
                  <span className="block mb-4 text-[10px] font-serif text-primary/60 uppercase tracking-[0.4em]">
                    {c1.name}
                  </span>
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />
                  <p className="font-sans text-foreground/75 leading-relaxed text-sm">{c1[section.id]}</p>
                </CardContent>
              </Card>

              <Card
                className="ancient-card bg-card/30 border-card-border/50 rounded-sm relative overflow-hidden parchment-section"
                data-testid={`compare-${section.id}-right`}
              >
                <CornerOrnaments size="sm" opacity="opacity-10" />
                <CardContent className="p-6">
                  <span className="block mb-4 text-[10px] font-serif text-primary/60 uppercase tracking-[0.4em]">
                    {c2.name}
                  </span>
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />
                  <p className="font-sans text-foreground/75 leading-relaxed text-sm">{c2[section.id]}</p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
