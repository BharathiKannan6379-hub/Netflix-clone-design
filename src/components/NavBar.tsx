import React, { useState, useEffect, useRef } from "react";
import { Search, Bell, X, LogOut, RefreshCw } from "lucide-react";
import { Profile } from "../types";

interface NavBarProps {
  currentProfile: Profile;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onSearchChange: (query: string) => void;
  searchQuery: string;
  onSignOut: () => void;
  onSwitchProfile: () => void;
}

export const NavBar: React.FC<NavBarProps> = ({
  currentProfile,
  activeTab,
  onTabChange,
  onSearchChange,
  searchQuery,
  onSignOut,
  onSwitchProfile,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Monitor Scroll for elegant header background darkening
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Autofocus search input when toggled
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const toggleSearch = () => {
    if (isSearchOpen) {
      setIsSearchOpen(false);
      onSearchChange("");
    } else {
      setIsSearchOpen(true);
    }
  };

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "tvshows", label: "TV Shows" },
    { id: "movies", label: "Movies" },
    { id: "newpopular", label: "New & Popular" },
    { id: "mylist", label: "My List" },
  ];

  return (
    <nav
      id="navbar-root"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 px-6 md:px-16 py-3.5 flex items-center justify-between ${
        isScrolled ? "bg-[#141414] shadow-md border-b border-zinc-800/20" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      {/* Left side links */}
      <div className="flex items-center gap-6 md:gap-11">
        <span
          onClick={() => onTabChange("home")}
          className="text-[#E50914] font-black text-xl md:text-3xl tracking-tighter uppercase select-none cursor-pointer"
        >
          NETFLIX
        </span>

        {/* Categories on desktop view */}
        <ul className="hidden lg:flex items-center gap-5 text-sm font-normal text-gray-300">
          {navLinks.map((link) => (
            <li
              key={link.id}
              onClick={() => onTabChange(link.id)}
              className={`cursor-pointer transition hover:text-gray-400 ${
                activeTab === link.id ? "text-white font-semibold cursor-default" : ""
              }`}
            >
              {link.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Right side options */}
      <div className="flex items-center gap-4 sm:gap-6 relative">
        {/* Interactive Expandable Search Bar */}
        <div className="flex items-center relative py-1">
          <div
            className={`flex items-center bg-black/90 border border-white/40 rounded px-2.5 py-1 transition-all duration-300 overflow-hidden ${
              isSearchOpen ? "w-44 sm:w-64 opacity-100" : "w-0 border-transparent opacity-0 pointer-events-none"
            }`}
          >
            <Search className="w-4 h-4 text-gray-400 shrink-0 mr-2" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Titles, people, genres..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="bg-transparent text-white placeholder-gray-500 text-sm focus:outline-none w-full"
            />
            {searchQuery && (
              <X
                onClick={() => onSearchChange("")}
                className="w-4 h-4 text-gray-400 cursor-pointer shrink-0 hover:text-white"
              />
            )}
          </div>
          {!isSearchOpen && (
            <button
              onClick={toggleSearch}
              className="text-white hover:text-gray-300 transition focus:outline-none"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>
          )}
          {isSearchOpen && (
            <button
              onClick={toggleSearch}
              className="text-white hover:text-gray-300 transition ml-2 focus:outline-none"
              title="Close Search"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Simple Kids toggle button */}
        <span className="hidden sm:inline-block text-xs uppercase tracking-wider font-semibold hover:text-gray-300 cursor-pointer">
          Kids
        </span>

        {/* Bell dropdown trigger */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="text-white hover:text-gray-300 transition relative focus:outline-none"
            title="Notifications"
          >
            <Bell className="w-5 h-5 lg:w-5.5 lg:h-5.5" />
            {/* Red dot badge */}
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-600 rounded-full" />
          </button>

          {/* Notifications Dropdown Cards */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-72 bg-black/95 border border-zinc-800 text-sm text-gray-200 shadow-2xl rounded overflow-hidden">
              <div className="p-3 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/40">
                <span className="font-semibold text-white">New Notifications</span>
                <span className="text-[10px] text-gray-400 font-medium">3 items</span>
              </div>
              <ul className="divide-y divide-zinc-900">
                <li className="p-3 hover:bg-zinc-900/80 transition cursor-pointer flex gap-3">
                  <span className="w-2.5 h-2.5 bg-[#E50914] rounded-full mt-1.5 shrink-0" />
                  <div>
                    <p className="font-medium text-white">Trending Now</p>
                    <p className="text-xs text-gray-400 mt-0.5">Midnight Protocol is now streamable on your plan.</p>
                  </div>
                </li>
                <li className="p-3 hover:bg-zinc-900/80 transition cursor-pointer flex gap-3">
                  <span className="w-2.5 h-2.5 bg-[#E50914] rounded-full mt-1.5 shrink-0" />
                  <div>
                    <p className="font-medium text-white">Top Series Release</p>
                    <p className="text-xs text-gray-400 mt-0.5">Shadowfall Chronicles Season 1 is gaining massive views.</p>
                  </div>
                </li>
                <li className="p-3 hover:bg-zinc-900/80 transition cursor-pointer flex gap-3">
                  <span className="w-2.5 h-2.5 bg-gray-500 rounded-full mt-1.5 shrink-0" />
                  <div>
                    <p className="font-medium text-gray-300">My List update</p>
                    <p className="text-xs text-gray-400 mt-0.5">Express Winter bullet-train series added with high match scores.</p>
                  </div>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Profile Avatar custom selector dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-1.5 focus:outline-none select-none"
            title="Profile Menu"
          >
            <div className="w-8 h-8 rounded overflow-hidden bg-zinc-800 border border-zinc-700 hover:border-white transition-all">
              <img
                src={currentProfile.avatarUrl}
                alt={currentProfile.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="border-t-[4px] border-t-white border-x-[4px] border-x-transparent" />
          </button>

          {/* Account/Profile Settings Overlay */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-52 bg-black/95 border border-zinc-800 text-sm shadow-2xl rounded overflow-hidden">
              <div className="p-3 border-b border-zinc-800 flex items-center gap-2">
                <div className="w-7 h-7 rounded overflow-hidden bg-zinc-800 shrink-0">
                  <img src={currentProfile.avatarUrl} alt={currentProfile.name} className="w-full h-full object-cover" referrerPolicy="no-referrer"/>
                </div>
                <span className="font-medium text-white truncate text-xs">Watching as {currentProfile.name}</span>
              </div>
              <div id="p-menu-links" className="py-1">
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    onSwitchProfile();
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-zinc-900 transition flex items-center gap-2 text-xs text-gray-300 hover:text-white"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Switch Profiles
                </button>
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    onSignOut();
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-zinc-900 transition flex items-center gap-2 text-xs text-red-400 hover:text-red-300"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out of Netflix
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
