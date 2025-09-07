import MovieCard from "./MovieCard";
import { Button } from "@/components/ui/button";
import { Filter, SortDesc } from "lucide-react";

// Mock data for movies
const movies = [
  {
    id: "1",
    title: "Avengers: Endgame",
    poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&h=600&fit=crop",
    rating: 8.9,
    genre: ["Action", "Adventure", "Sci-Fi"],
    duration: "3h 1m",
    releaseDate: "Apr 26, 2019",
    languages: ["English", "Hindi", "Tamil"]
  },
  {
    id: "2", 
    title: "Spider-Man: No Way Home",
    poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
    rating: 8.7,
    genre: ["Action", "Adventure"],
    duration: "2h 28m",
    releaseDate: "Dec 17, 2021",
    languages: ["English", "Hindi"]
  },
  {
    id: "3",
    title: "The Batman",
    poster: "https://images.unsplash.com/photo-1509347528160-9329f9dd50a5?w=400&h=600&fit=crop",
    rating: 8.2,
    genre: ["Action", "Crime", "Drama"],
    duration: "2h 56m",
    releaseDate: "Mar 4, 2022",
    languages: ["English", "Hindi", "Tamil", "Telugu"]
  },
  {
    id: "4",
    title: "Dune",
    poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
    rating: 8.0,
    genre: ["Adventure", "Drama", "Sci-Fi"],
    duration: "2h 35m",
    releaseDate: "Oct 22, 2021",
    languages: ["English", "Hindi"]
  },
  {
    id: "5",
    title: "Top Gun: Maverick",
    poster: "https://images.unsplash.com/photo-1489599904015-e5fad9930dce?w=400&h=600&fit=crop",
    rating: 8.6,
    genre: ["Action", "Drama"],
    duration: "2h 11m",
    releaseDate: "May 27, 2022",
    languages: ["English", "Hindi", "Tamil"]
  },
  {
    id: "6",
    title: "Black Panther",
    poster: "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
    rating: 7.8,
    genre: ["Action", "Adventure"],
    duration: "2h 14m",
    releaseDate: "Feb 16, 2018",
    languages: ["English", "Hindi", "Tamil", "Telugu"]
  }
];

const MovieGrid = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">Now Playing</h2>
            <p className="text-muted-foreground">Discover the latest movies in theaters</p>
          </div>
          
          {/* Filter Controls */}
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <SortDesc className="h-4 w-4" />
              Sort
            </Button>
          </div>
        </div>
        
        {/* Movies Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} {...movie} />
          ))}
        </div>
        
        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            Load More Movies
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MovieGrid;