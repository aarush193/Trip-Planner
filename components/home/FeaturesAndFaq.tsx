"use client";

import React, { useState } from "react";
import {
  Sparkles,
  MapPin,
  Clock,
  SlidersHorizontal,
  ShieldCheck,
  Layers,
  ChevronDown,
} from "lucide-react";

const FEATURES = [
  {
    icon: <Sparkles className="w-4.5 h-4.5 text-[#3B6E8C]" />,
    bg: "bg-[#E6EFF4]",
    title: "AI Vision Extraction",
    description:
      "Recognizes landmarks, cafes, and street text directly from Instagram Reels, TikTok saves, and screenshots.",
  },
  {
    icon: <MapPin className="w-4.5 h-4.5 text-emerald-600" />,
    bg: "bg-emerald-50",
    title: "Boundary-Checked Geocoding",
    description:
      "Enriches places via OpenStreetMap Nominatim while filtering out false matches from unrelated cities.",
  },
  {
    icon: <Clock className="w-4.5 h-4.5 text-amber-600" />,
    bg: "bg-amber-50",
    title: "Smart Slot Balancing",
    description:
      "Distributes sightseeing, culture, activities, and dining naturally across morning, afternoon, and evening.",
  },
  {
    icon: <Layers className="w-4.5 h-4.5 text-purple-600" />,
    bg: "bg-purple-50",
    title: "Spatial Route Optimization",
    description:
      "Clusters nearby stops onto the same day and orders them with 2-Opt sequencing to minimize backtracking.",
  },
  {
    icon: <ShieldCheck className="w-4.5 h-4.5 text-sky-600" />,
    bg: "bg-sky-50",
    title: "Guest & Cloud Sync",
    description:
      "Start planning immediately in local guest mode or sign in with Supabase to back up trips across devices.",
  },
  {
    icon: <SlidersHorizontal className="w-4.5 h-4.5 text-rose-600" />,
    bg: "bg-rose-50",
    title: "Seamless Manual Editing",
    description:
      "Adjust trip duration, add custom stops, reorder within slots, or move any place between days in one click.",
  },
];

const FAQS = [
  {
    q: "How does screenshot-to-itinerary parsing work?",
    a: "Upload any travel screenshot or reel capture in the Planner. Gemini Vision identifies landmarks, restaurants, hotels, and visible captions, then Nominatim enriches coordinates so our engine can group nearby stops by day.",
  },
  {
    q: "What if I only have one or two screenshots for a multi-day trip?",
    a: "If your extracted place list is sparse for your selected trip length, TripPlanner automatically discovers nearby real-world attractions in your target city to fill out a balanced schedule.",
  },
  {
    q: "Can I use TripPlanner without creating an account?",
    a: "Yes. All trips, uploaded places, and custom schedules are saved automatically in your browser's local storage. Creating an account lets you sync and access them from any device via Supabase.",
  },
  {
    q: "Can I edit or customize the generated itinerary?",
    a: "Every generated schedule is fully editable. You can add custom spots, reorder places up or down inside a time slot, move activities across days, or change the trip duration anytime.",
  },
  {
    q: "Can I also plan with text instead of screenshots?",
    a: "Yes. Switch to the AI Trip Prompt tab in the Planner and describe your destination, trip length, and interests in plain English—the engine extracts structured spots and builds your schedule.",
  },
];

export function FeaturesAndFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* Why TripPlanner Grid */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="text-center max-w-lg mx-auto space-y-2">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F172A]">
            Why TripPlanner?
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Built to turn scattered travel saves into an organized route you can actually follow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-3 shadow-2xs hover:shadow-card transition-shadow"
            >
              <div className={`w-10 h-10 rounded-xl ${feat.bg} flex items-center justify-center`}>
                {feat.icon}
              </div>
              <h3 className="font-display font-semibold text-base text-[#0F172A]">
                {feat.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Split FAQ Accordion */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-2">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F172A] leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
              Everything you need to know about screenshot parsing, route clustering, and saving trips.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display font-semibold text-sm text-[#0F172A]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#3B6E8C]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pt-2.5 text-xs sm:text-sm text-slate-500 leading-relaxed pr-6 animate-fade-in">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
