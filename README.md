# 🧭 TripPlanner Studio · Screenshot-to-Itinerary Engine

**TripPlanner** is a modern, AI Vision-powered travel planning web application. It transforms camera-roll screenshots (from Instagram Reels, TikToks, or travel clips) into distance-optimized, day-by-day travel itineraries.

---

## ✨ Features

- **📸 Camera Roll Screenshot Parsing**: Upload travel screenshots and extract place titles, categories, and notes using Google Gemini Vision.
- **🌍 Global Geographic Geocoding & Enrichment**: Geocodes landmarks worldwide using Nominatim OpenStreetMap with automatic geographic boundary validation.
- **📍 Smart Distance-Optimized Scheduling**: Haversine clustering algorithms automatically group nearby spots into morning, afternoon, and evening slots while calculating transit distances & travel times.
- **✏️ Interactive Dynamic Itinerary Editor**: Reorder places (`▲`/`▼`), move spots across days/time slots, adjust total trip duration (+/- Days), and add custom places manually.
- **👤 Guest-First & Supabase Auth**: Guests can build and edit itineraries locally. Authentication (Email + Password) with Supabase enables cloud persistence across devices.
- **⚡ Automatic Database Profile Triggers**: Instant 1-to-1 `public.profiles` row creation upon user sign-up via PostgreSQL database triggers.
- **🎨 Coastal Minimalist Design System**: Built with `Plus Jakarta Sans` and `Inter` typography, clean white/mist surfaces (`#FFFFFF`, `#F4F7F9`), deep slate ink (`#0F172A`), and ocean-slate accents (`#3B6E8C`).

---

## 🗺️ Application Routes

- `/` — **Homepage**: Full-bleed hero launcher, curated trip collections, interactive Itinerary AI preview, trending destinations, and FAQ.
- `/planner` — **Trip Planner Studio**: Modular destination setup, screenshot upload / AI prompt / manual place entry, extracted places archive, and day-by-day schedule editor.
- `/trips` — **My Saved Trips**: Saved trip cards, guest mode sync prompt, and printable itinerary viewer modal.
- `/destinations` — **Destinations**: Curated travel destinations with instant planner initialization.
- `/about` — **About**: Overview of the Gemini Vision, Nominatim, and spatial clustering architecture.
- `/contact` — **Contact & Feedback**: Quick-template feedback form.
- `/login` — **Authentication**: Email + Password sign-in and account registration.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack, React 19)
- **Styling**: Tailwind CSS v4, Lucide React Icons
- **Database & Auth**: Supabase (PostgreSQL, Row Level Security, Database Triggers)
- **AI & Geocoding**: Google Gemini Vision API, Nominatim OpenStreetMap API
- **Testing**: Node / `tsx` test suite (40 offline engine tests)

---

## 🚀 Getting Started

### 1. Prerequisites

Node.js `v18.x` or later.

### 2. Environment Setup

Create a `.env.local` file in the project root:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Gemini AI Vision Key
GEMINI_API_KEY=your-gemini-api-key-here
```

### 3. Installation & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production Build
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗄️ Database Setup (Supabase SQL Script)

Run the following script in the **[Supabase SQL Editor](https://supabase.com/dashboard)** to set up the database schema, RLS policies, and profile trigger:

```sql
-- 1. Trips Table
CREATE TABLE IF NOT EXISTS public.trips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  destination TEXT NOT NULL,
  start_date DATE,
  end_date DATE,
  is_itinerary_generated BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Places Table
CREATE TABLE IF NOT EXISTS public.places (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  category TEXT DEFAULT 'sightseeing',
  location_hint TEXT,
  address TEXT,
  city TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  confidence DOUBLE PRECISION,
  raw_detected_text TEXT,
  notes TEXT,
  estimated_cost TEXT,
  enrichment_status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Itinerary Items Table
CREATE TABLE IF NOT EXISTS public.itinerary_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id UUID REFERENCES public.trips(id) ON DELETE CASCADE,
  place_id UUID REFERENCES public.places(id) ON DELETE CASCADE,
  day_number INT NOT NULL,
  slot TEXT NOT NULL, -- 'morning', 'afternoon', 'evening', 'accommodations'
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. User Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 5. Grant Schema & Table Privileges to Authenticated & Anon Roles
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO postgres, anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO postgres, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO postgres, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON ROUTINES TO postgres, anon, authenticated, service_role;

-- 6. Enable Row Level Security (RLS)
ALTER TABLE public.trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.places ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itinerary_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 7. Drop Old Policies (if any)
DROP POLICY IF EXISTS "Users access own trips" ON public.trips;
DROP POLICY IF EXISTS "Users access own places" ON public.places;
DROP POLICY IF EXISTS "Users access own itinerary items" ON public.itinerary_items;
DROP POLICY IF EXISTS "Users access own profile" ON public.profiles;
DROP POLICY IF EXISTS "Allow all for authenticated" ON public.trips;
DROP POLICY IF EXISTS "Allow all for authenticated places" ON public.places;
DROP POLICY IF EXISTS "Allow all for authenticated itinerary" ON public.itinerary_items;

-- 8. Clean RLS Policies for Authenticated & Guest Access
CREATE POLICY "Users access own trips" ON public.trips
  FOR ALL TO authenticated, anon
  USING (user_id IS NULL OR user_id = auth.uid())
  WITH CHECK (user_id IS NULL OR user_id = auth.uid());

CREATE POLICY "Users access own places" ON public.places
  FOR ALL TO authenticated, anon
  USING (EXISTS (SELECT 1 FROM public.trips WHERE trips.id = places.trip_id AND (trips.user_id IS NULL OR trips.user_id = auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.trips WHERE trips.id = places.trip_id AND (trips.user_id IS NULL OR trips.user_id = auth.uid())));

CREATE POLICY "Users access own itinerary items" ON public.itinerary_items
  FOR ALL TO authenticated, anon
  USING (EXISTS (SELECT 1 FROM public.trips WHERE trips.id = itinerary_items.trip_id AND (trips.user_id IS NULL OR trips.user_id = auth.uid())))
  WITH CHECK (EXISTS (SELECT 1 FROM public.trips WHERE trips.id = itinerary_items.trip_id AND (trips.user_id IS NULL OR trips.user_id = auth.uid())));

CREATE POLICY "Users access own profile" ON public.profiles
  FOR ALL TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- 9. Automatic Profile Creation Trigger Function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1))
  )
  ON CONFLICT (id) DO UPDATE SET display_name = EXCLUDED.display_name, updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

---

## 🧪 Testing

Run the automated test suite containing 40 offline unit & engine tests:

```bash
npx tsx lib/engine.test.ts
```

All 40 test suites verify scheduling algorithms, Haversine clustering, boundary filtering, slot balancing, UUID normalization, and Supabase persistence lifecycle offline.

---

## 📝 License

Licensed under the MIT License.
