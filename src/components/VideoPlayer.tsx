import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, Maximize, ArrowLeft, Settings, Cast, Sliders, Info, HelpCircle } from "lucide-react";
import { Movie } from "../types";

interface VideoPlayerProps {
  movie: Movie | null;
  onClose: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ movie, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(14); // start at 14s
  const [volume, setVolume] = useState(80);
  const [prevVolume, setPrevVolume] = useState(80);
  const [isBuffering, setIsBuffering] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState("1.0x");
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  if (!movie) return null;

  // Total simulated duration in seconds
  const totalDuration = 2 * 3600 + 14 * 60; // 2h 14m default matching Midnight Protocol

  // Buffer state simulation
  useEffect(() => {
    setIsBuffering(true);
    const t = setTimeout(() => {
      setIsBuffering(false);
    }, 1400);

    return () => clearTimeout(t);
  }, [movie]);

  // Seeker ticker simulation
  useEffect(() => {
    if (isPlaying && !isBuffering) {
      progressInterval.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalDuration) {
            setIsPlaying(false);
            return totalDuration;
          }
          const increment = playbackSpeed === "1.0x" ? 1 : playbackSpeed === "1.5x" ? 1.5 : playbackSpeed === "2.0x" ? 2 : 1.25;
          return Math.min(prev + increment, totalDuration);
        });
      }, 1000);
    } else {
      if (progressInterval.current) clearInterval(progressInterval.current);
    }

    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, [isPlaying, isBuffering, playbackSpeed, totalDuration]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const skipTime = (amount: number) => {
    setCurrentTime((prev) => {
      const target = prev + amount;
      return Math.max(0, Math.min(target, totalDuration));
    });
  };

  const toggleMute = () => {
    if (volume > 0) {
      setPrevVolume(volume);
      setVolume(0);
    } else {
      setVolume(prevVolume > 0 ? prevVolume : 80);
    }
  };

  const formatTime = (secs: number) => {
    const hours = Math.floor(secs / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = Math.floor(secs % 60);

    const pad = (num: number) => String(num).padStart(2, "0");
    if (hours > 0) {
      return `${hours}:${pad(minutes)}:${pad(seconds)}`;
    }
    return `${minutes}:${pad(seconds)}`;
  };

  const percentage = (currentTime / totalDuration) * 100;

  return (
    <div id="video-theater-root" className="fixed inset-0 z-50 bg-[#0c0c0c] text-white flex flex-col justify-between select-none">
      
      {/* Top Header Controls */}
      <header id="player-header" className="p-6 bg-gradient-to-b from-black/90 to-transparent flex items-center justify-between z-10 relative">
        <button
          id="btn-player-back"
          onClick={onClose}
          className="flex items-center gap-3 text-white hover:text-gray-300 transition text-sm sm:text-base font-semibold focus:outline-none cursor-pointer"
        >
          <ArrowLeft className="w-6 h-6 shrink-0" />
          <span>Exit Theatre</span>
        </button>

        <div className="text-center">
          <p className="text-xs text-zinc-400 font-medium uppercase tracking-widest">Now Streaming</p>
          <h2 className="text-sm sm:text-lg font-bold truncate max-w-xs sm:max-w-md">{movie.title}</h2>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-zinc-400 hover:text-white transition focus:outline-none" title="Chromecast">
            <Cast className="w-5 h-5" />
          </button>
          <button className="text-zinc-400 hover:text-white transition focus:outline-none" title="Help">
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main video player simulated stage */}
      <main className="flex-1 relative flex items-center justify-center overflow-hidden">
        {/* Cinematic Backdrop with dramatic key colors */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 blur-2xl pointer-events-none scale-110"
          style={{ backgroundImage: `url('${movie.bannerUrl}')` }}
        />

        {/* Center Loading Buffer Spinner */}
        {isBuffering ? (
          <div className="flex flex-col items-center gap-4 z-10">
            <div className="w-16 h-16 border-4 border-zinc-800 border-t-[#E50914] rounded-full animate-spin" />
            <p className="text-zinc-400 text-sm tracking-wider font-semibold uppercase animate-pulse">Buffering Track...</p>
          </div>
        ) : (
          <div className="relative max-w-4xl max-h-[500px] w-full aspect-[16/9] shadow-2xl rounded-lg overflow-hidden border border-zinc-800 bg-black/90">
            {/* Visual poster matching play state */}
            <img
              src={movie.bannerUrl}
              alt={movie.title}
              className={`w-full h-full object-cover transition-all duration-500 ${isPlaying ? "opacity-100 scale-100" : "opacity-80 scale-102 filter grayscale-[10%]"}`}
              referrerPolicy="no-referrer"
            />
            
            {/* Dark vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

            {/* Play pause big visual overlay */}
            {!isPlaying && (
              <div 
                onClick={handlePlayPause}
                className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer hover:bg-black/50 transition-colors"
              >
                <div className="w-20 h-20 bg-black/70 border border-zinc-700/80 rounded-full flex items-center justify-center scale-95 hover:scale-100 transition duration-150 shadow-2xl">
                  <Play className="w-9 h-9 fill-white text-white ml-2" />
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Bottom overlay player dashboard controls */}
      <footer id="player-dashboard" className="p-6 bg-gradient-to-t from-black/95 via-black/80 to-transparent z-10 relative space-y-4">
        
        {/* Timeline Slider progress row */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-zinc-300 w-12 text-right">{formatTime(currentTime)}</span>
          <div className="flex-1 h-1.5 bg-zinc-800/80 rounded-full overflow-hidden relative group/timeline cursor-pointer">
            <div
              className="absolute top-0 bottom-0 left-0 bg-[#E50914] rounded-full"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <span className="text-xs font-mono text-zinc-400 w-12">{formatTime(totalDuration)}</span>
        </div>

        {/* Dashboard Actions and volume row */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          
          {/* Left Actions: skipping, volume, play */}
          <div className="flex items-center gap-4">
            <button
              onClick={handlePlayPause}
              className="text-white hover:text-zinc-300 transition focus:outline-none"
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-white" />}
            </button>

            <button
              onClick={() => skipTime(-10)}
              className="text-zinc-300 hover:text-white transition focus:outline-none"
              title="Skip backward 10 seconds"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              onClick={() => skipTime(10)}
              className="text-zinc-300 hover:text-white transition focus:outline-none"
              title="Skip forward 10 seconds"
            >
              <RotateCw className="w-5 h-5" />
            </button>

            {/* Interactive Speaker controls */}
            <div className="flex items-center gap-2 group/vol">
              <button
                onClick={toggleMute}
                className="text-zinc-300 hover:text-white transition focus:outline-none"
                title={volume === 0 ? "Unmute" : "Mute"}
              >
                {volume === 0 ? <VolumeX className="w-5 h-5 text-red-500" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-16 accent-[#E50914] bg-zinc-700 h-1 rounded cursor-pointer group-hover/vol:w-24 transition-all duration-200"
                title="Adjust Volume"
              />
            </div>
          </div>

          {/* Right ACTIONS: Speeds, subtitle toggles, viewports */}
          <div className="flex items-center gap-5 relative">
            
            {/* Speed selection dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                className="text-xs font-semibold text-zinc-300 hover:text-white transition border border-zinc-700 rounded px-2 py-0.5 focus:outline-none"
                title="Playback speed"
              >
                Speed: {playbackSpeed}
              </button>
              {showSpeedMenu && (
                <div className="absolute bottom-9 right-0 bg-black border border-zinc-800 w-24 rounded shadow-2xl text-xs py-1">
                  {["0.75x", "1.0x", "1.25x", "1.5x", "2.0x"].map((sp) => (
                    <button
                      key={sp}
                      onClick={() => {
                        setPlaybackSpeed(sp);
                        setShowSpeedMenu(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 hover:bg-zinc-900 transition ${playbackSpeed === sp ? 'text-[#E50914] font-bold bg-zinc-900/30' : 'text-gray-300'}`}
                    >
                      {sp}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button className="text-zinc-300 hover:text-white transition focus:outline-none text-xs border border-zinc-700 rounded px-2 py-0.5" title="Subtitles">
              Subtitles: English
            </button>

            <button className="text-zinc-300 hover:text-white transition focus:outline-none" title="Player Settings">
              <Settings className="w-5 h-5" />
            </button>

            <button className="text-zinc-300 hover:text-white transition focus:outline-none" title="Maximize View">
              <Maximize className="w-5 h-5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
