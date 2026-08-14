"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight } from "lucide-react";
import { useTripContext } from "@/context/TripContext";

const ALL_DESTINATIONS = [
  {
    name: "Paris",
    country: "France",
    label: "Paris, France",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=700&q=80",
    tagline: "Eiffel Tower views, Louvre galleries, and neighborhood cafés.",
    region: "Europe",
  },
  {
    name: "Agra",
    country: "India",
    label: "Agra, India",
    imageUrl: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=700&q=80",
    tagline: "Taj Mahal sunrise, Agra Fort, and Mughal heritage quarters.",
    region: "Asia",
  },
  {
    name: "Tokyo",
    country: "Japan",
    label: "Tokyo, Japan",
    imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=700&q=80",
    tagline: "Shibuya Crossing, historic Senso-ji shrine, and late-night ramen.",
    region: "Asia",
  },
  {
    name: "Rome",
    country: "Italy",
    label: "Rome, Italy",
    imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=700&q=80",
    tagline: "Colosseum shadows, Vatican museums, and evening piazza walks.",
    region: "Europe",
  },
  {
    name: "Bali",
    country: "Indonesia",
    label: "Bali, Indonesia",
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=700&q=80",
    tagline: "Coastal cliffs, terraced rice paddies, and seaside temples.",
    region: "Asia",
  },
  {
    name: "New York",
    country: "USA",
    label: "New York, USA",
    imageUrl: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=700&q=80",
    tagline: "Central Park loops, Midtown landmarks, and downtown dining.",
    region: "North America",
  },
];

export default function DestinationsPage() {
  const { handleSelectDestination } = useTripContext();
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filtered = ALL_DESTINATIONS.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.country.toLowerCase().includes(search.toLowerCase()) ||
      d.label.toLowerCase().includes(search.toLowerCase())
  );

  const handlePlanDestination = (destLabel: string) => {
    handleSelectDestination(destLabel);
    router.push("/planner");
  };

  return (
    <main className="w-full min-h-screen bg-[#F4F7F9] text-[#0F172A] py-10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display font-bold text-3xl text-[#0F172A]">
              Explore Destinations
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Select a city to start a trip in the Planner Studio.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destinations..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 bg-white text-xs font-medium text-[#0F172A] focus:outline-none focus:border-[#3B6E8C]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((dest, idx) => (
            <div
              key={idx}
              onClick={() => handlePlanDestination(dest.label)}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-card hover:shadow-floating transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="h-52 w-full relative overflow-hidden bg-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dest.imageUrl}
                  alt={dest.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
                <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-white/90 text-[#0F172A] text-[10px] font-semibold">
                  {dest.region}
                </span>
                <div className="absolute bottom-4 left-4 text-white">
                  <h2 className="font-display font-bold text-xl leading-tight">{dest.name}</h2>
                  <p className="text-xs text-white/80">{dest.country}</p>
                </div>
              </div>

              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <p className="text-xs text-slate-600 leading-relaxed">{dest.tagline}</p>
                <div className="flex items-center justify-between text-xs font-semibold text-[#3B6E8C]">
                  <span>Plan trip to {dest.name}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
