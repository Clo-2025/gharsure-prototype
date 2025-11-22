import { Card } from "@/components/ui/card";

export const BusinessModel = () => {
  return (
    <section id="business" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Strategy: The Freemium Data Marketplace
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1: Monetization (The 'Tea Tax') */}
            <Card className="p-10 hover:shadow-elevated transition-smooth">
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6 mx-auto text-4xl">
                💸
              </div>
              <h3 className="text-2xl font-bold text-center mb-6">
                Monetizing the 'Lurkers'
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg mb-2">The Logic:</h4>
                  <p className="text-muted-foreground">
                    90% of users are passive consumers who won't write reviews. We monetize their impatience.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">The Mechanism:</h4>
                  <p className="text-muted-foreground">
                    Users pay a micro-fee (₹79) to instantly unlock 'High Risk' reports. This captures high-margin revenue from the 'Curiosity Gap' without adding friction.
                  </p>
                </div>
              </div>
            </Card>

            {/* Card 2: Retention (The 'Trust Loop') */}
            <Card className="p-10 hover:shadow-elevated transition-smooth">
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-accent/10 mb-6 mx-auto text-4xl">
                ⭐
              </div>
              <h3 className="text-2xl font-bold text-center mb-6">
                Retaining the 'Creators'
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg mb-2">The Logic:</h4>
                  <p className="text-muted-foreground">
                    We solve the low-frequency nature of renting (moving every 2 years) by creating a 'Value Store'.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">The Mechanism:</h4>
                  <p className="text-muted-foreground">
                    Reviewers earn 'Karma' for helpful, upvoted data. They bank this Karma to unlock future reports for free. This 'Sunk Cost' ensures they return to us for their next move.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
