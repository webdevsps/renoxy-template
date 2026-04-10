import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[620px] flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Beautiful residential neighborhood"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-[hsl(var(--hero-overlay)/0.6)]" />

      <div className="relative z-10 container mx-auto px-4 py-32 text-center">
        <span className="inline-block bg-primary/20 text-primary-foreground text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-primary-foreground/10">
          🍁 Verified Professionals
        </span>

        <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-2 leading-tight animate-fade-in-up">
          Find the Right Contractor.
        </h1>
        <h1 className="text-4xl md:text-6xl font-bold text-accent mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          Guaranteed.
        </h1>

        <p className="text-lg text-primary-foreground/70 mb-10 max-w-lg mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          Compare quotes from top-rated local pros, read verified reviews, and hire with confidence — completely free for homeowners.
        </p>

        <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-10 py-6 text-base rounded-lg shadow-lg">
            Publish my project →
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
