import { AlertCircle, Shield, FileText, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const problems = [
  {
    icon: AlertCircle,
    title: "Lifestyle Policing",
    description: "Unexpected curfews, ban on guests, and moral policing. 40% of tenants leave early due to 'toxic landlord behavior'—a hidden cost no listing shows.",
  },
  {
    icon: Shield,
    title: "The Deposit Trap",
    description: "It's not just rent. Arbitrary deductions for 'painting' or 'wear and tear' turn refundable security deposits into sunk costs.",
  },
  {
    icon: FileText,
    title: "Information Asymmetry",
    description: "Landlords interview you, check your salary, and call your references. You know nothing about them until you move in.",
  },
];

export const ProblemSnapshot = () => {
  return (
    <section id="problem" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-destructive/10 text-destructive px-4 py-2 rounded-full mb-4">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm font-medium uppercase tracking-wide">The Blind Spot</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Renting is a Relationship, not just a Transaction.
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tenants sign 11-month contracts binding their money and lifestyle to strangers with zero background checks.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {problems.map((problem) => (
              <Card key={problem.title} className="p-6 hover:shadow-elevated transition-smooth">
                <problem.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{problem.title}</h3>
                <p className="text-muted-foreground">{problem.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
