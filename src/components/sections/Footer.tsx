import { Shield, Mail, MapPin } from "lucide-react";

const footerLinks = {
  Legal: ["Privacy Policy", "Terms of Service", "Dispute Resolution", "Data Protection"],
  Company: ["About Us", "How It Works", "Pricing", "Contact"],
  Resources: ["Help Center", "Community Guidelines", "Trust & Safety", "Blog"],
};

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-6 h-6" />
                <span className="font-bold text-xl">GharSure</span>
              </div>
              <p className="text-sm text-background/70">
                India's first landlord transparency platform. Making renting safer, one review at a time.
              </p>
            </div>

            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="font-semibold mb-4">{category}</h3>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-background/70 hover:text-background transition-smooth">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-background/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex flex-col sm:flex-row gap-4 text-sm text-background/70">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>contact@gharsure.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Bangalore, India</span>
                </div>
              </div>
              <p className="text-sm text-background/70">
                © 2024 GharSure. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
