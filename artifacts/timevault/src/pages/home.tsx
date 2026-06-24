import { Link } from "wouter";
import { civilizationsData, getCivilizationSlug } from "@/data/civilizations";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/50 to-background z-10" />
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-serif text-primary mb-6 drop-shadow-lg uppercase tracking-[0.2em]"
          >
            TimeVault
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-3xl text-foreground/90 font-serif italic mb-10"
          >
            Explore the Great Civilizations of the Ancient World
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link href="/explore">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-serif tracking-widest text-lg px-8 py-6 rounded-none border border-primary-foreground/20">
                Begin Journey
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Civilizations */}
      <section className="container mx-auto px-4 py-20 flex-grow">
        <div className="ornamental-divider mb-16" />
        <h2 className="text-4xl font-serif text-center text-primary mb-16 tracking-widest">
          The Archives
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {civilizationsData.map((civ, index) => (
            <motion.div
              key={civ.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/40 border-card-border hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(218,165,32,0.1)] group rounded-sm overflow-hidden">
                <CardHeader className="text-center pb-2">
                  <CardTitle className="font-serif text-2xl text-primary group-hover:text-primary/90 transition-colors uppercase tracking-widest">
                    {civ.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-between h-[calc(100%-4rem)]">
                  <CardDescription className="text-muted-foreground text-center line-clamp-4 font-sans leading-relaxed mb-6">
                    {civ.overview}
                  </CardDescription>
                  <Link href={`/civilization/${getCivilizationSlug(civ.name)}`} className="w-full">
                    <Button variant="outline" className="w-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground font-serif tracking-wider rounded-none transition-all duration-300">
                      Unearth
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
