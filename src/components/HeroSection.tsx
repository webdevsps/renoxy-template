import { Search, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Beautiful modern home"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-[hsl(var(--hero-overlay)/0.55)]" />

      <div className="relative z-10 container mx-auto px-4 text-center py-32">
        <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-4 animate-fade-in-up">
          Your Home, Perfected.
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-xl mx-auto" style={{ animationDelay: "0.15s" }}>
          Connect with trusted local professionals — fast, easy, and free.
        </p>

        <div className="max-w-2xl mx-auto bg-card rounded-xl shadow-2xl p-2 flex flex-col sm:flex-row gap-2 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <div className="flex items-center flex-1 gap-2 bg-secondary rounded-lg px-4 py-3">
            <Search size={18} className="text-muted-foreground shrink-0" />
            <input
              type="text"
              placeholder="What service do you need?"
              className="bg-transparent outline-none w-full text-foreground placeholder:text-muted-foreground text-sm"
            />
          </div>
          <div className="flex items-center gap-2 bg-secondary rounded-lg px-4 py-3 sm:w-40">
            <MapPin size={18} className="text-muted-foreground shrink-0" />
            <input
              type="text"
              placeholder="Zip Code"
              className="bg-transparent outline-none w-full text-foreground placeholder:text-muted-foreground text-sm"
            />
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 text-sm rounded-lg">
            Search
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
