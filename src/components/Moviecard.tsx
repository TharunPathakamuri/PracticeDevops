import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Calendar, Clock } from "lucide-react";

interface MovieCardProps {
  id: string;
  title: string;
  poster: string;
  rating: number;
  genre: string[];
  duration: string;
  releaseDate: string;
  languages: string[];
}

const MovieCard = ({ title, poster, rating, genre, duration, releaseDate, languages }: MovieCardProps) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg shadow-card hover:shadow-cinema transition-smooth">
        {/* Movie Poster */}
        <div className="aspect-[2/3] relative overflow-hidden">
          <img 
            src={poster} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
          
          {/* Rating Badge */}
          <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-semibold">{rating}</span>
          </div>
          
          {/* Quick Book Button - Shows on Hover */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-smooth">
            <Button variant="cinema" size="sm" className="w-full">
              Book Now
            </Button>
          </div>
        </div>
        
        {/* Movie Info */}
        <div className="p-4 gradient-card">
          <h3 className="font-bold text-lg mb-2 line-clamp-1 group-hover:text-primary transition-smooth">
            {title}
          </h3>
          
          {/* Genres */}
          <div className="flex flex-wrap gap-1 mb-3">
            {genre.slice(0, 2).map((g, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {g}
              </Badge>
            ))}
          </div>
          
          {/* Movie Details */}
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-3 w-3" />
              <span>{duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-3 w-3" />
              <span>{releaseDate}</span>
            </div>
          </div>
          
          {/* Languages */}
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex flex-wrap gap-1">
              {languages.map((lang, index) => (
                <span key={index} className="text-xs px-2 py-1 bg-secondary rounded text-secondary-foreground">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;