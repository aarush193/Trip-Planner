"use client";

import React from "react";
import { Clock, MapPin, Plus, Hotel, X, ChevronUp, ChevronDown, Route } from "lucide-react";
import { ExtractedPlace } from "@/lib/vision";
import { TripSchedule } from "@/lib/itineraryEngine";
import { CATEGORY_CONFIG } from "./categoryConfig";

interface ItineraryBoardProps {
  destination: string;
  startDate: string;
  endDate: string;
  tripDaysCount: number;
  totalPlaces: number;
  activeDay: number;
  setActiveDay: (day: number) => void;
  dailySchedule: TripSchedule;
  onUpdateDuration: (days: number) => void;
  onOpenAddModal: () => void;
  onCloseView: () => void;
  onMovePlace: (
    fromDay: number,
    fromSlot: "morning" | "afternoon" | "evening",
    toDay: number,
    toSlot: "morning" | "afternoon" | "evening",
    placeId: string
  ) => void;
  onRemovePlace: (day: number, slot: "morning" | "afternoon" | "evening", placeId: string) => void;
  onReorderPlace: (
    day: number,
    slot: "morning" | "afternoon" | "evening",
    fromIndex: number,
    toIndex: number
  ) => void;
}

export function ItineraryBoard({
  destination,
  startDate,
  endDate,
  tripDaysCount,
  totalPlaces,
  activeDay,
  setActiveDay,
  dailySchedule,
  onUpdateDuration,
  onOpenAddModal,
  onCloseView,
  onMovePlace,
  onRemovePlace,
  onReorderPlace,
}: ItineraryBoardProps) {
  const clampedActiveDay = Math.min(activeDay, Math.max(1, tripDaysCount));
  const currentDay = dailySchedule[clampedActiveDay] ||
    dailySchedule[1] || {
      dayNumber: 1,
      morning: [],
      afternoon: [],
      evening: [],
      accommodations: [],
      totalDistanceKm: 0,
      totalTravelMinutes: 0,
    };

  const renderSlot = (
    placesList: ExtractedPlace[],
    slotName: "morning" | "afternoon" | "evening",
    title: string,
    timeWindow: string
  ) => (
    <div className="rounded-2xl bg-white/90 border border-slate-200/80 p-4 space-y-3 flex flex-col">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h4 className="font-display font-semibold text-sm text-[#0F172A]">{title}</h4>
          <p className="text-[11px] text-slate-400">{timeWindow}</p>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-[#F4F7F9] text-slate-600 text-[11px] font-semibold">
          {placesList.length}
        </span>
      </div>

      {placesList.length === 0 ? (
        <div className="py-8 text-center border border-dashed border-slate-200 rounded-xl bg-[#F4F7F9]/40 space-y-1">
          <Clock className="w-4 h-4 text-slate-400 mx-auto" />
          <p className="text-xs font-medium text-slate-500">No stops in {slotName}</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {placesList.map((place, idx) => {
            const cat = CATEGORY_CONFIG[place.category] || CATEGORY_CONFIG.sightseeing;
            return (
              <div
                key={place.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display font-semibold text-sm text-[#0F172A] leading-snug">
                    {place.title}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    {idx > 0 && (
                      <button
                        type="button"
                        title="Move up"
                        onClick={() => onReorderPlace(clampedActiveDay, slotName, idx, idx - 1)}
                        className="w-6 h-6 rounded-md hover:bg-slate-100 text-slate-500 flex items-center justify-center"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {idx < placesList.length - 1 && (
                      <button
                        type="button"
                        title="Move down"
                        onClick={() => onReorderPlace(clampedActiveDay, slotName, idx, idx + 1)}
                        className="w-6 h-6 rounded-md hover:bg-slate-100 text-slate-500 flex items-center justify-center"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      title="Remove from day"
                      onClick={() => onRemovePlace(clampedActiveDay, slotName, place.id)}
                      className="w-6 h-6 rounded-md hover:bg-rose-50 text-slate-400 hover:text-rose-600 flex items-center justify-center"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${cat.badgeClass}`}
                  >
                    {cat.icon}
                    <span>{cat.label}</span>
                  </span>
                  {(place.city || place.locationHint) && (
                    <span className="text-[11px] text-slate-500 flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-[#3B6E8C] shrink-0" />
                      <span className="truncate">{place.city || place.locationHint}</span>
                    </span>
                  )}
                </div>

                {place.notes && (
                  <p className="text-[11px] text-slate-600 bg-[#F4F7F9] px-2.5 py-1.5 rounded-lg">
                    {place.notes}
                  </p>
                )}

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-400 font-medium">Move to</span>
                  <select
                    defaultValue=""
                    onChange={(e) => {
                      if (!e.target.value) return;
                      const [tDayStr, tSlotStr] = e.target.value.split(":");
                      onMovePlace(
                        clampedActiveDay,
                        slotName,
                        parseInt(tDayStr, 10),
                        tSlotStr as "morning" | "afternoon" | "evening",
                        place.id
                      );
                      e.target.value = "";
                    }}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 bg-[#F4F7F9] text-[11px] font-medium text-[#0F172A] focus:outline-none focus:border-[#3B6E8C]"
                  >
                    <option value="" disabled>
                      Select day / slot...
                    </option>
                    {Array.from({ length: Math.max(1, tripDaysCount) }, (_, i) => i + 1).map(
                      (d) => (
                        <React.Fragment key={d}>
                          <option value={`${d}:morning`}>Day {d} · Morning</option>
                          <option value={`${d}:afternoon`}>Day {d} · Afternoon</option>
                          <option value={`${d}:evening`}>Day {d} · Evening</option>
                        </React.Fragment>
                      )
                    )}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <section
      id="itinerary-output"
      className="rounded-3xl bg-gradient-to-br from-[#DCEBF2]/70 via-[#EBF4F8] to-[#F4F7F9] border border-slate-200/80 p-6 sm:p-8 shadow-card space-y-6 animate-fade-in"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#3B6E8C]">
            <span className="w-2 h-2 rounded-full bg-[#3B6E8C]" />
            Itinerary AI
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F172A]">
            {destination || "Trip"} Schedule
          </h2>
          <p className="text-xs text-slate-600">
            {startDate} to {endDate} · {tripDaysCount} {tripDaysCount === 1 ? "day" : "days"} ·{" "}
            {totalPlaces} stops
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Duration Stepper */}
          <div className="inline-flex items-center bg-white rounded-full border border-slate-200 overflow-hidden shadow-2xs">
            <button
              type="button"
              disabled={tripDaysCount <= 1}
              onClick={() => {
                const next = Math.max(1, tripDaysCount - 1);
                if (activeDay > next) setActiveDay(next);
                onUpdateDuration(next);
              }}
              className="px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 disabled:opacity-30"
            >
              -
            </button>
            <span className="px-3 py-1.5 text-xs font-semibold text-[#0F172A] border-x border-slate-100">
              {tripDaysCount} {tripDaysCount === 1 ? "Day" : "Days"}
            </span>
            <button
              type="button"
              onClick={() => onUpdateDuration(tripDaysCount + 1)}
              className="px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenAddModal}
            className="px-4 py-2 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add place</span>
          </button>

          <button
            type="button"
            onClick={onCloseView}
            className="px-4 py-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
          >
            Hide schedule
          </button>
        </div>
      </div>

      {/* Day Tabs & Distance Pill */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {Array.from({ length: Math.max(1, tripDaysCount) }, (_, i) => i + 1).map((dayNum) => (
            <button
              key={dayNum}
              type="button"
              onClick={() => setActiveDay(dayNum)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors shrink-0 cursor-pointer ${
                clampedActiveDay === dayNum
                  ? "bg-[#0F172A] text-white shadow-xs"
                  : "bg-white text-slate-600 border border-slate-200 hover:text-[#0F172A]"
              }`}
            >
              Day {dayNum}
            </button>
          ))}
        </div>

        {typeof currentDay.totalDistanceKm === "number" && currentDay.totalDistanceKm > 0 && (
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-xs font-semibold text-[#0F172A] border border-slate-200/80">
            <Route className="w-3.5 h-3.5 text-[#3B6E8C]" />~{currentDay.totalDistanceKm} km (
            {currentDay.totalTravelMinutes} min transit)
          </span>
        )}
      </div>

      {/* Accommodation Anchor */}
      {currentDay.accommodations && currentDay.accommodations.length > 0 && (
        <div className="px-4 py-3 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#0F172A]">
            <Hotel className="w-4 h-4 text-[#3B6E8C] shrink-0" />
            <span>
              Stay anchor:{" "}
              <strong>{currentDay.accommodations.map((a) => a.title).join(", ")}</strong>
            </span>
          </div>
          <span className="text-[11px] font-medium text-slate-500">Base</span>
        </div>
      )}

      {/* 3 Time-Slot Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {renderSlot(currentDay.morning, "morning", "Morning", "9:00 AM – 12:00 PM")}
        {renderSlot(currentDay.afternoon, "afternoon", "Afternoon", "1:00 PM – 5:00 PM")}
        {renderSlot(currentDay.evening, "evening", "Evening", "6:00 PM – 10:00 PM")}
      </div>
    </section>
  );
}
