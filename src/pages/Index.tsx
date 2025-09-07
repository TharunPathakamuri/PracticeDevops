import HeroSection from "@/components/HeroSection";
import MovieGrid from "@/components/MovieGrid";
import Navigation from "@/components/Navigation";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <MovieGrid />
    </div>
  );
};

export default Index;