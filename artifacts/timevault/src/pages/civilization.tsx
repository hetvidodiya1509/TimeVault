import { useParams } from "wouter";
import { getCivilizationBySlug } from "@/data/civilizations";
import NotFound from "./not-found";
import { motion } from "framer-motion";
import { BookOpen, Star, Palette, Building2, Lightbulb, Users, Info, MessageCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CornerOrnaments } from "@/components/ui/CornerOrnaments";
import { useState } from "react";

export default function CivilizationDetail() {
  const params = useParams();
  const slug = params.name;

  if (!slug) return <NotFound />;

  const civ = getCivilizationBySlug(slug);

  if (!civ) return <NotFound />;

  const sections = [
    { id: "history", title: "History", content: civ.history, icon: BookOpen },
    { id: "religion", title: "Religion & Mythology", content: civ.religion, icon: Star },
    { id: "culture", title: "Culture & Society", content: civ.culture, icon: Palette },
    { id: "architecture", title: "Architecture", content: civ.architecture, icon: Building2 },
    { id: "inventions", title: "Inventions & Discoveries", content: civ.inventions, icon: Lightbulb },
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Hero */}
      <div className="pt-24 pb-20 text-center border-b border-card-border/30 relative overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_30%,rgba(184,134,11,0.07),transparent)]" />
        {/* Parchment noise */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
        {/* Decorative lines */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        <div className="relative z-10 px-4 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-serif text-primary/50 tracking-[0.5em] uppercase mb-6"
          >
            TimeVault Archive
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif text-primary uppercase tracking-[0.2em] drop-shadow-[0_0_30px_rgba(184,134,11,0.2)]"
          >
            {civ.name}
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="w-48 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent mx-auto my-6"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="max-w-3xl mx-auto text-base md:text-lg text-foreground/75 font-sans leading-relaxed"
          >
            {civ.overview}
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl mt-20 space-y-28">
        {/* Main Content Sections */}
        {sections.map((section) => (
          <motion.section
            key={section.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            {/* Section header with icon */}
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px bg-gradient-to-r from-transparent to-primary/30 flex-grow" />
              <div className="flex items-center gap-3 bg-card/50 border border-primary/20 px-5 py-2 rounded-sm">
                <section.icon className="w-5 h-5 text-primary/80" />
                <span className="font-serif text-sm text-primary tracking-[0.2em] uppercase">{section.title}</span>
              </div>
              <div className="h-px bg-gradient-to-l from-transparent to-primary/30 flex-grow" />
            </div>

            {/* Content with left manuscript border accent */}
            <div className="relative pl-6 border-l border-primary/15">
              <div className="absolute -left-px top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-primary/15 to-transparent" />
              <div className="prose prose-invert prose-lg mx-auto prose-p:font-sans prose-p:leading-loose prose-p:text-foreground/80">
                <p>{section.content}</p>
              </div>
            </div>
          </motion.section>
        ))}

        {/* Notable Figures */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="ornamental-divider" />
          <h2 className="text-3xl font-serif text-center text-primary mb-3 tracking-[0.25em] uppercase flex items-center justify-center gap-3">
            <Users className="w-7 h-7" />
            Notable Figures
          </h2>
          <p className="text-center text-muted-foreground font-serif italic text-sm mb-12 tracking-wide">
            Those who shaped an era
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {civ.famous_people.map((person, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card
                  className="ancient-card bg-card/40 border-card-border rounded-sm relative overflow-hidden parchment-section"
                  data-testid={`card-person-${i}`}
                >
                  <CornerOrnaments size="sm" opacity="opacity-15" />
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                  <CardHeader className="pb-2 pt-6">
                    <CardTitle className="font-serif text-lg text-primary tracking-wide">{person.name}</CardTitle>
                    <div className="text-xs font-serif italic text-muted-foreground tracking-wide">{person.role}</div>
                  </CardHeader>
                  <CardContent className="font-sans text-foreground/75 leading-relaxed text-sm pb-6">
                    {person.achievement}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Fun Facts */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="ornamental-divider" />
          <h2 className="text-3xl font-serif text-center text-primary mb-3 tracking-[0.25em] uppercase flex items-center justify-center gap-3">
            <Info className="w-7 h-7" />
            Lost Secrets
          </h2>
          <p className="text-center text-muted-foreground font-serif italic text-sm mb-12 tracking-wide">
            Fragments from the archive
          </p>
          <div className="grid gap-4">
            {civ.fun_facts.map((fact, i) => (
              <ExpandableFact key={i} fact={fact} index={i} />
            ))}
          </div>
        </motion.section>

        {/* FAQs */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="ornamental-divider" />
          <h2 className="text-3xl font-serif text-center text-primary mb-3 tracking-[0.25em] uppercase flex items-center justify-center gap-3">
            <MessageCircle className="w-7 h-7" />
            Scholarly Inquiries
          </h2>
          <p className="text-center text-muted-foreground font-serif italic text-sm mb-12 tracking-wide">
            Questions from the learned
          </p>
          <div className="manuscript-border p-1 relative">
            <CornerOrnaments size="md" opacity="opacity-25" />
            <Accordion type="single" collapsible className="w-full">
              {civ.faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-b border-card-border/40 px-4"
                  data-testid={`faq-item-${i}`}
                >
                  <AccordionTrigger className="font-serif text-base text-foreground hover:text-primary transition-colors text-left py-5 tracking-wide">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="font-sans text-foreground/70 leading-relaxed text-sm pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

function ExpandableFact({ fact, index }: { fact: string; index: number }) {
  const [open, setOpen] = useState(false);
  const preview = fact.length > 120 ? fact.slice(0, 120) + "…" : fact;

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04 }}
    >
      <Card
        className="ancient-card bg-card/20 border-primary/15 rounded-sm cursor-pointer relative overflow-hidden"
        onClick={() => setOpen(!open)}
        data-testid={`card-fact-${index}`}
      >
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/60 via-primary/30 to-transparent" />
        <CardContent className="p-5 font-sans text-foreground/85 italic text-sm leading-relaxed flex justify-between items-start gap-4">
          <span>{open ? fact : preview}</span>
          {fact.length > 120 && (
            <span className="shrink-0 text-primary/60 font-serif text-xs tracking-wider mt-0.5 select-none">
              {open ? "▲" : "▼"}
            </span>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
