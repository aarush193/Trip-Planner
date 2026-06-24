"use client";

import React, { useState } from "react";
import { X, Plus } from "lucide-react";
import { ExtractedPlace, PlaceCategory } from "@/lib/vision";

interface AddPlaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalDays: number;
  activeDay: number;
  onAddPlace: (
    day: number,
    slot: "morning" | "afternoon" | "evening",
    place: ExtractedPlace
  ) => void;
}

export default function AddPlaceModal({
  isOpen,
  onClose,
  totalDays,
  activeDay,
  onAddPlace,
}: AddPlaceModalProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<PlaceCategory>("sightseeing");
  const [selectedDay, setSelectedDay] = useState(activeDay || 1);
  const [selectedSlot, setSelectedSlot] = useState<"morning" | "afternoon" | "evening">("afternoon");
  const [locationHint, setLocationHint] = useState("");
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newPlace: ExtractedPlace = {
      id: `manual-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      title: title.trim(),
      category,
      locationHint: locationHint.trim() || undefined,
      notes: notes.trim() || undefined,
      confidence: 1.0,
      enrichmentStatus: "pending",
    };

    onAddPlace(selectedDay, selectedSlot, newPlace);

    setTitle("");
    setLocationHint("");
    setNotes("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-fade-in">
      <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-floating p-6 sm:p-8">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#E6EFF4] text-[#3B6E8C] flex items-center justify-center">
              <Plus className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Add place to itinerary
              </h3>
              <p className="text-xs text-slate-500">Insert a stop directly into a day slot</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full hover:bg-slate-100 text-slate-500 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Place name
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Louvre Museum, Time Out Market"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7F9] text-[#0F172A] text-sm focus:outline-none focus:bg-white focus:border-[#3B6E8C] transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PlaceCategory)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7F9] text-[#0F172A] text-sm focus:outline-none focus:bg-white focus:border-[#3B6E8C] transition-colors"
              >
                <option value="sightseeing">Sightseeing</option>
                <option value="culture">Culture &amp; Art</option>
                <option value="food">Food &amp; Dining</option>
                <option value="activity">Activity &amp; Nature</option>
                <option value="shopping">Shopping</option>
                <option value="stay">Hotel / Stay</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Target day
              </label>
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(parseInt(e.target.value, 10))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7F9] text-[#0F172A] text-sm focus:outline-none focus:bg-white focus:border-[#3B6E8C] transition-colors"
              >
                {Array.from({ length: Math.max(1, totalDays) }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={d}>
                    Day {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Time slot
              </label>
              <select
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(e.target.value as "morning" | "afternoon" | "evening")}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7F9] text-[#0F172A] text-sm focus:outline-none focus:bg-white focus:border-[#3B6E8C] transition-colors"
              >
                <option value="morning">Morning</option>
                <option value="afternoon">Afternoon</option>
                <option value="evening">Evening</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Location hint
              </label>
              <input
                type="text"
                value={locationHint}
                onChange={(e) => setLocationHint(e.target.value)}
                placeholder="e.g. Lisbon, Portugal"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7F9] text-[#0F172A] text-sm focus:outline-none focus:bg-white focus:border-[#3B6E8C] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Notes (optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Book tickets ahead, sunset viewpoint"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7F9] text-[#0F172A] text-sm focus:outline-none focus:bg-white focus:border-[#3B6E8C] transition-colors"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-xs transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white font-semibold text-xs shadow-xs transition-colors"
            >
              Add to itinerary
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
