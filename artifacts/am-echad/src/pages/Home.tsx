import { Link } from "wouter";
import { useGetChavrusaStats, getGetChavrusaStatsQueryKey } from "@workspace/api-client-react";
import { motion } from "framer-motion";
import { BookOpen, Users, Globe, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: stats, isLoading } = useGetChavrusaStats({
    query: {
      queryKey: getGetChavrusaStatsQueryKey(),
    }
  });

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 px-4 overflow-hidden bg-card border-b border-border">
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiAvPgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIxIiAvPgo8L3N2Zz4=')]"></div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground tracking-tight mb-6"
          >
            One People.<br/>One Torah.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Bridging the diaspora and Eretz Yisrael through the shared language of Torah study. Connect with a study partner, support our soldiers, and learn the Torah of the Land.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/chavrusa">
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-14">
                Find a Chavrusa
              </Button>
            </Link>
            <Link href="/toras-eretz-yisrael">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 h-14 border-primary text-primary hover:bg-primary/10">
                Learn Toras Eretz Yisrael
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">Our Growing Community</h2>
            <p className="text-muted-foreground">The strength of Am Yisrael lies in our unity across borders.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading ? (
              Array(4).fill(0).map((_, i) => (
                <Card key={i} className="bg-card">
                  <CardContent className="p-6 text-center">
                    <Skeleton className="h-10 w-16 mx-auto mb-2" />
                    <Skeleton className="h-4 w-24 mx-auto" />
                  </CardContent>
                </Card>
              ))
            ) : (
              <>
                <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <Users className="w-8 h-8 mx-auto text-primary mb-4 opacity-80" />
                    <div className="text-4xl font-bold text-foreground mb-1">{stats?.totalPairs || 0}</div>
                    <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Active Pairs</div>
                  </CardContent>
                </Card>
                <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <Shield className="w-8 h-8 mx-auto text-primary mb-4 opacity-80" />
                    <div className="text-4xl font-bold text-foreground mb-1">{stats?.soldiersConnected || 0}</div>
                    <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Soldiers Learning</div>
                  </CardContent>
                </Card>
                <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <Globe className="w-8 h-8 mx-auto text-primary mb-4 opacity-80" />
                    <div className="text-4xl font-bold text-foreground mb-1">{stats?.countries || 0}</div>
                    <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Countries</div>
                  </CardContent>
                </Card>
                <Card className="bg-card border-border/50 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6 text-center">
                    <BookOpen className="w-8 h-8 mx-auto text-primary mb-4 opacity-80" />
                    <div className="text-4xl font-bold text-foreground mb-1">{stats?.traditions || 0}</div>
                    <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Traditions</div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Special Flow Callout */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <Shield className="w-12 h-12 mx-auto mb-6 opacity-90" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Are you serving in the IDF?</h2>
          <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            We have a dedicated network of Jews in the diaspora who want to study with you on your schedule. We coordinate around your availability and service.
          </p>
          <Link href="/chavrusa/chayalim">
            <Button size="lg" variant="secondary" className="text-lg px-8 h-14 bg-background text-foreground hover:bg-background/90">
              Soldier Registration
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
