import { useState } from "react";
import { Link } from "wouter";
import { civilizationsData, getCivilizationSlug } from "@/data/civilizations";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { CornerOrnaments } from "@/components/ui/CornerOrnaments";

export default function Explore() {
  const [search, setSearch] = useState("");

  const filtered = civilizationsData.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.overview.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-16 min-h-[80vh]">
      {/* Page header */}
      <div className="max-w-2xl mx-auto mb-16 text-center">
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
          Library of Epochs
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
          className="text-muted-foreground font-serif italic mb-10 text-sm tracking-wide"
        >
          Search the archives for forgotten realms
        </motion.p>

        {/* Search input */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative manuscript-border"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/50 w-4 h-4" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search civilizations…"
            className="pl-12 py-6 bg-card/30 border-0 focus-visible:ring-primary/30 font-sans text-base rounded-none"
            data-testid="input-search-civilizations"
          />
        </motion.div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {filtered.length > 0 ? (
          filtered.map((civ, i) => (
            <motion.div
              key={civ.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              data-testid={`card-civilization-${getCivilizationSlug(civ.name)}`}
            >
              <Card className="ancient-card h-full bg-card/30 border-card-border rounded-sm relative overflow-hidden parchment-section group">
                <CornerOrnaments size="sm" opacity="opacity-15 group-hover:opacity-40 transition-opacity duration-500" />
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent group-hover:via-primary/60 transition-all duration-500" />
                <CardHeader className="pt-7">
                  <CardTitle className="font-serif text-2xl text-primary tracking-[0.15em] uppercase">
                    {civ.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col justify-between h-[calc(100%-5rem)]">
                  <CardDescription className="text-foreground/65 font-sans leading-relaxed mb-6 line-clamp-3 text-sm">
                    {civ.overview}
                  </CardDescription>
                  <Link href={`/civilization/${getCivilizationSlug(civ.name)}`}>
                    <Button
                      variant="ghost"
                      className="w-full border border-primary/20 text-primary hover:bg-primary/10 hover:border-primary/50 rounded-none font-serif tracking-[0.2em] text-sm"
                      data-testid={`button-read-${getCivilizationSlug(civ.name)}`}
                    >
                      Read Records
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full text-center py-24 text-muted-foreground font-serif italic"
          >
            No records found in the archives.
          </motion.div>
        )}
      </div>
    </div>
  );
}
