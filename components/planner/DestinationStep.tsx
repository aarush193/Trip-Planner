"use client";

import React, { useState, useMemo } from "react";
import { MapPin, Calendar, Search, Plus, RefreshCw, ChevronDown, Sparkles } from "lucide-react";
import { DESTINATION_CARDS } from "./categoryConfig";
import { TripContext } from "@/context/TripContext";

interface DestinationStepProps {
  trips: TripContext[];
  activeTripId: string;
  destination: string;
  startDate: string;
  endDate: string;
  tripDaysCount: number;
  extractedCount: number;
  isProcessing: boolean;
  onSelectTrip: (id: string) => void;
  onCreateNewTrip: () => void;
  onSelectDestination: (label: string) => void;
  onUpdateTrip: (updates: Partial<TripContext>) => void;
  onResetTrip: () => void;
  onRunSample: (sample: {
    name: string;
    previewUrl: string;
    label: string;
    defaultDestination: string;
  }) => void;
  onClearError: () => void;
}

export function DestinationStep({
  trips,
  activeTripId,
  destination,
  startDate,
  endDate,
  tripDaysCount,
  extractedCount,
  isProcessing,
  onSelectTrip,
  onCreateNewTrip,
  onSelectDestination,
  onUpdateTrip,
  onResetTrip,
  onRunSample,
  onClearError,
}: DestinationStepProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredCards = useMemo(() => {
    if (!destination.trim()) return DESTINATION_CARDS;
    const q = destination.toLowerCase();
    const matches = DESTINATION_CARDS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.label.toLowerCase().includes(q)
    );
    return matches.length > 0 ? matches : DESTINATION_CARDS;
  }, [destination]);

  const activeCard = useMemo(() => {
    const norm = destination.toLowerCase().trim();
    if (!norm) return undefined;
    return (
      DESTINATION_CARDS.find(
        (c) =>
          norm === c.label.toLowerCase().trim() ||
          norm.includes(c.name.toLowerCase()) ||
          c.label.toLowerCase().includes(norm)
      ) ||
      (norm.includes("york") || norm.includes("nyc")
        ? DESTINATION_CARDS.find((c) => c.name === "New York")
        : undefined)
    );
  }, [destination]);

  const targetLabel = activeCard ? activeCard.label : destination || "Paris, France";
  const targetName = activeCard ? activeCard.name : destination || "Paris";
  const sampleName = activeCard?.sampleName || "paris_sample.jpg";
  const sampleUrl = activeCard?.sampleFile || "/samples/paris_sample.jpg";
  const sampleLabel = activeCard?.sampleLabel || "Paris Saved Reels";

  return (
    <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display font-bold text-xl text-[#0F172A]">
            1. Destination &amp; Dates
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Choose a destination or switch between your saved trips
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tripDaysCount > 0 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E6EFF4] text-[#0F172A] text-xs font-semibold">
              <Calendar className="w-3.5 h-3.5 text-[#3B6E8C]" />
              {tripDaysCount} {tripDaysCount === 1 ? "day" : "days"}
            </span>
          )}

          {trips.length > 1 && (
            <div className="relative">
              <select
                value={activeTripId}
                onChange={(e) => {
                  if (e.target.value === "__NEW__") {
                    onCreateNewTrip();
                  } else {
                    onSelectTrip(e.target.value);
                    onClearError();
                  }
                }}
                className="pl-3.5 pr-8 py-1.5 rounded-full text-xs font-semibold bg-[#F4F7F9] text-[#0F172A] border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#3B6E8C]/30 appearance-none cursor-pointer"
              >
                {trips.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.destination.trim() || `Draft #${t.id.slice(-4)}`} ({t.extractedPlaces.length})
                  </option>
                ))}
                <option value="__NEW__">+ New trip</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 top-2 pointer-events-none" />
            </div>
          )}

          <button
            type="button"
            onClick={onCreateNewTrip}
            className="px-3.5 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-[#F4F7F9] text-xs font-semibold text-[#0F172A] flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#3B6E8C]" />
            <span>New trip</span>
          </button>

          <button
            type="button"
            onClick={onResetTrip}
            title="Reset current trip"
            className="px-3.5 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-xs font-medium text-slate-600 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Search + Dates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 relative">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Destination city or country
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={destination}
              onFocus={() => setIsDropdownOpen(true)}
              onBlur={() => setTimeout(() => setIsDropdownOpen(false), 180)}
              onChange={(e) => {
                onUpdateTrip({ destination: e.target.value });
                setIsDropdownOpen(true);
                onClearError();
              }}
              placeholder="Search city or country (e.g. Paris, Tokyo, Agra)"
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 bg-[#F4F7F9] text-sm font-medium text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#3B6E8C] transition-colors"
            />
          </div>

          {isDropdownOpen && filteredCards.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-2xl shadow-floating z-30 overflow-hidden p-1.5 space-y-0.5 animate-fade-in">
              {filteredCards.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onSelectDestination(item.label);
                    setIsDropdownOpen(false);
                  }}
                  className="w-full px-3.5 py-2 rounded-xl text-left text-xs font-medium text-[#0F172A] hover:bg-[#F4F7F9] flex items-center justify-between transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#3B6E8C]" />
                    {item.label}
                  </span>
                  <span className="text-[11px] text-slate-400">{item.country}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-3">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Start date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => {
              onUpdateTrip({ startDate: e.target.value });
              onClearError();
            }}
            className="w-full px-3.5 py-2.5 rounded-full border border-slate-200 bg-[#F4F7F9] text-sm font-medium text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#3B6E8C] transition-colors"
          />
        </div>

        <div className="lg:col-span-3">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">End date</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => {
              onUpdateTrip({ endDate: e.target.value });
              onClearError();
            }}
            className="w-full px-3.5 py-2.5 rounded-full border border-slate-200 bg-[#F4F7F9] text-sm font-medium text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#3B6E8C] transition-colors"
          />
        </div>
      </div>

      {/* 6 Destination Preset Cards in clean 2/3/6-col grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {DESTINATION_CARDS.map((card, idx) => {
          const isSelected = destination.toLowerCase().trim() === card.label.toLowerCase().trim();
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectDestination(card.label)}
              className={`group relative h-28 rounded-2xl overflow-hidden text-left transition-all cursor-pointer ${
                isSelected
                  ? "ring-2 ring-[#3B6E8C] ring-offset-2"
                  : "border border-slate-200 hover:border-slate-300"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={card.imageUrl}
                alt={card.label}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                <p className="font-display font-semibold text-xs leading-tight">{card.name}</p>
                <p className="text-[10px] text-white/75 truncate">{card.country}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Quick Sample Runner Bar */}
      <div className="p-4 rounded-2xl bg-[#F4F7F9] border border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-slate-600">
          <span className="font-semibold text-[#0F172A]">{targetLabel}</span>
          {extractedCount > 0 ? ` · ${extractedCount} places ready` : " · Try a sample screenshot or add your own below"}
        </div>

        <button
          type="button"
          disabled={isProcessing}
          onClick={() => {
            onSelectDestination(targetLabel);
            onRunSample({
              name: sampleName,
              previewUrl: sampleUrl,
              label: sampleLabel,
              defaultDestination: targetLabel,
            });
          }}
          className="px-4 py-2 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Analyze sample ({targetName})</span>
        </button>
      </div>
    </section>
  );
}
