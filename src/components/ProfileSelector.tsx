import React, { useState } from "react";
import { Edit2 } from "lucide-react";
import { Profile } from "../types";
import { PROFILES } from "../data";

interface ProfileSelectorProps {
  onProfileSelect: (profile: Profile) => void;
}

export const ProfileSelector: React.FC<ProfileSelectorProps> = ({ onProfileSelect }) => {
  const [isManaging, setIsManaging] = useState(false);

  return (
    <div id="profile-screen-root" className="min-h-screen bg-[#141414] text-white flex flex-col justify-center items-center py-10 px-4">
      {/* Title */}
      <h1 className="text-3xl sm:text-5xl font-medium tracking-wide mb-10 text-center select-none">
        {isManaging ? "Manage Profiles:" : "Who's watching?"}
      </h1>

      {/* Profile Avatars Grid */}
      <div className="grid grid-cols-2 sm:flex sm:flex-row items-center gap-6 sm:gap-9 max-w-4xl px-4">
        {PROFILES.map((profile) => (
          <div
            id={`profile-card-${profile.id}`}
            key={profile.id}
            onClick={() => onProfileSelect(profile)}
            className="group flex flex-col items-center cursor-pointer relative"
          >
            {/* Avatar Container with glowing border on hover */}
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded bg-zinc-800 overflow-hidden ring-0 group-hover:ring-4 group-hover:ring-white transition-all duration-200 select-none">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                referrerPolicy="no-referrer"
              />
              {/* Manage Overlay Pencil Icon if in manage state */}
              {isManaging && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <Edit2 className="w-8 h-8 text-white stroke-[2.5]" />
                </div>
              )}
            </div>

            {/* Profile Label */}
            <span className="mt-4 text-gray-400 group-hover:text-white text-base sm:text-lg transition duration-150 font-normal">
              {profile.name}
            </span>
          </div>
        ))}
      </div>

      {/* Foot Actions */}
      <div className="mt-16">
        <button
          id="btn-manage-profiles"
          onClick={() => setIsManaging(!isManaging)}
          className="border border-gray-500 font-semibold px-6 py-2 text-sm sm:text-base text-gray-500 hover:text-white hover:border-white transition uppercase tracking-widest bg-transparent active:scale-95 select-none"
        >
          {isManaging ? "Done" : "Manage Profiles"}
        </button>
      </div>
    </div>
  );
};
