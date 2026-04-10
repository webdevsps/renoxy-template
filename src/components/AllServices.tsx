import {
  Snowflake, Hammer, Sparkles, Construction, SquareStack, Zap,
  Fence, Layers, DoorOpen, WrenchIcon, HandMetal, Flame,
  Thermometer, TreePine, PaintBucket, Bug, Wrench, Home, Droplets, ShieldCheck
} from "lucide-react";

const allServices = [
  { name: "Air Conditioning", icon: Snowflake },
  { name: "Carpentry", icon: Hammer },
  { name: "Cleaning", icon: Sparkles },
  { name: "Concrete", icon: Construction },
  { name: "Drywall", icon: SquareStack },
  { name: "Electrician", icon: Zap },
  { name: "Fencing", icon: Fence },
  { name: "Flooring", icon: Layers },
  { name: "Garage Door", icon: DoorOpen },
  { name: "Handyman", icon: WrenchIcon },
  { name: "Heating", icon: Flame },
  { name: "HVAC", icon: Thermometer },
  { name: "Landscaping", icon: TreePine },
  { name: "Painting", icon: PaintBucket },
  { name: "Pest Control", icon: Bug },
  { name: "Plumbing", icon: Wrench },
  { name: "Remodeling", icon: Home },
  { name: "Pool Service", icon: Droplets },
  { name: "Roofing", icon: ShieldCheck },
  { name: "Siding", icon: Layers },
];

const AllServices = () => {
  return (
    <section id="all-services" className="py-20 bg-secondary/50 scroll-mt-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-10">
          All Services
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {allServices.map((service) => (
            <a
              key={service.name}
              href="#"
              className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border hover:border-primary/50 hover:shadow-sm transition-all group"
            >
              <service.icon size={20} className="text-primary shrink-0" />
              <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                {service.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllServices;
