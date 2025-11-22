import { useState } from "react";
import { Play, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface VideoDemoProps {
  // Option 1: Video ID for YouTube/Vimeo/Loom (e.g., "dQw4w9WgXcQ" for YouTube)
  // For Loom: Can pass full URL like "https://www.loom.com/share/abc123" or just "abc123"
  videoId?: string;
  // Option 2: Direct video URL (local or external)
  videoUrl?: string;
  // Video type: 'youtube', 'vimeo', 'loom', or 'direct'
  videoType?: "youtube" | "vimeo" | "loom" | "direct";
  // Thumbnail image URL (optional)
  thumbnailUrl?: string;
}

export const VideoDemo = ({
  videoId,
  videoUrl,
  videoType = "direct",
  thumbnailUrl,
}: VideoDemoProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Default placeholder - replace with your actual video
  // To use: Add videoUrl="/path/to/your/video.mp4" or videoId="VIDEO_ID" to the component
  const defaultVideoUrl = videoUrl || "/videos/demo.mp4"; // Place your video in public/videos/

  // Extract Loom video ID from URL if full URL is provided
  const extractLoomId = (idOrUrl: string): string => {
    if (idOrUrl.includes("loom.com")) {
      // Extract ID from URLs like:
      // https://www.loom.com/share/abc123
      // https://www.loom.com/embed/abc123
      const match = idOrUrl.match(/loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/);
      return match ? match[1] : idOrUrl;
    }
    return idOrUrl;
  };

  const getEmbedUrl = () => {
    if (videoType === "youtube" && videoId) {
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    }
    if (videoType === "vimeo" && videoId) {
      return `https://player.vimeo.com/video/${videoId}?autoplay=1`;
    }
    if (videoType === "loom" && videoId) {
      const loomId = extractLoomId(videoId);
      return `https://www.loom.com/embed/${loomId}?autoplay=true`;
    }
    return null;
  };

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handleClose = () => {
    setIsPlaying(false);
  };

  const embedUrl = getEmbedUrl();

  return (
    <section id="video" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            See It In Action
          </h2>

          <Card className="overflow-hidden">
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              {!isPlaying ? (
                // Thumbnail/Play Button
                <div
                  className="absolute inset-0 bg-muted flex items-center justify-center cursor-pointer hover:bg-muted/80 transition-smooth"
                  onClick={handlePlay}
                  style={{
                    backgroundImage: thumbnailUrl ? `url(${thumbnailUrl})` : undefined,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {!thumbnailUrl && (
                    <div className="text-center">
                      <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 hover:bg-primary/30 transition-smooth">
                        <Play className="w-10 h-10 text-primary fill-primary" />
                      </div>
                      <p className="text-lg font-medium text-muted-foreground">
                        Click to play demo
                      </p>
                    </div>
                  )}
                  {thumbnailUrl && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-primary/80 flex items-center justify-center hover:bg-primary transition-smooth">
                        <Play className="w-10 h-10 text-white fill-white ml-1" />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                // Video Player
                <div className="absolute inset-0 bg-black">
                  {embedUrl ? (
                    // YouTube/Vimeo Embed
                    <iframe
                      src={embedUrl}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title="Video Demo"
                    />
                  ) : (
                    // Direct Video Player
                    <div className="relative w-full h-full">
                      <video
                        src={defaultVideoUrl}
                        className="w-full h-full object-contain"
                        controls
                        autoPlay
                        onEnded={handleClose}
                      >
                        Your browser does not support the video tag.
                      </video>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white"
                        onClick={handleClose}
                      >
                        <X className="w-5 h-5" />
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>

          <p className="text-center text-muted-foreground mt-6 text-lg">
           walkthrough of the Core Loop.
          </p>
        </div>
      </div>
    </section>
  );
};
