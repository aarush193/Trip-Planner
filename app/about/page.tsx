"use client";

import React from "react";
import Link from "next/link";
import { Camera, Globe, Route, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="w-full bg-white text-[#0F172A] py-16">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <section className="text-center max-w-2xl mx-auto space-y-4">
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#0F172A] leading-tight">
            Rescue your saved travel screenshots from your camera roll.
          </h1>
          <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
            TripPlanner turns saved Instagram Reels, TikTok snapshots, and travel notes into a geographically clustered, day-by-day itinerary.
          </p>
          <div className="pt-2 flex justify-center">
            <Link
              href="/planner"
              className="px-6 py-3 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <span>Open Planner</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-[#F4F7F9] border border-slate-200/70 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#3B6E8C] flex items-center justify-center shadow-2xs">
              <Camera className="w-5 h-5" />
            </div>
            <h2 className="font-display font-semibold text-base text-[#0F172A]">
              Gemini Vision AI
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Reads on-screen text, identifies landmark architecture, and classifies restaurants, hotels, and sights.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F4F7F9] border border-slate-200/70 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#3B6E8C] flex items-center justify-center shadow-2xs">
              <Globe className="w-5 h-5" />
            </div>
            <h2 className="font-display font-semibold text-base text-[#0F172A]">
              OpenStreetMap Geocoding
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Enriches extracted places with verified addresses, coordinates, and destination boundary checks.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F4F7F9] border border-slate-200/70 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#3B6E8C] flex items-center justify-center shadow-2xs">
              <Route className="w-5 h-5" />
            </div>
            <h2 className="font-display font-semibold text-base text-[#0F172A]">
              Spatial Day Clustering
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Groups nearby places onto the same day and applies 2-Opt route sequencing to minimize transit time.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
