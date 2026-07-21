import React from "react";
import {
  Landmark,
  Utensils,
  Compass,
  Hotel,
  Palette,
  ShoppingBag,
} from "lucide-react";
import { PlaceCategory } from "@/lib/vision";

export const CATEGORY_CONFIG: Record<
  PlaceCategory,
  { label: string; icon: React.ReactNode; badgeClass: string }
> = {
  sightseeing: {
    label: "Sightseeing",
    icon: <Landmark className="w-3 h-3 text-[#3B6E8C]" />,
    badgeClass: "bg-[#E6EFF4] text-[#0F172A] border-[#CBD5E1]",
  },
  food: {
    label: "Food & Dining",
    icon: <Utensils className="w-3 h-3 text-amber-700" />,
    badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
  },
  activity: {
    label: "Activity",
    icon: <Compass className="w-3 h-3 text-emerald-700" />,
    badgeClass: "bg-emerald-50 text-emerald-900 border-emerald-200",
  },
  stay: {
    label: "Stay & Hotels",
    icon: <Hotel className="w-3 h-3 text-purple-700" />,
    badgeClass: "bg-purple-50 text-purple-900 border-purple-200",
  },
  culture: {
    label: "Culture & Art",
    icon: <Palette className="w-3 h-3 text-rose-700" />,
    badgeClass: "bg-rose-50 text-rose-900 border-rose-200",
  },
  shopping: {
    label: "Shopping",
    icon: <ShoppingBag className="w-3 h-3 text-slate-700" />,
    badgeClass: "bg-slate-100 text-slate-800 border-slate-200",
  },
};

export const SAMPLE_SCREENSHOTS = [
  {
    name: "paris_sample.jpg",
    previewUrl: "/samples/paris_sample.jpg",
    label: "Paris Saved Reels",
    defaultDestination: "Paris, France",
  },
  {
    name: "agra_sample.jpg",
    previewUrl: "/samples/agra_sample.jpg",
    label: "Taj Mahal & Agra",
    defaultDestination: "Agra, India",
  },
  {
    name: "tokyo_sample.jpg",
    previewUrl: "/samples/tokyo_sample.jpg",
    label: "Tokyo Travel Spots",
    defaultDestination: "Tokyo, Japan",
  },
  {
    name: "rome_sample.jpg",
    previewUrl: "/samples/rome_sample.jpg",
    label: "Rome Colosseum",
    defaultDestination: "Rome, Italy",
  },
  {
    name: "bali_sample.jpg",
    previewUrl: "/samples/bali_sample.jpg",
    label: "Bali Spots",
    defaultDestination: "Bali, Indonesia",
  },
  {
    name: "new_york_sample.jpg",
    previewUrl: "/samples/new_york_sample.jpg",
    label: "New York City",
    defaultDestination: "New York, USA",
  },
];

export const DESTINATION_CARDS = [
  {
    name: "Paris",
    country: "France",
    label: "Paris, France",
    imageUrl: "/samples/paris_sample.jpg",
    sampleFile: "/samples/paris_sample.jpg",
    sampleName: "paris_sample.jpg",
    sampleLabel: "Paris Saved Reels",
    tagline: "Eiffel Tower, Louvre & Cafés",
  },
  {
    name: "Agra",
    country: "India",
    label: "Agra, India",
    imageUrl: "/samples/agra_sample.jpg",
    sampleFile: "/samples/agra_sample.jpg",
    sampleName: "agra_sample.jpg",
    sampleLabel: "Taj Mahal & Agra",
    tagline: "Taj Mahal & Mughal Heritage",
  },
  {
    name: "Tokyo",
    country: "Japan",
    label: "Tokyo, Japan",
    imageUrl: "/samples/tokyo_sample.jpg",
    sampleFile: "/samples/tokyo_sample.jpg",
    sampleName: "tokyo_sample.jpg",
    sampleLabel: "Tokyo Travel Spots",
    tagline: "Shibuya, Temples & Ramen",
  },
  {
    name: "Rome",
    country: "Italy",
    label: "Rome, Italy",
    imageUrl: "/samples/rome_sample.jpg",
    sampleFile: "/samples/rome_sample.jpg",
    sampleName: "rome_sample.jpg",
    sampleLabel: "Rome Colosseum",
    tagline: "Colosseum & Vatican Walks",
  },
  {
    name: "Bali",
    country: "Indonesia",
    label: "Bali, Indonesia",
    imageUrl: "/samples/bali_sample.jpg",
    sampleFile: "/samples/bali_sample.jpg",
    sampleName: "bali_sample.jpg",
    sampleLabel: "Bali Spots",
    tagline: "Beaches & Rice Terraces",
  },
  {
    name: "New York",
    country: "USA",
    label: "New York, USA",
    imageUrl: "/samples/new_york_sample.jpg",
    sampleFile: "/samples/new_york_sample.jpg",
    sampleName: "new_york_sample.jpg",
    sampleLabel: "New York City",
    tagline: "Central Park & Manhattan",
  },
];
