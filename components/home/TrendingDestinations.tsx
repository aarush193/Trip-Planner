"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useTripContext } from "@/context/TripContext";

const TRENDING = [
  {
    name: "Paris",
    country: "France",
    label: "Paris, France",
    spots: "8 curated spots",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=700&q=80",
  },
  {
    name: "Agra",
    country: "India",
    label: "Agra, India",
    spots: "5 curated spots",
    imageUrl: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=700&q=80",
  },
  {
    name: "Tokyo",
    country: "Japan",
    label: "Tokyo, Japan",
    spots: "9 curated spots",
    imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=700&q=80",
  },
  {
    name: "Rome",
    country: "Italy",
    label: "Rome, Italy",
    spots: "6 curated spots",
    imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=700&q=80",
  },
];

export function TrendingDestinations() {
  const router = useRouter();
  const { handleSelectDestination } = useTripContext();

  const handleSelect = (label: string) => {
    handleSelectDestination(label);
    router.push("/planner");
  };

  return (
    <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="text-center max-w-lg mx-auto space-y-2">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F172A]">
          Trending Destinations
        </h2>
        <p className="text-xs sm:text-sm text-slate-500">
          Pick a city to test sample screenshots or generate an itinerary right away.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TRENDING.map((dest, idx) => (
          <div
            key={idx}
            onClick={() => handleSelect(dest.label)}
            className="group relative h-80 rounded-[24px] overflow-hidden cursor-pointer shadow-card"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={dest.imageUrl}
              alt={dest.label}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
              <div>
                <h3 className="font-display font-bold text-lg leading-tight">{dest.name}</h3>
                <p className="text-[11px] text-white/80 font-medium mt-0.5">{dest.spots}</p>
              </div>
              <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-xs group-hover:bg-white group-hover:text-[#0F172A] flex items-center justify-center transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
