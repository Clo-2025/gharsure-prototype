import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

interface ReportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const reportFeatures = [
  "Complete rental history",
  "Verified tenant reviews",
  "Legal dispute records",
  "Deposit return patterns",
  "Maintenance response analysis",
];

export const ReportModal = ({ open, onOpenChange }: ReportModalProps) => {
  const handlePurchase = () => {
    toast.success("Payment successful! Report sent to your email.");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Due Diligence Report</DialogTitle>
          <DialogDescription>
            Get comprehensive insights before signing
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 pt-4">
          <div className="bg-primary/5 p-6 rounded-lg text-center">
            <div className="text-5xl font-bold text-primary mb-2">₹79</div>
            <p className="text-sm text-muted-foreground">One-time payment</p>
          </div>

          <div className="space-y-3">
            <p className="font-semibold">What's included:</p>
            {reportFeatures.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <Button className="w-full" size="lg" onClick={handlePurchase}>
            Purchase Report
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            Secure payment • Instant delivery • 100% confidential
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
