import { Link } from "wouter";
import { civilizationsData, getCivilizationSlug } from "@/data/civilizations";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CornerOrnaments } from "@/components/ui/CornerOrnaments";
import { MandalaBg } from "@/components/ui/MandalaBg";
import {
  PyramidSilhouette,
  TempleColumnsSilhouette,
  ColossumArchSilhouette,
  StupaSilhouette,
} from "@/components/ui/AncientSilhouettes";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Mandala artwork layer — below silhouettes and content */}
        <MandalaBg />

        {/* Layered background gradients — on top of mandalas */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(184,134,11,0.06),transparent)] z-10" />

        {/* Civilization silhouettes — positioned at corners and edges */}
        <div className="absolute bottom-0 left-0 w-56 text-primary opacity-[0.04] z-[5] translate-y-8">
          <PyramidSilhouette />
        </div>
        <div className="absolute bottom-0 right-0 w-52 text-primary opacity-[0.045] z-[5]">
          <TempleColumnsSilhouette />
        </div>
        <div className="absolute top-12 left-8 w-40 text-primary opacity-[0.03] z-[5] -scale-x-100">
          <ColossumArchSilhouette />
        </div>
        <div className="absolute top-8 right-8 w-28 text-primary opacity-[0.035] z-[5]">
          <StupaSilhouette />
        </div>

        {/* Hero content */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          {/* Manuscript border frame around hero content */}
          <div className="relative block w-full mb-4 px-8 sm:px-12 py-10 manuscript-border overflow-hidden">
            <CornerOrnaments size="sm" opacity="opacity-60" />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-xs font-serif text-primary/60 tracking-[0.4em] uppercase mb-4"
            >
              Est. 3000 BCE – 476 CE
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-primary drop-shadow-[0_0_40px_rgba(184,134,11,0.3)] uppercase tracking-[0.15em] sm:tracking-[0.2em]"
            >
              TimeVault
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent my-4"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="text-lg md:text-2xl text-foreground/80 font-serif italic"
            >
              Explore the Great Civilizations of the Ancient World
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10"
          >
            <Link href="/explore">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-serif tracking-[0.25em] text-base px-10 py-6 rounded-none border border-primary/30 shadow-[0_0_30px_rgba(184,134,11,0.2)] hover:shadow-[0_0_50px_rgba(184,134,11,0.35)] transition-all duration-500"
                data-testid="button-begin-journey"
              >
                Begin Journey
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Civilizations */}
      <section className="container mx-auto px-4 py-24 flex-grow">
        <div className="ornamental-divider mb-20" />

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-serif text-center text-primary mb-4 tracking-[0.3em] uppercase"
        >
          The Archives
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-center text-muted-foreground font-serif italic mb-16 text-sm tracking-wider"
        >
          Four realms. Four epochs. One vault.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {civilizationsData.map((civ, index) => (
            <motion.div
              key={civ.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              data-testid={`card-civilization-${getCivilizationSlug(civ.name)}`}
            >
              <Card className="ancient-card h-full bg-card/40 border-card-border group rounded-sm overflow-hidden relative parchment-section">
                <CornerOrnaments size="sm" opacity="opacity-20 group-hover:opacity-50 transition-opacity duration-500" />
                {/* Gold top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent group-hover:via-primary/70 transition-all duration-500" />
                <CardHeader className="text-center pb-3 pt-8">
                  <CardTitle className="font-serif text-xl text-primary group-hover:text-primary/90 transition-colors uppercase tracking-[0.2em]">
                    {civ.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-between h-[calc(100%-5rem)] px-6 pb-6">
                  <CardDescription className="text-muted-foreground text-center line-clamp-4 font-sans leading-relaxed mb-6 text-sm">
                    {civ.overview}
                  </CardDescription>
                  <Link href={`/civilization/${getCivilizationSlug(civ.name)}`} className="w-full">
                    <Button
                      variant="outline"
                      className="w-full border-primary/25 text-primary hover:bg-primary hover:text-primary-foreground font-serif tracking-[0.2em] rounded-none transition-all duration-400 text-sm"
                      data-testid={`button-explore-${getCivilizationSlug(civ.name)}`}
                    >
                      Unearth
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="ornamental-divider mt-24" />
      </section>
    </div>
  );
}
