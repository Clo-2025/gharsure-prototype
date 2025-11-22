import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { ProblemSnapshot } from "@/components/sections/ProblemSnapshot";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { UserJourney } from "@/components/sections/UserJourney";
import { BusinessModel } from "@/components/sections/BusinessModel";
import { NorthStarMetric } from "@/components/sections/NorthStarMetric";
import { VideoDemo } from "@/components/sections/VideoDemo";
import { SearchSection } from "@/components/sections/SearchSection";
import { ReviewFlow } from "@/components/sections/ReviewFlow";
import { LandlordProfile } from "@/components/sections/LandlordProfile";
import { TrustPrivacy } from "@/components/sections/TrustPrivacy";
import { SocialProof } from "@/components/sections/SocialProof";
import { Metrics } from "@/components/sections/Metrics";
import { Footer } from "@/components/sections/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <ProblemSnapshot />
      <HowItWorks />
      <UserJourney />
      <BusinessModel />
      <NorthStarMetric />
      <VideoDemo 
        videoId="https://www.loom.com/share/4f359f98bc5c4cefbae533c841629f30" 
        videoType="loom"
      />
      <SearchSection />
      <ReviewFlow />
      <LandlordProfile />
      <TrustPrivacy />
      <SocialProof />
      <Metrics />
      <Footer />
    </div>
  );
};

export default Index;
