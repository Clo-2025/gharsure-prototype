import { AlertCircle, Map, DollarSign, TrendingUp, Play, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "The Problem", href: "#problem", icon: AlertCircle },
  { label: "User Journey", href: "#journey", icon: Map },
  { label: "Monetization", href: "#business", icon: DollarSign },
  { label: "Metric", href: "#metric", icon: TrendingUp },
];

export const Header = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <span className="font-bold text-xl">GharSure</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth flex items-center gap-1"
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>

          <Button onClick={() => scrollToSection("#video")} className="gap-2">
            <Play className="w-4 h-4" />
            Watch Demo
          </Button>
        </div>
      </div>
    </header>
  );
};
