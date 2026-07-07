"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Compass, RefreshCw, Sparkles, Send } from "lucide-react";

const PREVIEW_ITEMS = [
  {
    title: "Taj Mahal Sunrise",
    meta: "Morning · Sightseeing · 0.0 km",
    imageUrl: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=240&q=80",
  },
  {
    title: "Agra Fort Heritage Walk",
    meta: "Afternoon · Culture · 2.4 km",
    imageUrl: "https://images.unsplash.com/photo-1548013146-72479768bada?w=240&q=80",
  },
  {
    title: "Mehtab Bagh River View",
    meta: "Evening · Scenic · 4.1 km",
    imageUrl: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=240&q=80",
  },
];

export function ItineraryShowcase() {
  const router = useRouter();
  const [quickPrompt, setQuickPrompt] = useState("");

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickPrompt.trim();
    if (!q) {
      router.push("/planner?mode=ai");
      return;
    }
    router.push(`/planner?mode=ai&prompt=${encodeURIComponent(q)}`);
  };

  return (
    <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Feature Explanation */}
        <div className="lg:col-span-6 space-y-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0F172A] leading-tight">
            A Travel Planner That Actually Reads Your Camera Roll
          </h2>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#E6EFF4] text-[#3B6E8C] flex items-center justify-center shrink-0">
                <Camera className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-semibold text-base text-[#0F172A]">
                  Screenshot Vision Extraction
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md">
                  Upload saved reels, photos, or maps and extract place titles, categories, and city hints automatically.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-semibold text-base text-[#0F172A]">
                  Geographic Day Clustering
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md">
                  K-Means clustering and 2-Opt route sequencing group nearby attractions into minimal-transit days.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-semibold text-base text-[#0F172A]">
                  Live Slot &amp; Duration Controls
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md">
                  Reorder stops, move places across morning, afternoon, and evening slots, or adjust trip days anytime.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Itinerary AI Mockup Card */}
        <div className="lg:col-span-6">
          <div className="rounded-[28px] bg-gradient-to-br from-[#DCEBF2] via-[#EBF4F8] to-[#F4F7F9] p-6 sm:p-8 border border-slate-200/70 shadow-card space-y-4">
            {/* Mockup Top Bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3B6E8C]" />
                <span className="font-display font-semibold text-sm text-[#0F172A]">
                  Itinerary AI
                </span>
              </div>
              <span className="text-[11px] font-medium text-slate-500 bg-white/80 px-2.5 py-1 rounded-full">
                Day 1 · Agra
              </span>
            </div>

            {/* Mockup Timeline Cards */}
            <div className="space-y-3">
              {PREVIEW_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-xs flex items-center justify-between gap-4"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="font-display font-semibold text-sm text-[#0F172A] truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-slate-500 font-medium">{item.meta}</p>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-20 h-14 rounded-xl object-cover shrink-0"
                  />
                </div>
              ))}
            </div>

            {/* Interactive Prompt Jump-In */}
            <form
              onSubmit={handleQuickSubmit}
              className="flex items-center gap-2 bg-white rounded-full p-1.5 pl-4 border border-slate-200/80 shadow-xs"
            >
              <Sparkles className="w-4 h-4 text-[#3B6E8C] shrink-0" />
              <input
                type="text"
                value={quickPrompt}
                onChange={(e) => setQuickPrompt(e.target.value)}
                placeholder="Try: 3 days in Kyoto with temples & street food"
                className="flex-1 text-xs text-[#0F172A] placeholder:text-slate-400 bg-transparent focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Open in planner"
                className="w-8 h-8 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
