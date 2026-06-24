import { useParams } from "wouter";
import { getCivilizationBySlug } from "@/data/civilizations";
import NotFound from "./not-found";
import { motion } from "framer-motion";
import { BookOpen, Star, Palette, Building2, Lightbulb, Users, Info, MessageCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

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
      <div className="pt-24 pb-16 text-center border-b border-card-border/30 bg-background/50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-background to-background" />
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif text-primary uppercase tracking-[0.2em] relative z-10"
        >
          {civ.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-foreground/80 font-sans leading-relaxed px-4 relative z-10"
        >
          {civ.overview}
        </motion.p>
      </div>

      <div className="container mx-auto px-4 max-w-5xl mt-16 space-y-24">
        {/* Main Content Sections */}
        {sections.map((section, index) => (
          <motion.section 
            key={section.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px bg-primary/30 flex-grow" />
              <section.icon className="w-8 h-8 text-primary" />
              <div className="h-px bg-primary/30 flex-grow" />
            </div>
            <h2 className="text-3xl font-serif text-center text-primary mb-8 tracking-widest uppercase">
              {section.title}
            </h2>
            <div className="prose prose-invert prose-lg mx-auto prose-p:font-sans prose-p:leading-loose prose-p:text-foreground/80">
              <p>{section.content}</p>
            </div>
          </motion.section>
        ))}

        {/* Famous People */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="ornamental-divider" />
          <h2 className="text-3xl font-serif text-center text-primary mb-12 tracking-widest uppercase flex items-center justify-center gap-3">
            <Users className="w-8 h-8" />
            Notable Figures
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {civ.famous_people.map((person, i) => (
              <Card key={i} className="bg-card/40 border-card-border rounded-sm">
                <CardHeader>
                  <CardTitle className="font-serif text-xl text-primary tracking-wide">{person.name}</CardTitle>
                  <div className="text-sm font-serif italic text-muted-foreground">{person.role}</div>
                </CardHeader>
                <CardContent className="font-sans text-foreground/80 leading-relaxed">
                  {person.achievement}
                </CardContent>
              </Card>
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
          <h2 className="text-3xl font-serif text-center text-primary mb-12 tracking-widest uppercase flex items-center justify-center gap-3">
            <Info className="w-8 h-8" />
            Lost Secrets
          </h2>
          <div className="grid gap-4">
            {civ.fun_facts.map((fact, i) => (
              <Card key={i} className="bg-card/20 border-primary/20 hover:border-primary/50 transition-colors rounded-sm cursor-default">
                <CardContent className="p-6 font-sans text-foreground/90 italic border-l-2 border-primary/50 ml-2">
                  "{fact}"
                </CardContent>
              </Card>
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
          <h2 className="text-3xl font-serif text-center text-primary mb-12 tracking-widest uppercase flex items-center justify-center gap-3">
            <MessageCircle className="w-8 h-8" />
            Scholarly Inquiries
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {civ.faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-card-border/50">
                <AccordionTrigger className="font-serif text-lg text-foreground hover:text-primary transition-colors text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-sans text-foreground/70 leading-relaxed text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.section>
      </div>
    </div>
  );
}
