import { useState, useEffect } from "react";
import { Upload, CheckCircle2, Star, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import confetti from "canvas-confetti";

const ratingCategories = [
  { id: "deposit", label: "Deposit Return", description: "Did you get your full deposit back?" },
  { id: "maintenance", label: "Maintenance Response", description: "How quickly were issues resolved?" },
  { id: "communication", label: "Communication", description: "Was the landlord responsive?" },
  { id: "transparency", label: "Transparency", description: "Were terms clear and honest?" },
  { id: "respect", label: "Respect for Privacy", description: "Did they respect your space?" },
];

export const ReviewFlow = () => {
  const [step, setStep] = useState<"upload" | "verify" | "rate" | "success">("upload");
  const [file, setFile] = useState<File | null>(null);
  const [ratings, setRatings] = useState<Record<string, number>>({
    deposit: 3,
    maintenance: 3,
    communication: 3,
    transparency: 3,
    respect: 3,
  });
  const [reviewText, setReviewText] = useState("");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files?.[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      setTimeout(() => setStep("verify"), 500);
      setTimeout(() => setStep("rate"), 1500);
    }
  };

  const handleSubmit = () => {
    setStep("success");
  };

  useEffect(() => {
    if (step === "success") {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [step]);

  const handleReset = () => {
    setStep("upload");
    setFile(null);
    setReviewText("");
    setRatings({
      deposit: 3,
      maintenance: 3,
      communication: 3,
      transparency: 3,
      respect: 3,
    });
  };

  const avgRating = Object.values(ratings).reduce((a, b) => a + b, 0) / Object.keys(ratings).length;

  return (
    <section id="review" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Submit Your Review
            </h2>
            <p className="text-xl text-muted-foreground">
              Help others make informed decisions
            </p>
          </div>

          <Card className="p-8">
            {step === "upload" && (
              <div className="text-center space-y-6">
                <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                  <Upload className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Upload Rental Agreement</h3>
                  <p className="text-muted-foreground">
                    Verify your tenancy to submit a review
                  </p>
                </div>
                <div>
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    accept=".pdf,.jpg,.png"
                    onChange={handleFileUpload}
                  />
                  <Button size="lg" asChild>
                    <label htmlFor="file-upload" className="cursor-pointer">
                      Choose File
                    </label>
                  </Button>
                </div>
              </div>
            )}

            {step === "verify" && (
              <div className="text-center space-y-6 animate-in fade-in">
                <div className="w-20 h-20 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-accent animate-in zoom-in" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">Verifying Document...</h3>
                  <p className="text-muted-foreground">
                    Please wait while we verify your rental agreement
                  </p>
                </div>
              </div>
            )}

            {step === "rate" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Star className="w-8 h-8 fill-primary text-primary" />
                    <span className="text-4xl font-bold">{avgRating.toFixed(1)}</span>
                  </div>
                  <p className="text-muted-foreground">Overall Rating</p>
                </div>

                <div className="space-y-6">
                  {ratingCategories.map((category) => (
                    <div key={category.id} className="space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <label className="font-semibold">{category.label}</label>
                          <p className="text-sm text-muted-foreground">{category.description}</p>
                        </div>
                        <span className="text-2xl font-bold text-primary">
                          {ratings[category.id]}
                        </span>
                      </div>
                      <Slider
                        value={[ratings[category.id]]}
                        onValueChange={([value]) => setRatings({ ...ratings, [category.id]: value })}
                        min={1}
                        max={5}
                        step={0.5}
                        className="w-full"
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <label className="font-semibold">Additional Comments</label>
                  <Textarea
                    placeholder="Share your experience (optional)..."
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    rows={4}
                  />
                </div>

                <Button onClick={handleSubmit} className="w-full" size="lg">
                  Submit Review
                </Button>
              </div>
            )}

            {step === "success" && (
              <div className="text-center space-y-6 animate-in fade-in zoom-in">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <Trophy className="w-12 h-12 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-3">🎉 You earned 50 Karma Points!</h3>
                  <p className="text-lg text-muted-foreground max-w-md mx-auto">
                    Use Karma to unlock premium landlord reports for free.
                  </p>
                </div>
                <div className="pt-4">
                  <Button onClick={handleReset} size="lg" variant="outline">
                    Submit Another Review
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
};
