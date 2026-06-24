import { useState } from "react";
import { civilizationsData } from "@/data/civilizations";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function Compare() {
  const [civ1, setCiv1] = useState(civilizationsData[0].name);
  const [civ2, setCiv2] = useState(civilizationsData[1].name);

  const c1 = civilizationsData.find(c => c.name === civ1)!;
  const c2 = civilizationsData.find(c => c.name === civ2)!;

  const compareSections = [
    { id: "religion", title: "Beliefs" },
    { id: "culture", title: "Society" },
    { id: "architecture", title: "Monuments" },
    { id: "inventions", title: "Innovations" },
  ] as const;

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4 uppercase tracking-widest">
          A Convergence of Eras
        </h1>
        <p className="text-muted-foreground font-serif italic">
          Place two realms side-by-side upon the examining table.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="space-y-2">
          <label className="text-xs font-serif text-primary uppercase tracking-widest ml-1">First Subject</label>
          <Select value={civ1} onValueChange={setCiv1}>
            <SelectTrigger className="bg-card/50 border-card-border font-serif text-lg rounded-sm py-6">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-card-border rounded-sm">
              {civilizationsData.map(c => (
                <SelectItem key={c.name} value={c.name} className="font-serif">{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <label className="text-xs font-serif text-primary uppercase tracking-widest ml-1">Second Subject</label>
          <Select value={civ2} onValueChange={setCiv2}>
            <SelectTrigger className="bg-card/50 border-card-border font-serif text-lg rounded-sm py-6">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card border-card-border rounded-sm">
              {civilizationsData.map(c => (
                <SelectItem key={c.name} value={c.name} className="font-serif">{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-12">
        {compareSections.map(section => (
          <motion.div 
            key={section.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-serif text-center text-primary border-b border-primary/20 pb-4 uppercase tracking-wider">
              {section.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-card/30 border-card-border/50 rounded-sm">
                <CardContent className="p-6 font-sans text-foreground/80 leading-relaxed">
                  <span className="block mb-4 text-xs font-serif text-muted-foreground uppercase tracking-widest">{c1.name}</span>
                  {c1[section.id]}
                </CardContent>
              </Card>
              <Card className="bg-card/30 border-card-border/50 rounded-sm">
                <CardContent className="p-6 font-sans text-foreground/80 leading-relaxed">
                  <span className="block mb-4 text-xs font-serif text-muted-foreground uppercase tracking-widest">{c2.name}</span>
                  {c2[section.id]}
                </CardContent>
              </Card>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
