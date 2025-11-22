import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ShareModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ShareModal = ({ open, onOpenChange }: ShareModalProps) => {
  const handleWhatsAppShare = () => {
    const text = encodeURIComponent("Check out this landlord profile on GharSure!");
    const url = `https://wa.me/?text=${text}`;
    window.open(url, "_blank");
    toast.success("Opening WhatsApp...");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share Profile</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <Button className="w-full" onClick={handleWhatsAppShare}>
            Share on WhatsApp
          </Button>
          <Button variant="outline" className="w-full" onClick={handleCopyLink}>
            Copy Link
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
