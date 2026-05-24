import React, { useEffect } from "react";
import { X, Play, Plus, Check, Volume2, ThumbsUp, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Movie } from "../types";
import { MORE_LIKE_THIS } from "../data";

interface DetailsModalProps {
  movie: Movie | null;
  onClose: () => void;
  myListIds: string[];
  onToggleMyList: (movie: Movie) => void;
  onPlayMovie: (movie: Movie) => void;
  onSelectAnotherMovie: (movie: Movie) => void;
}

export const DetailsModal: React.FC<DetailsModalProps> = ({
  movie,
  onClose,
  myListIds,
  onToggleMyList,
  onPlayMovie,
  onSelectAnotherMovie,
}) => {
  // Prevent body scrolling when overlay modal is opened
  useEffect(() => {
    if (movie) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [movie]);

  if (!movie) return null;

  const isAdded = myListIds.includes(movie.id);

  // Filter recommendations - omit active movie if present to keep variations clean
  const recommendations = MORE_LIKE_THIS.filter((m) => m.title !== movie.title).slice(0, 6);

  return (
    <AnimatePresence>
      <div
        id="details-overlay-backdrop"
        className="fixed inset-0 z-50 bg-black/75 overflow-y-auto no-scrollbar scrim-background flex justify-center items-start pt-6 sm:pt-12 px-2 sm:px-6 pb-12"
        onClick={onClose}
      >
        <motion.div
          id="details-modal-box"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: "spring", duration: 0.45 }}
          className="relative bg-[#181818] w-full max-w-4xl rounded-lg overflow-hidden shadow-2xl z-50 select-none pb-12 text-zinc-300"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Hero Header Section */}
          <div className="relative aspect-[16/9] w-full bg-black">
            {/* Background Cover artwork */}
            <img
              id="details-hero-img"
              src={movie.bannerUrl}
              alt={movie.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {/* Dense shadow vectors overlay */}
            <div className="absolute inset-0 hero-gradient-details" />

            {/* Float Dismiss button */}
            <button
              id="btn-details-close"
              onClick={onClose}
              className="absolute right-4 top-4 bg-zinc-950/70 border border-zinc-800 hover:border-white w-9 h-9 rounded-full flex items-center justify-center text-white transition focus:outline-none cursor-pointer"
              title="Close Panel"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Direct action labels tray */}
            <div className="absolute bottom-6 sm:bottom-12 left-6 sm:left-12 right-6 sm:right-12 z-10 space-y-4">
              <h1 id="details-hero-title" className="text-2xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
                {movie.title}
              </h1>

              {/* Bottom buttons strip */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  id="btn-details-play"
                  onClick={() => onPlayMovie(movie)}
                  className="bg-white text-black hover:bg-zinc-200 transition font-bold px-6 py-2.5 rounded flex items-center gap-2 text-sm sm:text-base cursor-pointer tracking-normal active:scale-95 duration-100 shadow"
                >
                  <Play className="w-5 h-5 fill-black pl-0.5" />
                  Play
                </button>
                <button
                  id="btn-details-toggle-mylist"
                  onClick={() => onToggleMyList(movie)}
                  className="w-10 h-10 border border-zinc-500 rounded-full flex items-center justify-center bg-black/50 text-white hover:bg-zinc-800 hover:border-white transition active:scale-90"
                  title={isAdded ? "Remove from List" : "Add to List"}
                >
                  {isAdded ? <Check className="w-5 h-5 text-green-500" /> : <Plus className="w-5 h-5" />}
                </button>
                <button
                  className="w-10 h-10 border border-zinc-500 rounded-full flex items-center justify-center bg-black/50 text-white hover:bg-zinc-800 hover:border-white transition active:scale-90"
                  title="Like"
                >
                  <ThumbsUp className="w-4 h-4" />
                </button>
                <button
                  className="w-10 h-10 border border-zinc-500 rounded-full flex items-center justify-center bg-black/50 text-white hover:bg-zinc-800 hover:border-white transition ml-auto active:scale-90"
                  title="Toggle Audio"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Core metadata split text */}
          <div id="details-metadata-split" className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 sm:px-12 py-6 leading-relaxed text-sm">
            {/* Left column: main synopsis */}
            <div className="md:col-span-2 space-y-4 text-gray-200">
              <div className="flex items-center gap-3 text-sm flex-wrap">
                {movie.matchScore && (
                  <span className="text-green-400 font-bold">{movie.matchScore}% Match</span>
                )}
                {movie.year && (
                  <span className="text-zinc-400 font-semibold">{movie.year}</span>
                )}
                {movie.maturityRating && (
                  <span className="border border-zinc-600 rounded px-1.5 py-0.5 text-xs text-white font-extrabold tracking-wider scale-95">
                    {movie.maturityRating}
                  </span>
                )}
                {movie.duration && (
                  <span className="text-zinc-300 font-semibold">{movie.duration}</span>
                )}
                {movie.resolution && (
                  <span className="text-[10px] text-zinc-400 font-bold border border-zinc-700 rounded px-1">
                    {movie.resolution}
                  </span>
                )}
              </div>

              <p className="text-base font-normal leading-relaxed text-zinc-300">
                {movie.description}
              </p>

              {movie.maturityDescription && (
                <div className="border border-zinc-800/80 bg-zinc-900/20 p-3 rounded text-zinc-400 text-xs flex gap-2">
                  <div className="w-4 h-4 border border-zinc-500 rounded-full flex items-center justify-center text-[10px] shrink-0 font-bold mt-0.5">!</div>
                  <span>{movie.maturityDescription}</span>
                </div>
              )}
            </div>

            {/* Right column: cast labels */}
            <div className="space-y-3.5 text-xs text-zinc-400">
              {movie.cast && movie.cast.length > 0 && (
                <div>
                  <span className="text-zinc-500 font-medium">Cast:</span>{" "}
                  <span className="text-zinc-300 hover:underline cursor-pointer transition">
                    {movie.cast.join(", ")}
                  </span>
                </div>
              )}

              {movie.director && (
                <div>
                  <span className="text-zinc-500 font-medium">Director:</span>{" "}
                  <span className="text-zinc-300 hover:underline cursor-pointer transition">
                    {movie.director}
                  </span>
                </div>
              )}

              {movie.writers && movie.writers.length > 0 && (
                <div>
                  <span className="text-zinc-500 font-medium">Writers:</span>{" "}
                  <span className="text-zinc-300 hover:underline cursor-pointer transition">
                    {movie.writers.join(", ")}
                  </span>
                </div>
              )}

              {movie.genres && movie.genres.length > 0 && (
                <div>
                  <span className="text-zinc-500 font-medium">Genres:</span>{" "}
                  <span className="text-zinc-300 hover:underline cursor-pointer transition">
                    {movie.genres.join(", ")}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Section: More Like This Grid */}
          <div id="details-recoms-section" className="px-6 sm:px-12 pt-6">
            <h3 className="text-lg sm:text-2xl font-bold mb-5 text-white tracking-normal">More Like This</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {recommendations.map((rec) => {
                const recAdded = myListIds.includes(rec.id);
                return (
                  <div
                    key={rec.id}
                    onClick={() => onSelectAnotherMovie(rec)}
                    className="bg-[#2f2f2f]/30 border border-zinc-800/40 rounded overflow-hidden cursor-pointer hover:bg-zinc-800/50 transition duration-200 flex flex-col h-full group"
                  >
                    {/* Compact Card Cover */}
                    <div className="relative aspect-[16/10] bg-black">
                      <img
                        src={rec.posterUrl}
                        alt={rec.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition duration-200"
                        referrerPolicy="no-referrer"
                      />
                      {rec.duration && (
                        <span className="absolute bottom-2 right-2 text-[10px] bg-black/75 px-1.5 py-0.5 rounded text-gray-300">
                          {rec.duration}
                        </span>
                      )}
                    </div>

                    {/* Compact Details info */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2.5">
                          <p className="text-sm font-bold text-white truncate max-w-[150px]">{rec.title}</p>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleMyList(rec);
                            }}
                            className="w-7 h-7 bg-black/60 border border-zinc-600 rounded-full flex items-center justify-center text-white hover:bg-zinc-800 hover:border-white transition shrink-0"
                            title={recAdded ? "Remove from List" : "Add to List"}
                          >
                            {recAdded ? <Check className="w-4 h-4 text-green-400" /> : <Plus className="w-4 h-4" />}
                          </button>
                        </div>
                        
                        <div className="flex items-center gap-2 text-[10px] sm:text-xs">
                          {rec.matchScore && (
                            <span className="text-green-400 font-bold">{rec.matchScore}% Match</span>
                          )}
                          {rec.maturityRating && (
                            <span className="border border-zinc-700 px-1 rounded text-zinc-400 font-extrabold">{rec.maturityRating}</span>
                          )}
                          {rec.year && <span className="text-zinc-400">{rec.year}</span>}
                        </div>
                        
                        <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed pt-1.5 font-normal">
                          {rec.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
