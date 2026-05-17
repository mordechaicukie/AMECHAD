import { ReactNode } from "react";
import { Navbar } from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/20">
      <Navbar />
      <main className="flex-1 w-full">
        {children}
      </main>
      <footer className="border-t border-border py-8 md:py-12 bg-card mt-auto">
        <div className="container mx-auto px-4 text-center">
          <p className="font-serif text-lg font-medium text-foreground">Am Echad</p>
          <p className="text-sm text-muted-foreground mt-2">Bridging the Diaspora and Eretz Yisrael through Torah.</p>
          <p className="text-xs text-muted-foreground mt-6">Contact: mordechaicukie@gmail.com</p>
        </div>
      </footer>
    </div>
  );
}
