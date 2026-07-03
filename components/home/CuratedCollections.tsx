"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTripContext } from "@/context/TripContext";

const COLLECTIONS = [
  {
    subtitle: "SUN & SHORELINE",
    title: "Coastal Escapes",
    destination: "Bali, Indonesia",
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=80",
  },
  {
    subtitle: "ARCHITECTURE & HISTORY",
    title: "Heritage Walks",
    destination: "Rome, Italy",
    imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=900&q=80",
  },
  {
    subtitle: "CAFES & MARKETS",
    title: "Culinary Trails",
    destination: "Paris, France",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900&q=80",
  },
  {
    subtitle: "NEON & SHRINES",
    title: "Urban Discovery",
    destination: "Tokyo, Japan",
    imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&q=80",
  },
];

export function CuratedCollections() {
  const router = useRouter();
  const { handleSelectDestination } = useTripContext();

  const handleOpenCollection = (destination: string) => {
    handleSelectDestination(destination);
    router.push("/planner");
  };

  return (
    <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="space-y-2 max-w-md">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F172A]">
          Curated Trip Collections
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
          Every route template combines landmark sightseeing, neighborhood dining, and balanced travel pacing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {COLLECTIONS.map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleOpenCollection(item.destination)}
            className="group relative h-72 sm:h-80 rounded-[24px] overflow-hidden text-left shadow-card cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imageUrl}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white space-y-1">
              <span className="text-[10px] font-semibold tracking-wider text-white/80 block">
                {item.subtitle}
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl">{item.title}</h3>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-center pt-2">
        <Link
          href="/destinations"
          className="px-6 py-2.5 rounded-full border border-slate-200 bg-white hover:bg-[#F4F7F9] text-xs font-semibold text-[#0F172A] transition-colors shadow-2xs"
        >
          Explore more
        </Link>
      </div>
    </section>
  );
}
