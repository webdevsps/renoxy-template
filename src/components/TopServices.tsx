import { Hammer, TreePine, Wrench, PaintBucket, Home, Thermometer } from "lucide-react";

const services = [
  { name: "Carpentry", icon: Hammer },
  { name: "Landscaping", icon: TreePine },
  { name: "Plumbing", icon: Wrench },
  { name: "Remodeling", icon: PaintBucket },
  { name: "Roofing", icon: Home },
  { name: "HVAC", icon: Thermometer },
];

const TopServices = () => {
  return (
    <section id="popular-services" className="py-20 bg-background scroll-mt-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">
          Popular Services
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {services.map((service) => (
            <a
              key={service.name}
              href="#"
              className="group flex flex-col items-center gap-3 p-6 bg-card rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <service.icon size={24} className="text-primary" />
              </div>
              <span className="text-sm font-semibold text-foreground">{service.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopServices;
