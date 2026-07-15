"use client";

import React from "react";
import { HeroLauncher } from "@/components/home/HeroLauncher";
import { CuratedCollections } from "@/components/home/CuratedCollections";
import { ItineraryShowcase } from "@/components/home/ItineraryShowcase";
import { TrendingDestinations } from "@/components/home/TrendingDestinations";
import { FeaturesAndFaq } from "@/components/home/FeaturesAndFaq";

export default function HomePage() {
  return (
    <main className="w-full bg-white text-[#0F172A]">
      <HeroLauncher />
      <CuratedCollections />
      <ItineraryShowcase />
      <TrendingDestinations />
      <FeaturesAndFaq />
    </main>
  );
}
