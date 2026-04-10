const Footer = () => {
  return (
    <footer id="footer" className="bg-foreground text-primary-foreground/70 py-16 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div>
            <h4 className="font-serif text-xl font-bold text-primary-foreground mb-4">
              Home<span className="text-accent">Fix</span>
            </h4>
            <p className="text-sm leading-relaxed">
              Connecting homeowners with trusted local professionals since 2024.
            </p>
          </div>
          {[
            { title: "Company", links: ["About Us", "Careers", "Press", "Contact"] },
            { title: "Resources", links: ["Blog", "Cost Guides", "FAQ", "Support"] },
            { title: "For Pros", links: ["Join as a Pro", "Pro Dashboard", "Pricing", "Resources"] },
          ].map((col) => (
            <div key={col.title}>
              <h5 className="font-semibold text-primary-foreground mb-4 text-sm uppercase tracking-wider">{col.title}</h5>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-primary-foreground transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-primary-foreground/10 pt-6 text-center text-xs">
          © 2024 HomeFix. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
