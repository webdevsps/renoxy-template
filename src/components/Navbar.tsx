import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Find a Pro", href: "#popular-services" },
    { label: "Services", href: "#all-services" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Blog", href: "#footer" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        <a href="/" className={`font-serif text-2xl font-bold tracking-tight ${scrolled ? "text-primary" : "text-primary-foreground"}`}>
          Renosy
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-primary-foreground/80 hover:text-primary-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="ghost"
            className={`${
              scrolled
                ? "text-foreground hover:bg-secondary"
                : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
            }`}
          >
            Login
          </Button>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
            Join as a Pro
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={scrolled ? "md:hidden text-foreground" : "md:hidden text-primary-foreground"}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-md border-b border-border px-4 py-4 space-y-3">
          {links.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="block text-foreground py-2 text-sm font-medium">
              {link.label}
            </a>
          ))}
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm">Login</Button>
            <Button size="sm" className="bg-accent text-accent-foreground">Join as a Pro</Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
