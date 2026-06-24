import { useState } from "react";
import { Link } from "wouter";
import { civilizationsData, getCivilizationSlug } from "@/data/civilizations";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

export default function Explore() {
  const [search, setSearch] = useState("");

  const filtered = civilizationsData.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.overview.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-12 min-h-[80vh]">
      <div className="max-w-2xl mx-auto mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-6 uppercase tracking-widest">
          Library of Epochs
        </h1>
        <p className="text-muted-foreground font-serif italic mb-8">
          Search the archives for forgotten realms
        </p>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search civilizations..." 
            className="pl-12 py-6 bg-card/50 border-card-border focus-visible:ring-primary font-sans text-lg rounded-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {filtered.length > 0 ? (
          filtered.map((civ, i) => (
            <motion.div
              key={civ.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full bg-card/30 border-card-border hover:border-primary/40 transition-all rounded-sm">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl text-primary tracking-wider">{civ.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col justify-between h-[calc(100%-5rem)]">
                  <CardDescription className="text-foreground/70 font-sans leading-relaxed mb-6 line-clamp-3">
                    {civ.overview}
                  </CardDescription>
                  <Link href={`/civilization/${getCivilizationSlug(civ.name)}`}>
                    <Button variant="ghost" className="w-full border-primary/20 text-primary hover:bg-primary/10 rounded-none font-serif tracking-widest">
                      Read Records
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full text-center py-20 text-muted-foreground font-serif italic">
            No records found in the archives.
          </div>
        )}
      </div>
    </div>
  );
}
