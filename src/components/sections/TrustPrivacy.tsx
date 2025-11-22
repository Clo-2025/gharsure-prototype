import { Shield, Lock, CheckCircle, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";

const trustPoints = [
  {
    icon: Shield,
    title: "Verified Reviews Only",
    description: "All reviews require rental agreement verification",
  },
  {
    icon: Lock,
    title: "Tenant Anonymity",
    description: "Your identity remains protected when reviewing",
  },
  {
    icon: CheckCircle,
    title: "Fraud Prevention",
    description: "AI-powered detection of fake or malicious reviews",
  },
  {
    icon: Eye,
    title: "Transparent Process",
    description: "Clear guidelines and dispute resolution mechanism",
  },
];

export const TrustPrivacy = () => {
  return (
    <section id="trust" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Built on Trust
            </h2>
            <p className="text-xl text-muted-foreground">
              Your privacy and security are our top priorities
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {trustPoints.map((point) => (
              <Card key={point.title} className="p-6 hover:shadow-elevated transition-smooth">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <point.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{point.title}</h3>
                    <p className="text-muted-foreground">{point.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
