import React, { useState, useEffect } from "react";
import { Play, Info, Plus, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { IntroScreen } from "./components/IntroScreen";
import { SignInScreen } from "./components/SignInScreen";
import { ProfileSelector } from "./components/ProfileSelector";
import { NavBar } from "./components/NavBar";
import { MovieRow } from "./components/MovieRow";
import { DetailsModal } from "./components/DetailsModal";
import { VideoPlayer } from "./components/VideoPlayer";
import { Profile, Movie } from "./types";
import { TRENDING_NOW, POPULAR_ON_NETFLIX, MY_LIST, HERO_SHOW, MIDNIGHT_PROTOCOL } from "./data";

export default function App() {
  // Screen States: 'intro' | 'signin' | 'profile' | 'home'
  const [currentScreen, setCurrentScreen] = useState<"intro" | "signin" | "profile" | "home">("intro");
  
  // Account state management
  const [emailInput, setEmailInput] = useState("");
  const [activeProfile, setActiveProfile] = useState<Profile | null>(null);

  // Search & Navigation tab configurations
  const [activeTab, setActiveTab] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");

  // Saved My List identifiers
  const [myList, setMyList] = useState<Movie[]>([]);

  // Detailed modal and video popups
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [activeVideo, setActiveVideo] = useState<Movie | null>(null);

  // Load persistence myList on boot
  useEffect(() => {
    const cached = localStorage.getItem("netflix_mylist");
    if (cached) {
      try {
        setMyList(JSON.parse(cached));
      } catch (err) {
        setMyList(MY_LIST);
      }
    } else {
      setMyList(MY_LIST);
    }
  }, []);

  // Save changes to local storage
  const saveMyList = (updated: Movie[]) => {
    setMyList(updated);
    localStorage.setItem("netflix_mylist", JSON.stringify(updated));
  };

  const handleToggleMyList = (movie: Movie) => {
    const exists = myList.some((m) => m.id === movie.id);
    let updated: Movie[];
    if (exists) {
      updated = myList.filter((m) => m.id !== movie.id);
    } else {
      updated = [...myList, movie];
    }
    saveMyList(updated);
  };

  const myListIds = myList.map((m) => m.id);

  // Handle entry CTA from landing page
  const handleGetStarted = (email: string) => {
    setEmailInput(email);
    setCurrentScreen("signin");
  };

  const handleSignInSuccess = (email: string) => {
    setEmailInput(email);
    setCurrentScreen("profile");
  };

  const handleProfileSelect = (profile: Profile) => {
    setActiveProfile(profile);
    setCurrentScreen("home");
  };

  const handleSignOut = () => {
    setActiveProfile(null);
    setCurrentScreen("intro");
  };

  const handleSwitchProfile = () => {
    setCurrentScreen("profile");
  };

  // Combine lists of movies for unified searchable content
  const allMoviesCombined = [
    HERO_SHOW,
    MIDNIGHT_PROTOCOL,
    ...TRENDING_NOW,
    ...POPULAR_ON_NETFLIX,
    ...MY_LIST
  ];

  // Unique elements list to filter duplicates
  const uniqueMoviesMap = new Map<string, Movie>();
  allMoviesCombined.forEach((movie) => {
    uniqueMoviesMap.set(movie.id, movie);
  });
  const allMoviesUnique = Array.from(uniqueMoviesMap.values());

  // Search filtering
  const filteredSearchMovies = allMoviesUnique.filter((m) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return false;
    return (
      m.title.toLowerCase().includes(q) ||
      m.description.toLowerCase().includes(q) ||
      (m.genres && m.genres.some((g) => g.toLowerCase().includes(q))) ||
      (m.cast && m.cast.some((c) => c.toLowerCase().includes(q)))
    );
  });

  const isHeroAdded = myListIds.includes(HERO_SHOW.id);

  return (
    <div id="application-body-wrapper" className="min-h-screen bg-[#141414] text-white overflow-hidden relative font-sans">
      
      {/* Intro flow */}
      {currentScreen === "intro" && (
        <IntroScreen
          onGetStarted={handleGetStarted}
          onSignInClick={() => setCurrentScreen("signin")}
        />
      )}

      {/* Sign in flow */}
      {currentScreen === "signin" && (
        <SignInScreen
          initialEmail={emailInput}
          onSignInSuccess={handleSignInSuccess}
          onBackToIntro={() => setCurrentScreen("intro")}
        />
      )}

      {/* Avatar profiles selector flow */}
      {currentScreen === "profile" && (
        <ProfileSelector onProfileSelect={handleProfileSelect} />
      )}

      {/* Primary Cinematic UI Dashboard */}
      {currentScreen === "home" && activeProfile && (
        <div id="cinema-home-viewport" className="pb-16 relative">
          
          {/* Transparent-solid fading NavBar */}
          <NavBar
            currentProfile={activeProfile}
            activeTab={activeTab}
            onTabChange={(tab) => {
              setActiveTab(tab);
              // Auto reset search query on tag toggle
              setSearchQuery("");
            }}
            searchQuery={searchQuery}
            onSearchChange={(q) => {
              setSearchQuery(q);
              // if search is filled, we display results immediately
            }}
            onSignOut={handleSignOut}
            onSwitchProfile={handleSwitchProfile}
          />

          {/* Conditional Views Layout */}
          {searchQuery ? (
            /* Search results view */
            <div id="search-grid-view" className="pt-24 px-6 md:px-16 min-h-[80vh]">
              <h1 className="text-xl md:text-3xl font-bold mb-8 tracking-tight text-white select-none">
                Search results for: <span className="text-zinc-400">"{searchQuery}"</span>
              </h1>
              {filteredSearchMovies.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {filteredSearchMovies.map((movie) => (
                    <div
                      key={movie.id}
                      onClick={() => setSelectedMovie(movie)}
                      className="bg-[#1c1c1c] rounded overflow-hidden cursor-pointer hover:scale-105 transition-all duration-300 shadow aspect-video relative group"
                    >
                      <img
                        src={movie.bannerUrl}
                        alt={movie.title}
                        className="w-full h-full object-cover select-none"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex flex-col justify-end p-3 text-xs leading-normal">
                        <p className="font-bold text-white truncate">{movie.title}</p>
                        <p className="text-green-400 font-semibold mt-0.5">{movie.matchScore}% Match</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400">
                  <p className="text-lg">Your search for "{searchQuery}" did not find any matches.</p>
                  <p className="text-sm mt-2 text-zinc-500">Suggestions: Try using other keywords, genres, or actors.</p>
                </div>
              )}
            </div>
          ) : activeTab === "mylist" ? (
            /* Dedicated My List panel view */
            <div id="mylist-grid-view" className="pt-24 px-6 md:px-16 min-h-[80vh]">
              <h1 className="text-xl md:text-3xl font-bold mb-8 tracking-tight text-white select-none">
                My Saved List
              </h1>
              {myList.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {myList.map((movie) => (
                    <div
                      key={movie.id}
                      onClick={() => setSelectedMovie(movie)}
                      className="bg-[#1c1c1c] rounded overflow-hidden cursor-pointer hover:scale-105 transition-all duration-300 shadow aspect-video relative group"
                    >
                      <img
                        src={movie.bannerUrl}
                        alt={movie.title}
                        className="w-full h-full object-cover select-none"
                        referrerPolicy="no-referrer"
                      />
                      {/* Scarlet progress on card */}
                      {movie.progress !== undefined && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-800">
                          <div className="h-full bg-[#E50914]" style={{ width: `${movie.progress}%` }} />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all flex flex-col justify-end p-3 text-xs leading-normal">
                        <p className="font-bold text-white truncate">{movie.title}</p>
                        <p className="text-green-400 font-medium mt-0.5">{movie.matchScore}% Match</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400">
                  <p className="text-lg">You haven't added any titles to your list yet.</p>
                  <p className="text-sm mt-2 text-zinc-500">Click the '+' icon on any title to save it here for offline watching.</p>
                </div>
              )}
            </div>
          ) : (
            /* Home/Landing Hub with Hero Panel and Categorized Rows */
            <div id="dashboard-standard-layouts" className="relative space-y-6">
              
              {/* Massive Interactive Hero Banner billboard resembling Shadowfall Chronicles preview */}
              <div id="hero-billboard" className="relative aspect-[16/10] sm:aspect-[21/9] w-full min-h-[500px] bg-black">
                {/* Visual Backdrop */}
                <img
                  src={HERO_SHOW.bannerUrl}
                  alt={HERO_SHOW.title}
                  className="w-full h-full object-cover opacity-90"
                  referrerPolicy="no-referrer"
                />
                
                {/* Horizontal & Vertical density scrim overlays */}
                <div className="absolute inset-0 hero-gradient" />
                <div className="absolute inset-0 hero-v-gradient pointer-events-none" />

                {/* Hero Title and Info details content absolute container */}
                <div className="absolute bottom-[10%] sm:bottom-[15%] left-6 md:left-16 right-6 md:right-1/3 space-y-3 sm:space-y-4 select-none z-10 leading-normal">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-300">
                    <span className="bg-[#E50914] text-white px-1.5 py-0.5 text-[9px] font-black rounded tracking-tighter">N</span>
                    <span className="font-bold">Original Series</span>
                  </div>

                  <h1 className="text-2xl sm:text-5xl lg:text-6xl font-black text-white leading-none tracking-tight">
                    {HERO_SHOW.title}
                  </h1>

                  <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold flex-wrap">
                    <span className="text-green-400 font-bold">{HERO_SHOW.matchScore}% Match</span>
                    <span className="text-gray-300">{HERO_SHOW.year}</span>
                    <span className="border border-zinc-600 rounded px-1.5 py-0.5 text-[10px] text-zinc-300">{HERO_SHOW.maturityRating}</span>
                    <span className="text-zinc-300">{HERO_SHOW.duration}</span>
                  </div>

                  <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-normal max-w-xl line-clamp-3 sm:line-clamp-none">
                    {HERO_SHOW.description}
                  </p>

                  {/* Actions strip */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      id="btn-billboard-play"
                      onClick={() => setActiveVideo(HERO_SHOW)}
                      className="bg-white text-black hover:bg-zinc-200 transition font-extrabold px-6 sm:px-7 py-3 rounded flex items-center justify-center gap-2 text-sm sm:text-base shadow cursor-pointer active:scale-95 duration-100"
                    >
                      <Play className="w-5 h-5 fill-black pl-0.5" />
                      Play
                    </button>
                    <button
                      id="btn-billboard-moreinfo"
                      onClick={() => setSelectedMovie(HERO_SHOW)}
                      className="bg-[#5a5a59]/60 hover:bg-[#5a5a5a]/90 text-white transition font-bold px-6 py-3 rounded flex items-center justify-center gap-2 text-sm sm:text-base shadow backdrop-blur-md cursor-pointer active:scale-95 duration-100"
                    >
                      <Info className="w-5 h-5" />
                      More Info
                    </button>
                    <button
                      onClick={() => handleToggleMyList(HERO_SHOW)}
                      className="border border-zinc-400 bg-black/40 hover:bg-zinc-800 text-white font-semibold w-12 h-12 rounded-full flex items-center justify-center transition active:scale-90"
                      title={isHeroAdded ? "Remove from List" : "Add to List"}
                    >
                      {isHeroAdded ? <Check className="w-5 h-5 text-green-500" /> : <Plus className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Categorized Movie Lists & Carousels */}
              <div id="movie-carousel-rows-wrapper" className="space-y-8 md:space-y-12 pb-16 relative -mt-16 sm:-mt-24 z-20">
                
                {/* Carousel 1: Trending Now */}
                <MovieRow
                  id="trending"
                  title="Trending Now"
                  movies={TRENDING_NOW}
                  onSelectMovie={(movie) => setSelectedMovie(movie)}
                  myListIds={myListIds}
                  onToggleMyList={handleToggleMyList}
                  onPlayMovie={(movie) => setActiveVideo(movie)}
                />

                {/* Carousel 2: Popular on Netflix (Vertical cards row) */}
                <MovieRow
                  id="popular"
                  title="Popular on Netflix"
                  movies={POPULAR_ON_NETFLIX}
                  isVertical={true}
                  onSelectMovie={(movie) => setSelectedMovie(movie)}
                  myListIds={myListIds}
                  onToggleMyList={handleToggleMyList}
                  onPlayMovie={(movie) => setActiveVideo(movie)}
                />

                {/* Carousel 3: My List */}
                {myList.length > 0 && (
                  <MovieRow
                    id="userlist"
                    title="My List"
                    movies={myList}
                    onSelectMovie={(movie) => setSelectedMovie(movie)}
                    myListIds={myListIds}
                    onToggleMyList={handleToggleMyList}
                    onPlayMovie={(movie) => setActiveVideo(movie)}
                  />
                )}
              </div>
            </div>
          )}

          {/* Simple Cinematic footer bar */}
          <footer className="pt-20 pb-12 text-center text-xs text-zinc-500 space-y-2 border-t border-zinc-900 mx-6 md:mx-16">
            <p>Netflix Cinematic Portfolio Showcase</p>
            <p className="text-[10px] text-zinc-600">Region: USA | Active User Credentials Encoded securely in local state storage</p>
          </footer>
        </div>
      )}

      {/* Details Slide up Overlay Modal */}
      <AnimatePresence>
        {selectedMovie && (
          <DetailsModal
            movie={selectedMovie}
            onClose={() => setSelectedMovie(null)}
            myListIds={myListIds}
            onToggleMyList={handleToggleMyList}
            onPlayMovie={(movie) => {
              setSelectedMovie(null);
              setActiveVideo(movie);
            }}
            onSelectAnotherMovie={(movie) => {
              // Smooth transition to switch modal active movies
              setSelectedMovie(movie);
            }}
          />
        )}
      </AnimatePresence>

      {/* Immersive Cinematic Fullscreen Video Theatre player */}
      {activeVideo && (
        <VideoPlayer
          movie={activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </div>
  );
}
