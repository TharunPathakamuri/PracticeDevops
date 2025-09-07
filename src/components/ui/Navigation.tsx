import { Button } from "@/components/ui/button";
import { Film, Menu, MapPin, User } from "lucide-react";
import { useState } from "react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="gradient-primary p-2 rounded-lg">
              <Film className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold">CinemaBook</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Button variant="ghost" className="text-foreground hover:text-primary">
              Movies
            </Button>
            <Button variant="ghost" className="text-foreground hover:text-primary">
              Events
            </Button>
            <Button variant="ghost" className="text-foreground hover:text-primary">
              Sports
            </Button>
            <Button variant="ghost" className="text-foreground hover:text-primary">
              Activities
            </Button>
          </div>
          
          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Location */}
            <div className="hidden md:flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>Mumbai</span>
            </div>
            
            {/* Sign In */}
            <Button variant="ghost" size="sm" className="hidden md:flex">
              <User className="h-4 w-4" />
              Sign In
            </Button>
            
            {/* Mobile Menu Button */}
            <Button 
              variant="ghost" 
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-border">
            <div className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start">
                Movies
              </Button>
              <Button variant="ghost" className="justify-start">
                Events
              </Button>
              <Button variant="ghost" className="justify-start">
                Sports
              </Button>
              <Button variant="ghost" className="justify-start">
                Activities
              </Button>
              <div className="pt-2 border-t border-border mt-2">
                <Button variant="ghost" className="justify-start">
                  <User className="h-4 w-4" />
                  Sign In
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;