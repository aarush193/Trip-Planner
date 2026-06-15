"use client";

import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#132A38] text-white">
      {/* Subtle Atmospheric Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80"
          alt=""
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E29] via-[#132A38]/85 to-[#132A38]/75" />
      </div>

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 space-y-14">
        {/* Centered Frosted CTA */}
        <div className="max-w-lg mx-auto rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-8 sm:p-10 text-center space-y-4">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
            Your Next Adventure Starts Here
          </h2>
          <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-sm mx-auto">
            Turn saved camera roll screenshots or trip prompts into a clean, distance-optimized daily plan.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/planner"
              className="px-6 py-2.5 rounded-full bg-white text-[#0F172A] hover:bg-slate-100 text-xs font-semibold transition-colors shadow-sm"
            >
              Start Planning
            </Link>
            <Link
              href="/destinations"
              className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs font-semibold transition-colors"
            >
              Explore Destinations
            </Link>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="pt-10 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          <div className="col-span-2 md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="w-6 h-6 text-white"
                aria-hidden="true"
              >
                <circle cx="16" cy="11" r="6" stroke="currentColor" strokeWidth="2.2" />
                <circle cx="11.5" cy="19.5" r="6" stroke="currentColor" strokeWidth="2.2" />
                <circle cx="20.5" cy="19.5" r="6" stroke="currentColor" strokeWidth="2.2" />
              </svg>
              <span className="font-display font-bold text-base text-white">TripPlanner</span>
            </div>
            <p className="text-slate-300/80 leading-relaxed max-w-xs">
              AI screenshot parsing and route-optimized itinerary studio powered by Gemini Vision and OpenStreetMap.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-white">Product</h4>
            <ul className="space-y-2 text-slate-300/85">
              <li>
                <Link href="/planner" className="hover:text-white transition-colors">
                  Trip Planner
                </Link>
              </li>
              <li>
                <Link href="/trips" className="hover:text-white transition-colors">
                  My Saved Trips
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-white transition-colors">
                  Destinations
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-white">Company</h4>
            <ul className="space-y-2 text-slate-300/85">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Feedback
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-white">Account</h4>
            <ul className="space-y-2 text-slate-300/85">
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  Sign In / Register
                </Link>
              </li>
              <li>
                <Link href="/planner" className="hover:text-white transition-colors">
                  Continue as Guest
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <p>&copy; {new Date().getFullYear()} TripPlanner. All rights reserved.</p>
          <p>Built for effortless travel planning.</p>
        </div>
      </div>
    </footer>
  );
}
