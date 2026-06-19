"use client";

import React from "react";
import Link from "next/link";
import { X, Cloud, Bookmark, ShieldCheck } from "lucide-react";

interface AuthGateModalProps {
  isOpen: boolean;
  onClose: () => void;
  reason: "save_trip" | "my_trips" | null;
  tripDestination?: string;
}

export function AuthGateModal({
  isOpen,
  onClose,
  reason = "save_trip",
  tripDestination = "your trip",
}: AuthGateModalProps) {
  if (!isOpen) return null;

  const isSaveReason = reason === "save_trip";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-floating p-7 sm:p-8 space-y-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#E6EFF4] text-[#3B6E8C] flex items-center justify-center mx-auto">
            {isSaveReason ? <Cloud className="w-6 h-6" /> : <Bookmark className="w-6 h-6" />}
          </div>

          <div className="space-y-1.5">
            <h2 className="font-display font-bold text-xl text-[#0F172A]">
              {isSaveReason ? `Save ${tripDestination} to cloud` : "Access your saved trips"}
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
              {isSaveReason
                ? "Sign in or create a free account to sync your itinerary across devices."
                : "Sign in to view, edit, and manage all your cloud-saved itineraries."}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#F4F7F9] border border-slate-200/70 space-y-2.5 text-xs text-slate-700 font-medium">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#3B6E8C] shrink-0" />
            <span>Automatic cloud backup &amp; sync</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#3B6E8C] shrink-0" />
            <span>Edit schedules, days &amp; time slots anytime</span>
          </div>
        </div>

        <div className="space-y-2.5">
          <Link
            href="/login"
            onClick={onClose}
            className="w-full py-3 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white font-semibold text-xs flex items-center justify-center transition-colors shadow-xs"
          >
            Sign in or create account
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium text-xs transition-colors"
          >
            Continue as guest
          </button>
        </div>
      </div>
    </div>
  );
}
