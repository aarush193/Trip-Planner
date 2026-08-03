"use client";

import React, { useState } from "react";
import { MapPin, Trash2, Edit3, RefreshCw, Sparkles, ChevronRight, Info } from "lucide-react";
import { ExtractedPlace } from "@/lib/vision";
import { CATEGORY_CONFIG } from "./categoryConfig";

interface PlacesArchiveProps {
  destination: string;
  places: ExtractedPlace[];
  hasScreenshots: boolean;
  isProcessing: boolean;
  formError: string | null;
  onUpdatePlace: (id: string, updates: Partial<ExtractedPlace>) => void;
  onDeletePlace: (id: string) => void;
  onClearPlaces: () => void;
  onGenerateItinerary: () => void;
}

export function PlacesArchive({
  destination,
  places,
  hasScreenshots,
  isProcessing,
  formError,
  onUpdatePlace,
  onDeletePlace,
  onClearPlaces,
  onGenerateItinerary,
}: PlacesArchiveProps) {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display font-bold text-xl text-[#0F172A]">
            3. Collected Places ({places.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Review or edit extracted stops for {destination || "your trip"} before building your schedule
          </p>
        </div>

        {places.length > 0 && (
          <button
            type="button"
            onClick={onClearPlaces}
            className="px-3.5 py-1.5 rounded-full border border-slate-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-xs font-medium text-slate-600 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear places</span>
          </button>
        )}
      </div>

      {formError && (
        <div className="p-3.5 rounded-2xl bg-[#E6EFF4] border border-[#3B6E8C]/25 text-[#0F172A] text-xs font-medium flex items-center gap-2.5 animate-fade-in">
          <Info className="w-4 h-4 text-[#3B6E8C] shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      {places.length === 0 ? (
        <div className="py-10 text-center space-y-2 border border-dashed border-slate-200 rounded-2xl bg-[#F4F7F9]/50 px-4">
          <MapPin className="w-6 h-6 text-[#3B6E8C] mx-auto" />
          <p className="text-sm font-semibold text-[#0F172A]">
            {hasScreenshots
              ? "No travel places were detected in the uploaded image"
              : "No places added yet"}
          </p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {hasScreenshots
              ? "Try a screenshot showing a landmark, restaurant, hotel, or trip caption."
              : "Upload screenshots, run a sample, or describe your trip above to populate stops."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {places.map((place) => {
            const cat = CATEGORY_CONFIG[place.category] || CATEGORY_CONFIG.sightseeing;
            const isEditing = editingId === place.id;

            return (
              <div
                key={place.id}
                className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 transition-colors flex flex-col justify-between gap-3"
              >
                {isEditing ? (
                  <div className="space-y-2.5">
                    <input
                      type="text"
                      value={place.title}
                      onChange={(e) => onUpdatePlace(place.id, { title: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#0F172A] focus:outline-none focus:border-[#3B6E8C]"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={place.notes || ""}
                        placeholder="Notes"
                        onChange={(e) => onUpdatePlace(place.id, { notes: e.target.value })}
                        className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-[#3B6E8C]"
                      />
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#3B6E8C] text-white text-xs font-semibold"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1.5 min-w-0">
                        <h3 className="font-display font-semibold text-sm text-[#0F172A] leading-snug">
                          {place.title}
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${cat.badgeClass}`}
                        >
                          {cat.icon}
                          <span>{cat.label}</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingId(place.id)}
                          aria-label="Edit place"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-[#0F172A] hover:bg-slate-100 transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeletePlace(place.id)}
                          aria-label="Delete place"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {place.notes && (
                      <p className="text-xs text-slate-600 leading-relaxed">{place.notes}</p>
                    )}

                    {place.enrichmentStatus === "pending" && (
                      <p className="text-[11px] text-amber-700 flex items-center gap-1 font-medium">
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        Geocoding location...
                      </p>
                    )}

                    {(place.city || place.address || place.locationHint) && (
                      <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-500 truncate">
                        <MapPin className="w-3 h-3 text-[#3B6E8C] shrink-0" />
                        <span className="truncate">
                          {place.address || place.city || place.locationHint}
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="pt-2">
        <button
          type="button"
          disabled={isProcessing}
          onClick={onGenerateItinerary}
          className="w-full py-3.5 px-6 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] disabled:opacity-50 text-white font-display font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>
            {isProcessing
              ? "Building itinerary..."
              : `Generate Day-by-Day Itinerary (${places.length} places)`}
          </span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
