import { Star, Share2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const SocialProof = () => {
  const handleShare = (platform: string) => {
    toast.success(`Opening ${platform}...`);
  };

  return (
    <section id="social-proof" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Join the Movement
            </h2>
            <p className="text-xl text-muted-foreground">
              Thousands of tenants are already making safer choices
            </p>
          </div>

          <Card className="p-8 mb-8">
            <div className="flex gap-4 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 fill-primary text-primary" />
              ))}
            </div>
            <blockquote className="text-xl mb-4 italic">
              "GharSure saved me from a landlord with a history of unfair deposit deductions. 
              The verified reviews gave me confidence to walk away and find a better place."
            </blockquote>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">Priya M.</p>
                <p className="text-sm text-muted-foreground">Verified Tenant, Bangalore</p>
              </div>
              <Button variant="outline" onClick={() => handleShare("WhatsApp")}>
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => handleShare("WhatsApp")}
            >
              Share on WhatsApp
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => handleShare("Twitter")}
            >
              Share on Twitter
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
