import { Share2, Download, Star, Award, TrendingUp, Lock, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";
import { ShareModal } from "@/components/modals/ShareModal";
import { ReportModal } from "@/components/modals/ReportModal";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const sampleReviews = [
  {
    id: 1,
    tenant: "Anonymous",
    date: "March 2024",
    rating: 4.5,
    comment: "Good landlord, returned 90% of deposit. Only minor deductions for normal wear and tear.",
    verified: true,
  },
  {
    id: 2,
    tenant: "Verified Tenant",
    date: "January 2024",
    rating: 4.0,
    comment: "Responsive to maintenance issues. Fair with deposit return.",
    verified: true,
  },
];

const badges = [
  { label: "Top Rated", icon: Award, color: "text-primary" },
  { label: "Quick Response", icon: TrendingUp, color: "text-accent" },
];

export const LandlordProfile = () => {
  const [showShareModal, setShowShareModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showUnlockModal, setShowUnlockModal] = useState(false);

  return (
    <>
      <section id="profile" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="text-3xl font-bold">Rajesh Kumar</h2>
                    <Badge variant="secondary" className="bg-accent text-accent-foreground">
                      Verified
                    </Badge>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {badges.map((badge) => (
                      <Badge key={badge.label} variant="outline" className="gap-1">
                        <badge.icon className={`w-4 h-4 ${badge.color}`} />
                        {badge.label}
                      </Badge>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Overall Score</p>
                      <div className="flex items-center gap-2">
                        <Star className="w-6 h-6 fill-primary text-primary" />
                        <span className="text-3xl font-bold">4.2</span>
                        <span className="text-muted-foreground">/5</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Avg. Deposit Return</p>
                      <div className="flex items-center gap-2">
                        <span className="text-3xl font-bold text-accent">85%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setShowShareModal(true)}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  <Button onClick={() => setShowReportModal(true)}>
                    <Download className="w-4 h-4 mr-2" />
                    Buy Report
                  </Button>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h3 className="text-xl font-bold">Rating Breakdown</h3>
                {[
                  { label: "Deposit Return", value: 85 },
                  { label: "Maintenance", value: 78 },
                  { label: "Communication", value: 90 },
                  { label: "Transparency", value: 82 },
                  { label: "Privacy", value: 88 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{item.label}</span>
                      <span className="text-sm font-semibold">{item.value}%</span>
                    </div>
                    <Progress value={item.value} className="h-2" />
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold">Recent Reviews ({sampleReviews.length})</h3>
                {sampleReviews.map((review, index) => (
                  <Card key={review.id} className="p-6 relative">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{review.tenant}</span>
                          {review.verified && (
                            <Badge variant="secondary" className="text-xs">Verified</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <span className="font-semibold">{review.rating}</span>
                      </div>
                    </div>
                    
                    {index === 1 ? (
                      <div className="relative min-h-[80px]">
                        <p 
                          className="text-muted-foreground select-none" 
                          style={{ filter: 'blur(4px)', userSelect: 'none' }}
                        >
                          The landlord was initially nice but when I moved out, he deducted 25k for painting charges which were not in the agreement. He also refused to...
                        </p>
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/80 backdrop-blur-sm">
                          <Lock className="w-8 h-8 text-muted-foreground" />
                          <Button 
                            variant="default" 
                            onClick={() => setShowUnlockModal(true)}
                            className="gap-2"
                          >
                            <Lock className="w-4 h-4" />
                            Verify to Unlock
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-muted-foreground">{review.comment}</p>
                    )}
                  </Card>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      <ShareModal open={showShareModal} onOpenChange={setShowShareModal} />
      <ReportModal open={showReportModal} onOpenChange={setShowReportModal} />
      
      <AlertDialog open={showUnlockModal} onOpenChange={setShowUnlockModal}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
              <Upload className="w-8 h-8 text-primary" />
            </div>
            <AlertDialogTitle className="text-center">Upload Rental Agreement</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              Verify your tenancy by uploading your rental agreement to unlock all reviews and submit your own.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => document.querySelector("#review")?.scrollIntoView({ behavior: "smooth" })}>
              Go to Upload
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
