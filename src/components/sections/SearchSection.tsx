import { useState } from "react";
import { Search, MapPin, Phone, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ReportModal } from "@/components/modals/ReportModal";

const mockResults = [
  {
    id: 1,
    name: "Rajesh Kumar",
    properties: 12,
    location: "Koramangala, Bangalore",
    rating: 4.2,
    reviews: 38,
    depositReturn: "85%",
    verified: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    properties: 5,
    location: "Indiranagar, Bangalore",
    rating: 3.8,
    reviews: 15,
    depositReturn: "70%",
    verified: true,
  },
];

export const SearchSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setShowResults(true);
    }
  };

  const filteredResults = mockResults.filter(result => {
    const query = searchQuery.toLowerCase();
    return (
      result.name.toLowerCase().includes(query) ||
      result.location.toLowerCase().includes(query)
    );
  });

  const displayResults = searchQuery.trim() && showResults ? filteredResults : mockResults;

  return (
    <section id="search" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Search Landlords
            </h2>
            <p className="text-xl text-muted-foreground">
              Make informed decisions with verified reviews
            </p>
          </div>

          <div className="flex gap-2 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by name, address, or phone number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                className="pl-10 h-12 text-lg"
              />
            </div>
            <Button onClick={handleSearch} size="lg" className="px-8">
              Search
            </Button>
          </div>

          {showResults && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              {displayResults.map((result, index) => (
                <Card key={result.id} className="p-6 hover:shadow-elevated transition-smooth">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold">{result.name}</h3>
                        {result.verified && (
                          <Badge variant="secondary" className="bg-accent text-accent-foreground">
                            Verified
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {result.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="w-4 h-4" />
                          {result.properties} properties
                        </span>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-5 h-5 fill-primary text-primary" />
                          <span className="font-semibold">{result.rating}</span>
                          <span className="text-muted-foreground">({result.reviews} reviews)</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Deposit return rate: </span>
                          <span className="font-semibold text-accent">{result.depositReturn}</span>
                        </div>
                      </div>
                    </div>

                    {result.name === "Priya Sharma" ? (
                      <Button 
                        variant="outline" 
                        onClick={() => setShowReportModal(true)}
                        className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      >
                        View Report (High Risk)
                      </Button>
                    ) : (
                      <Button onClick={() => document.querySelector("#profile")?.scrollIntoView({ behavior: "smooth" })}>
                        View Profile
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <ReportModal open={showReportModal} onOpenChange={setShowReportModal} />
    </section>
  );
};
