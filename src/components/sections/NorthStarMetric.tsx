import { TrendingDown, Lock, Building2 } from "lucide-react";

export const NorthStarMetric = () => {
  return (
    <section id="metric" className="py-20 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Measuring What Matters
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - The Metric */}
            <div className="text-center md:text-left">
              <div className="mb-6">
                <div className="text-6xl md:text-7xl font-bold mb-4">
                  Ratio: <span className="text-primary">V/MAU</span>
                </div>
                <p className="text-2xl text-background/80">Supply Quality Score</p>
              </div>
              <p className="text-lg text-background/60">
                Verified Reviews / Monthly Active Users
              </p>
            </div>

            {/* Right Side - The Logic */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-6">Why this metric?</h3>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <TrendingDown className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-2">Traffic is Vanity</h4>
                  <p className="text-background/80">
                    Anyone can browse. Counting pageviews doesn't measure marketplace health.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Lock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-2">Verification is Sanity</h4>
                  <p className="text-background/80">
                    Uploading a legal document is 'High Friction.' If this ratio grows, it proves the value of our data exceeds the pain of onboarding.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold mb-2">Inventory First</h4>
                  <p className="text-background/80">
                    In a two-sided marketplace, we prioritize 'Truth' (Reviews) over 'Seekers' (Tenants) to solve the cold-start problem.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
