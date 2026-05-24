import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Check, Plus, AlertCircle, Info } from "lucide-react";
import { Movie } from "../types";

interface MovieRowProps {
  id: string;
  title: string;
  movies: Movie[];
  isVertical?: boolean;
  onSelectMovie: (movie: Movie) => void;
  myListIds: string[];
  onToggleMyList: (movie: Movie) => void;
  onPlayMovie: (movie: Movie) => void;
}

export const MovieRow: React.FC<MovieRowProps> = ({
  id,
  title,
  movies,
  isVertical = false,
  onSelectMovie,
  myListIds,
  onToggleMyList,
  onPlayMovie,
}) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  // Monitor Scroll positions to dynamically show/hide carousel controls
  const handleScroll = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setShowLeftArrow(scrollLeft > 5);
      // Let's add padding factor to keep scroll control accurate
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    const el = rowRef.current;
    if (el) {
      el.addEventListener("scroll", handleScroll);
      // Initial state verify
      handleScroll();
    }
    return () => {
      if (el) el.removeEventListener("scroll", handleScroll);
    };
  }, [movies]);

  // Handle carousel click scrolling with offset calculations
  const scroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const { clientWidth } = rowRef.current;
      const scrollAmount = direction === "left" ? -clientWidth * 0.75 : clientWidth * 0.75;
      rowRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  if (!movies || movies.length === 0) return null;

  return (
    <div id={`movierow-container-${id}`} className="space-y-1.5 md:space-y-2 relative px-6 md:px-16 group/row">
      {/* Row Header */}
      <h2 id={`movierow-title-${id}`} className="text-gray-200 text-sm md:text-xl font-bold cursor-pointer hover:text-white transition select-none tracking-normal">
        {title}
      </h2>

      {/* Slide Viewport container */}
      <div className="relative">
        {/* Left Arrow Option */}
        {showLeftArrow && (
          <button
            id={`movierow-left-arrow-${id}`}
            onClick={() => scroll("left")}
            className="absolute left-0 top-0 bottom-0 w-8 md:w-12 bg-black/50 hover:bg-black/75 z-40 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-all duration-200 cursor-pointer text-white border-0 select-none rounded-r"
            title="Scroll Left"
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 hover:scale-110 active:scale-95 transition" />
          </button>
        )}

        {/* Right Arrow Option */}
        {showRightArrow && (
          <button
            id={`movierow-right-arrow-${id}`}
            onClick={() => scroll("right")}
            className="absolute right-0 top-0 bottom-0 w-8 md:w-12 bg-black/50 hover:bg-black/75 z-40 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-all duration-200 cursor-pointer text-white border-0 select-none rounded-l"
            title="Scroll Right"
          >
            <ChevronRight className="w-6 h-6 md:w-8 md:h-8 hover:scale-110 active:scale-95 transition" />
          </button>
        )}

        {/* Scrolling Strip wrapper */}
        <div
          ref={rowRef}
          id={`movierow-scrollarea-${id}`}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth py-2.5"
        >
          {movies.map((movie) => {
            const isAdded = myListIds.includes(movie.id);
            return (
              <div
                key={movie.id}
                id={`moviecard-${id}-${movie.id}`}
                className={`relative shrink-0 select-none transition-all duration-300 rounded overflow-hidden shadow-md cursor-pointer movie-card bg-[#181818] group ${
                  isVertical ? "w-28 sm:w-44 aspect-[2/3]" : "w-44 sm:w-72 aspect-[16/9]"
                }`}
              >
                {/* Graphic backdrop thumbnail */}
                <img
                  src={isVertical ? movie.posterUrl : movie.bannerUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                  onClick={() => onSelectMovie(movie)}
                />

                {/* Scarlet Red Playback status container if progress is given */}
                {movie.progress !== undefined && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#404040]">
                    <div
                      className="absolute left-0 top-0 bottom-0 bg-[#E50914]"
                      style={{ width: `${movie.progress}%` }}
                    />
                  </div>
                )}

                {/* Instant Action hover drawer detail overlays */}
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-2.5 sm:p-4 leading-normal select-none pointer-events-none group-hover:pointer-events-auto">
                  <div className="space-y-1.5 w-full">
                    {/* Hover text Header */}
                    <div className="flex items-center justify-between">
                      <p className="text-white text-xs sm:text-sm font-bold truncate pr-3 select-none">
                        {movie.title}
                      </p>
                    </div>

                    {/* Simple badge row */}
                    <div className="flex items-center gap-1.5 text-[10px] sm:text-xs">
                      {movie.matchScore && (
                        <span className="text-green-400 font-bold">{movie.matchScore}% Match</span>
                      )}
                      {movie.maturityRating && (
                        <span className="border border-zinc-500 rounded px-1 text-gray-300 font-extrabold scale-90">
                          {movie.maturityRating}
                        </span>
                      )}
                      {movie.duration && (
                        <span className="text-gray-300 font-semibold">{movie.duration}</span>
                      )}
                    </div>

                    {/* Circular actions mini tray mimicking real player trigger buttons */}
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onPlayMovie(movie);
                        }}
                        className="w-7 h-7 bg-white text-black rounded-full flex items-center justify-center hover:bg-neutral-200 transition active:scale-90"
                        title="Play"
                      >
                        <Play className="w-3.5 h-3.5 fill-black pl-0.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleMyList(movie);
                        }}
                        className="w-7 h-7 border border-white/60 text-white rounded-full flex items-center justify-center hover:bg-neutral-800 transition active:scale-90"
                        title={isAdded ? "Remove from List" : "Add to List"}
                      >
                        {isAdded ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Plus className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectMovie(movie);
                        }}
                        className="w-7 h-7 border border-white/60 text-white rounded-full flex items-center justify-center hover:bg-neutral-800 transition ml-auto active:scale-90"
                        title="More Info"
                      >
                        <Info className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
