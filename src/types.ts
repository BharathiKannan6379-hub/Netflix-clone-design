/**
 * Types for the Netflix Cinematic UI
 */

export interface Profile {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface Movie {
  id: string;
  title: string;
  description: string;
  matchScore?: number;
  year?: number;
  maturityRating?: string;
  duration?: string;
  resolution?: string;
  bannerUrl: string;
  posterUrl: string;
  isSeries?: boolean;
  cast?: string[];
  director?: string;
  writers?: string[];
  genres?: string[];
  maturityDescription?: string;
  progress?: number; // percent finished (0 - 100)
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
