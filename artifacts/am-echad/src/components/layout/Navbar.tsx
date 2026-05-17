import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

function AmEchadLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer flame */}
      <path
        d="M16 35 C7 30 3 22 5 14 C7 7 11 3 16 1 C21 3 25 7 27 14 C29 22 25 30 16 35Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Inner flame teardrop */}
      <path
        d="M16 29 C12 25 11 20 13 16 C14 13 15 11 16 9 C17 11 18 13 19 16 C21 20 20 25 16 29Z"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  );
}

export function Navbar() {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/toras-eretz-yisrael", label: "Toras Eretz Yisrael" },
    { href: "/chavrusa", label: "Find a Chavrusa" },
    { href: "/chavrusa/chayalim", label: "For Chayalim" },
    { href: "/chayalim-resources", label: "Resources" },
    { href: "/lone-soldiers", label: "Lone Soldiers" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo + Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 group" data-testid="link-home-logo">
            <AmEchadLogo className="h-8 w-8 text-primary transition-opacity group-hover:opacity-80" />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-base font-bold tracking-tight text-primary">
                Am Echad
              </span>
              <span
                className="text-xs text-primary/70 tracking-wide"
                style={{ fontFamily: "'EB Garamond', Georgia, serif", direction: "rtl" }}
              >
                עם אחד
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.href ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/chavrusa" className="ml-4">
              <Button size="sm" className="font-medium">Join Chavrusa</Button>
            </Link>
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:bg-accent hover:text-accent-foreground focus:outline-none"
              data-testid="button-mobile-menu"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <div className="space-y-1 px-4 pb-3 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block rounded-md px-3 py-2 text-base font-medium ${
                  location === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
