import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BookOpen, Video, FileText, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const RABBIS = [
  { name: "Rav Avraham Yitzchak HaKohen Kook", tradition: "Dati Leumi / Machshava", bio: "First Ashkenazi Chief Rabbi of Mandatory Palestine. His Torah fuses halacha, kabbalah, and the spiritual significance of the Jewish return to Eretz Yisrael.", topics: ["Orot HaTeshuva", "Eretz Yisrael", "Am Yisrael", "Machshava"], shiurimLinks: [{ label: "Orot HaTeshuva — Chapter 1", url: "https://www.youtube.com/results?search_query=rav+kook+orot+hateshuvah" }, { label: "The Holiness of the Land", url: "https://www.youtube.com/results?search_query=rav+kook+holiness+eretz+yisrael" }], writtenLinks: [{ label: "Orot (English translation)", url: "https://www.sefaria.org/Orot" }, { label: "Ein Ayah", url: "https://www.sefaria.org/Ein_Ayah" }] },
  { name: "Rav Shlomo Aviner", tradition: "Dati Leumi", bio: "Rosh Yeshiva of Ateret Yerushalayim. Prolific posek and author on topics of halacha, Eretz Yisrael, and contemporary Jewish life.", topics: ["Halacha", "Eretz Yisrael", "Contemporary Issues", "Am Yisrael"], shiurimLinks: [{ label: "Shiurim on Eretz Yisrael", url: "https://www.youtube.com/results?search_query=rav+aviner+eretz+yisrael" }, { label: "Weekly Parsha Shiur", url: "https://www.youtube.com/results?search_query=rav+aviner+parsha" }], writtenLinks: [{ label: "Rosh Milim (Online)", url: "https://www.ravaviner.com" }] },
  { name: "Rav Asher Weiss", tradition: "Chareidi / Cross-Community", bio: "Posek hador respected across all communities. His shiurim on halacha and machshava are known for depth, clarity, and broad psak.", topics: ["Halacha LeMaaseh", "Minchas Asher", "Medical Ethics", "Machshava"], shiurimLinks: [{ label: "Halacha Shiurim (Minchas Asher)", url: "https://www.youtube.com/results?search_query=rav+asher+weiss+shiur" }, { label: "Parsha & Halacha", url: "https://www.youtube.com/results?search_query=rav+asher+weiss+parsha" }], writtenLinks: [{ label: "Minchas Asher on Sefaria", url: "https://www.sefaria.org/Minchat_Asher" }] },
  { name: "Rav Avigdor Nebenzahl", tradition: "Chareidi / Yerushalmi", bio: "Rav of the Old City of Jerusalem. Known for profound shiurim on parsha, mussar, and the unique kedusha of Yerushalayim.", topics: ["Parsha", "Mussar", "Yerushalayim", "Tefilla"], shiurimLinks: [{ label: "Parsha Shiurim", url: "https://www.youtube.com/results?search_query=rav+nebenzahl+parsha" }, { label: "Sichot on Moadim", url: "https://www.youtube.com/results?search_query=rav+nebenzahl+moadim" }], writtenLinks: [{ label: "Sichot L'Sefer Bereishit", url: "https://www.sefaria.org" }] },
  { name: "Rav Moshe Tzuriel", tradition: "Dati Leumi / Mussar", bio: "Mashgiach Ruchani at Yeshivat Sha'alvim. A leading voice on mussar, emuna, and the writings of Rav Kook for the broader public.", topics: ["Mussar", "Emuna", "Rav Kook", "Character Development"], shiurimLinks: [{ label: "Mussar & Emuna Shiurim", url: "https://www.youtube.com/results?search_query=rav+tzuriel+mussar" }], writtenLinks: [{ label: "Otzerot HaMussar (free PDF)", url: "https://www.otzar.org" }] },
  { name: "Rav Dov Begon", tradition: "Dati Leumi / Chassidic", bio: "Founder of Machon Meir. Teaches Torah with a focus on love of Am Yisrael, Eretz Yisrael, and bringing all Jews together.", topics: ["Ahavat Yisrael", "Eretz Yisrael", "Parsha", "Unity"], shiurimLinks: [{ label: "Daily Chizuk Shiurim", url: "https://www.youtube.com/results?search_query=rav+dov+begon" }], writtenLinks: [{ label: "Machon Meir Articles", url: "https://www.machonmeir.net" }] },
];

export default function TorasEretzYisrael() {
  const [search, setSearch] = useState("");
  const [selectedTradition, setSelectedTradition] = useState<string | null>(null);

  const traditions = useMemo(() => {
    const set = new Set(RABBIS.map(r => r.tradition));
    return Array.from(set);
  }, []);

  const filteredRabbis = useMemo(() => {
    return RABBIS.filter(rabbi => {
      const matchesSearch = search === "" || 
        rabbi.name.toLowerCase().includes(search.toLowerCase()) ||
        rabbi.topics.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchesTradition = !selectedTradition || rabbi.tradition === selectedTradition;
      return matchesSearch && matchesTradition;
    });
  }, [search, selectedTradition]);

  return (
    <div className="min-h-screen py-12 px-4 container mx-auto max-w-6xl">
      <div className="mb-12 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Toras Eretz Yisrael</h1>
        <p className="text-lg text-muted-foreground">
          Discover the profound teachings of the Rabbanim of Israel. Access shiurim, written works, and connect deeply with the Torah emanating from the land.
        </p>
      </div>

      <div className="mb-10 space-y-6">
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
          <Input 
            placeholder="Search by name or topic..." 
            className="pl-10 h-12 text-base bg-card"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <Badge 
            variant={selectedTradition === null ? "default" : "outline"}
            className="cursor-pointer px-4 py-1.5 text-sm"
            onClick={() => setSelectedTradition(null)}
          >
            All Traditions
          </Badge>
          {traditions.map(t => (
            <Badge 
              key={t}
              variant={selectedTradition === t ? "default" : "outline"}
              className="cursor-pointer px-4 py-1.5 text-sm"
              onClick={() => setSelectedTradition(t === selectedTradition ? null : t)}
            >
              {t}
            </Badge>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRabbis.map((rabbi, index) => (
          <motion.div
            key={rabbi.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="h-full flex flex-col bg-card border-border/60 hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground hover:bg-secondary/30">{rabbi.tradition}</Badge>
                </div>
                <CardTitle className="text-xl font-serif leading-tight">{rabbi.name}</CardTitle>
                <CardDescription className="text-foreground/80 line-clamp-3 mt-2">{rabbi.bio}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <div className="mb-6 flex flex-wrap gap-1.5">
                  {rabbi.topics.map(topic => (
                    <span key={topic} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-md">
                      {topic}
                    </span>
                  ))}
                </div>
                
                <div className="mt-auto space-y-4 pt-4 border-t border-border/40">
                  {rabbi.shiurimLinks.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold flex items-center gap-2 mb-2 text-foreground">
                        <Video className="h-4 w-4 text-primary" /> Video/Audio Shiurim
                      </h4>
                      <ul className="space-y-1">
                        {rabbi.shiurimLinks.map(link => (
                          <li key={link.label}>
                            <a href={link.url} target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline block truncate">
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {rabbi.writtenLinks.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold flex items-center gap-2 mb-2 text-foreground">
                        <FileText className="h-4 w-4 text-primary" /> Written Works
                      </h4>
                      <ul className="space-y-1">
                        {rabbi.writtenLinks.map(link => (
                          <li key={link.label}>
                            <a href={link.url} target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline block truncate">
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
      {filteredRabbis.length === 0 && (
        <div className="text-center py-20">
          <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-50" />
          <h3 className="text-lg font-medium text-foreground">No resources found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
