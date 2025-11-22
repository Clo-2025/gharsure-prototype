import { TrendingUp, Users, FileCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const metrics = [
  {
    icon: Users,
    label: "Active Users",
    value: "2,847",
    growth: "+23%",
  },
  {
    icon: FileCheck,
    label: "Verified Reviews",
    value: "1,256",
    growth: "+45%",
  },
];

const experiments = [
  {
    name: "Review Flow Optimization",
    status: "Testing",
    impact: "+12% completion",
  },
  {
    name: "AI Fraud Detection",
    status: "Live",
    impact: "99.2% accuracy",
  },
];

export const Metrics = () => {
  return (
    <section id="metrics" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-muted-foreground">
              Building transparency through data
            </p>
          </div>

          <Card className="p-8 mb-8 bg-gradient-hero text-primary-foreground">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-4" />
              <div className="text-6xl font-bold mb-2">87%</div>
              <p className="text-xl mb-4">Review Completion Rate</p>
              <Progress value={87} className="h-3 bg-white/20" />
              <p className="text-sm mt-4 text-white/80">
                Industry benchmark: 45% • Our innovation: +42%
              </p>
            </div>
          </Card>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {metrics.map((metric) => (
              <Card key={metric.label} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                    <p className="text-3xl font-bold">{metric.value}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <metric.icon className="w-8 h-8 text-primary" />
                    <span className="text-sm font-semibold text-accent">{metric.growth}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-8">
            <h3 className="text-2xl font-bold mb-6">Product Roadmap</h3>
            <div className="space-y-4">
              {experiments.map((exp) => (
                <div key={exp.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b last:border-0">
                  <div>
                    <p className="font-semibold">{exp.name}</p>
                    <p className="text-sm text-muted-foreground">{exp.impact}</p>
                  </div>
                  <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                    exp.status === "Live" 
                      ? "bg-accent/10 text-accent" 
                      : "bg-primary/10 text-primary"
                  }`}>
                    {exp.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
