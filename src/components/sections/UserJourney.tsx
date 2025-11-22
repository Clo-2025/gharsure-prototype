import { Card } from "@/components/ui/card";

const journeySteps = [
  {
    emoji: "😟",
    title: "The Fear",
    action: "User finds a flat listing but fears losing their deposit.",
    thought: "I hope this place is safe... I can't afford to lose my deposit.",
  },
  {
    emoji: "🛑",
    title: "The Block",
    action: "User searches GharSure and encounters a 'Blurred' High-Risk review.",
    thought: "Wait, the landlord stole ₹50k? I need to know the full story.",
  },
  {
    emoji: "🤝",
    title: "The Trade",
    action: "User uploads their own Rental Agreement to unlock the truth.",
    thought: "Ugh, verifying is annoying... but better safe than sorry.",
  },
  {
    emoji: "✅",
    title: "The Relief",
    action: "User avoids a toxic landlord or negotiates better terms.",
    thought: "Thank god I checked. I would have regretted this.",
  },
];

export const UserJourney = () => {
  return (
    <section id="journey" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            From Anxiety to Trust
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-border hidden md:block" style={{ top: "80px" }} />
            
            <div className="grid md:grid-cols-4 gap-8 relative">
              {journeySteps.map((step, index) => (
                <div key={index} className="flex flex-col items-center text-center">
                  {/* Emoji Circle */}
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-4xl mb-4 relative z-10 border-4 border-background">
                    {step.emoji}
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  
                  {/* Action */}
                  <p className="text-sm text-muted-foreground mb-4">
                    {step.action}
                  </p>
                  
                  {/* Thought Bubble */}
                  <Card className="p-4 bg-muted/50">
                    <p className="text-sm italic text-muted-foreground">
                      "{step.thought}"
                    </p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
