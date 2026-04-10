import { Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[620px] flex items-center overflow-hidden">
      <img
        src={heroBg}
        alt="Beautiful modern home"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-[hsl(var(--hero-overlay)/0.6)]" />

      <div className="relative z-10 container mx-auto px-4 py-32">
        <div className="max-w-2xl">
          <span className="inline-block bg-primary/20 text-primary-foreground text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-primary-foreground/10">
            🍁 Verified Professionals
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-2 leading-tight animate-fade-in-up">
            Find the Right Contractor.
          </h1>
          <h1 className="text-4xl md:text-6xl font-bold text-accent mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Guaranteed.
          </h1>

          <p className="text-lg text-primary-foreground/70 mb-10 max-w-lg leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Compare quotes from top-rated local pros, read verified reviews, and hire with confidence — completely free for homeowners.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center flex-1 gap-2 bg-card rounded-lg px-4 py-3 shadow-lg">
              <Search size={18} className="text-muted-foreground shrink-0" />
              <input
                type="text"
                placeholder="What service do you need?"
                className="bg-transparent outline-none w-full text-foreground placeholder:text-muted-foreground text-sm"
              />
            </div>
            <div className="flex items-center gap-2 bg-card rounded-lg px-4 py-3 shadow-lg sm:w-40">
              <MapPin size={18} className="text-muted-foreground shrink-0" />
              <input
                type="text"
                placeholder="Zip Code"
                className="bg-transparent outline-none w-full text-foreground placeholder:text-muted-foreground text-sm"
              />
            </div>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3 text-sm rounded-lg shadow-lg">
              Get Started →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
