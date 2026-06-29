"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Calendar, Camera, Search, Sparkles, CheckCircle2, Globe, Route, Cloud } from "lucide-react";
import { useTripContext } from "@/context/TripContext";

export function HeroLauncher() {
  const router = useRouter();
  const { handleSelectDestination, updateActiveTrip, activeTrip } = useTripContext();

  const [destInput, setDestInput] = useState(activeTrip.destination || "");
  const [startDate, setStartDate] = useState(activeTrip.startDate || "");
  const [mode, setMode] = useState<"screenshots" | "ai" | "manual">("screenshots");

  const handleLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    if (destInput.trim()) {
      handleSelectDestination(destInput.trim());
    }
    if (startDate) {
      const startObj = new Date(startDate);
      const endObj = new Date(startObj);
      endObj.setDate(startObj.getDate() + 2);
      updateActiveTrip({
        startDate,
        endDate: endObj.toISOString().split("T")[0],
      });
    }
    router.push(`/planner?mode=${mode}`);
  };

  const capabilities = [
    {
      icon: <Sparkles className="w-5 h-5 text-amber-600" />,
      bg: "bg-amber-50",
      value: "Vision AI",
      label: "Screenshot Extraction",
    },
    {
      icon: <Globe className="w-5 h-5 text-sky-600" />,
      bg: "bg-sky-50",
      value: "Global",
      label: "OSM Geocoding",
    },
    {
      icon: <Route className="w-5 h-5 text-orange-600" />,
      bg: "bg-orange-50",
      value: "2-Opt TSP",
      label: "Smart Route Order",
    },
    {
      icon: <Cloud className="w-5 h-5 text-[#3B6E8C]" />,
      bg: "bg-[#E6EFF4]",
      value: "Instant",
      label: "Guest & Cloud Sync",
    },
  ];

  return (
    <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
      {/* Full-bleed Rounded Hero Photography */}
      <div className="relative rounded-[28px] overflow-hidden min-h-[460px] sm:min-h-[520px] flex flex-col items-center justify-center text-center px-6 py-16">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=85"
          alt="Coastal shoreline and turquoise water"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/45 via-slate-900/35 to-slate-900/60" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-4 -mt-6">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/85 backdrop-blur-md text-[11px] font-semibold text-[#0F172A] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#3B6E8C]" />
            <span>AI-Powered Travel Planning</span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[54px] text-white leading-[1.08]">
            Plan Extraordinary Trips With AI In Minutes
          </h1>

          <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto leading-relaxed">
            Drop saved travel screenshots from your camera roll or describe your ideal getaway to build a map-optimized daily itinerary.
          </p>
        </div>
      </div>

      {/* Overlapping Floating Trip Launcher Bar */}
      <div className="relative z-20 max-w-4xl mx-auto -mt-14 px-2 sm:px-4">
        <div className="flex flex-wrap items-center gap-2 mb-2.5 pl-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDE8EF] text-[#9D174D] text-[11px] font-semibold shadow-xs">
            <Sparkles className="w-3 h-3" />
            Screenshot &amp; Prompt Engine
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#166534] text-[11px] font-semibold shadow-xs">
            <CheckCircle2 className="w-3 h-3" />
            Distance-Clustered Schedules
          </span>
        </div>

        <form
          onSubmit={handleLaunch}
          className="bg-white rounded-3xl border border-slate-200/80 shadow-floating p-3 sm:p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
        >
          {/* Destination Input */}
          <div className="md:col-span-4 space-y-1 px-2">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
              <MapPin className="w-3.5 h-3.5 text-[#3B6E8C]" />
              <span>Destination</span>
            </label>
            <input
              type="text"
              value={destInput}
              onChange={(e) => setDestInput(e.target.value)}
              placeholder="Where would you like to go?"
              className="w-full px-3.5 py-2.5 rounded-full bg-[#F4F7F9] text-xs font-medium text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3B6E8C]/30 focus:bg-white transition-all"
            />
          </div>

          {/* Travel Date Input */}
          <div className="md:col-span-4 space-y-1 px-2">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
              <Calendar className="w-3.5 h-3.5 text-[#3B6E8C]" />
              <span>Start Date</span>
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-full bg-[#F4F7F9] text-xs font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#3B6E8C]/30 focus:bg-white transition-all"
            />
          </div>

          {/* Planning Mode Input */}
          <div className="md:col-span-3 space-y-1 px-2">
            <label className="flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
              <Camera className="w-3.5 h-3.5 text-[#3B6E8C]" />
              <span>Start With</span>
            </label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as "screenshots" | "ai" | "manual")}
              className="w-full px-3.5 py-2.5 rounded-full bg-[#F4F7F9] text-xs font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#3B6E8C]/30 focus:bg-white transition-all cursor-pointer"
            >
              <option value="screenshots">Screenshots</option>
              <option value="ai">AI Trip Prompt</option>
              <option value="manual">Manual Spots</option>
            </select>
          </div>

          {/* Search / Go CTA */}
          <div className="md:col-span-1 flex justify-end md:justify-center">
            <button
              type="submit"
              aria-label="Start planning trip"
              className="w-full md:w-12 h-12 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
            >
              <Search className="w-4.5 h-4.5" />
            </button>
          </div>
        </form>
      </div>

      {/* 4-Column Capability Metrics Row */}
      <div className="max-w-4xl mx-auto pt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
        {capabilities.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3.5">
            <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center shrink-0`}>
              {item.icon}
            </div>
            <div>
              <p className="font-display font-bold text-lg text-[#0F172A] leading-tight">
                {item.value}
              </p>
              <p className="text-[11px] font-medium text-slate-500">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
