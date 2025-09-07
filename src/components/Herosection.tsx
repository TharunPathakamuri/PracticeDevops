import { Button } from "@/components/ui/button";
import { Search, Play } from "lucide-react";
import { Input } from "@/components/ui/input";
import heroImage from "@/assets/hero-cinema.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Cinema interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-primary bg-clip-text text-transparent">
          CinemaBook
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Book your favorite movies, discover new releases, and enjoy the ultimate cinema experience
        </p>
        
        {/* Search Bar */}
        <div className="flex max-w-md mx-auto mb-8 relative">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input 
              placeholder="Search for movies, theaters..." 
              className="pl-10 bg-card/50 border-border backdrop-blur-sm"
            />
          </div>
          <Button variant="cinema" className="ml-2">
            <Search className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="cinema" size="lg" className="group">
            <Play className="h-5 w-5 group-hover:scale-110 transition-transform" />
            Browse Movies
          </Button>
          <Button variant="hero" size="lg">
            Upcoming Releases
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;