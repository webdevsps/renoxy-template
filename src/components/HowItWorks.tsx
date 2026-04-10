import { Search, UserCheck, Star } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Tell Us What You Need",
    description: "Describe your project and enter your zip code to get started.",
  },
  {
    icon: UserCheck,
    title: "Get Matched",
    description: "We connect you with vetted, local professionals who fit your needs.",
  },
  {
    icon: Star,
    title: "Hire with Confidence",
    description: "Compare quotes, read reviews, and choose the best pro for your job.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-background scroll-mt-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          How It Works
        </h2>
        <p className="text-muted-foreground mb-14 max-w-lg mx-auto">
          Getting the right professional for your home has never been easier.
        </p>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <div key={step.title} className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <step.icon size={32} className="text-primary" />
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 bg-accent text-accent-foreground text-xs font-bold rounded-full flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
