"use client";

import React, { useState, useMemo } from "react";
import { MapPin, Cloud, RefreshCw } from "lucide-react";
import AddPlaceModal from "@/components/AddPlaceModal";
import { DestinationStep } from "@/components/planner/DestinationStep";
import { CaptureStep } from "@/components/planner/CaptureStep";
import { PlacesArchive } from "@/components/planner/PlacesArchive";
import { ItineraryBoard } from "@/components/planner/ItineraryBoard";
import { SAMPLE_SCREENSHOTS } from "@/components/planner/categoryConfig";
import {
  PlaceCategory,
  ExtractedPlace,
  UploadedScreenshot,
  analyzeScreenshotPlaces,
} from "@/lib/vision";
import { buildItinerary } from "@/lib/itineraryEngine";
import { enrichPlace } from "@/lib/enrichment";
import { discoverNearbyPlaces, expandAndRankPlacesPool } from "@/lib/discovery";
import { useTripContext } from "@/context/TripContext";

export default function PlannerPage() {
  const {
    trips,
    activeTripId,
    activeTrip,
    user,
    setActiveTripId,
    updateActiveTrip,
    handleCreateNewTrip,
    handleSelectDestination,
    commitAnalysisResults,
    inferDestinationFromPlaces,
    movePlaceInSchedule,
    removePlaceFromSchedule,
    reorderPlaceInSlot,
    addPlaceToSchedule,
    updateTripDuration,
    resetActiveTrip,
    clearPlannerPlaces,
    handleSaveTripToCloud,
  } = useTripContext();

  const [activeWorkflow, setActiveWorkflow] = useState<"ai" | "upload" | "manual">(() => {
    if (typeof window === "undefined") return "upload";
    const params = new URLSearchParams(window.location.search);
    const mode = params.get("mode");
    const prompt = params.get("prompt");
    if (prompt) return "ai";
    if (mode === "ai" || mode === "upload" || mode === "manual") return mode;
    return "upload";
  });
  const [aiPromptText, setAiPromptText] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    return new URLSearchParams(window.location.search).get("prompt") || "";
  });
  const [isAiPlanning, setIsAiPlanning] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [activeDay, setActiveDay] = useState<number>(1);
  const [isAddPlaceModalOpen, setIsAddPlaceModalOpen] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);

  const destination = activeTrip.destination;
  const startDate = activeTrip.startDate;
  const endDate = activeTrip.endDate;
  const screenshots = activeTrip.screenshots;
  const extractedPlaces = activeTrip.extractedPlaces;
  const isItineraryGenerated = activeTrip.isItineraryGenerated;

  const tripDaysCount = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end.getTime() - start.getTime();
    if (diffTime < 0) return 0;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  }, [startDate, endDate]);

  const handleAiTripSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!aiPromptText.trim() || isProcessing || isAiPlanning) return;

    const prompt = aiPromptText.trim();
    setIsAiPlanning(true);
    setIsProcessing(true);
    setFormError(null);

    const sourceTripId = activeTripId;

    try {
      const res = await fetch("/api/plan-trip-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to process AI trip request.");
      }

      if (data.destination) {
        handleSelectDestination(data.destination);
      }

      if (data.tripDays && data.tripDays > 0) {
        const today = new Date();
        const startIso = today.toISOString().split("T")[0];
        const endDateObj = new Date(today);
        endDateObj.setDate(today.getDate() + data.tripDays - 1);
        updateActiveTrip({
          startDate: startIso,
          endDate: endDateObj.toISOString().split("T")[0],
        });
      }

      const mockAiScreenshot: UploadedScreenshot = {
        id: `ai-prompt-${Date.now()}`,
        previewUrl: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&q=80",
        name: `ai_request_${Date.now()}.txt`,
        size: 1024,
        uploadedAt: new Date(),
        status: "completed",
        extractedCount: data.places.length,
      };

      commitAnalysisResults(
        sourceTripId,
        [mockAiScreenshot],
        data.places,
        data.destination || destination,
        data.tripDays
      );

      setAiPromptText("");
      setFormError(`Extracted ${data.places.length} place(s) and updated your trip.`);
      setTimeout(() => setFormError(null), 4500);
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : "Failed to process AI trip request");
    } finally {
      setIsAiPlanning(false);
      setIsProcessing(false);
    }
  };

  const handleFileUpload = async (files: FileList | File[]) => {
    if (isProcessing) return;

    const newFiles = Array.from(files);
    if (newFiles.length === 0) return;

    const existingNames = new Set(screenshots.map((s) => s.name));
    const uniqueFiles = newFiles.filter((f) => !existingNames.has(f.name));

    if (uniqueFiles.length === 0) {
      setFormError("The selected screenshot(s) have already been uploaded.");
      return;
    }

    const sourceTripId = activeTripId;
    setIsProcessing(true);
    setFormError(null);

    const newScreenshots: UploadedScreenshot[] = uniqueFiles.map((file, idx) => ({
      id: `scr-${Date.now()}-${idx}`,
      file,
      previewUrl: URL.createObjectURL(file),
      name: file.name,
      size: file.size,
      uploadedAt: new Date(),
      status: "analyzing",
    }));

    updateActiveTrip((prev) => ({
      screenshots: [...prev.screenshots, ...newScreenshots],
    }));

    let allNewExtractedPlaces: ExtractedPlace[] = [];

    for (const screenshot of newScreenshots) {
      try {
        const places = await analyzeScreenshotPlaces(screenshot);
        allNewExtractedPlaces = [...allNewExtractedPlaces, ...places];
      } catch (err: unknown) {
        const rawMsg = err instanceof Error ? err.message : "Failed to extract places from image";
        const isQuotaErr =
          rawMsg.includes("429") ||
          rawMsg.includes("RESOURCE_EXHAUSTED") ||
          rawMsg.toLowerCase().includes("quota") ||
          rawMsg.toLowerCase().includes("rate limit");

        const friendlyMsg = isQuotaErr
          ? "AI rate limit reached. Please wait a few seconds before uploading again."
          : rawMsg;

        setFormError(friendlyMsg);
        updateActiveTrip((prev) => ({
          screenshots: prev.screenshots.map((s) =>
            s.id === screenshot.id ? { ...s, status: "error", errorMessage: friendlyMsg } : s
          ),
        }));
      }
    }

    commitAnalysisResults(sourceTripId, newScreenshots, allNewExtractedPlaces);
    setIsProcessing(false);
  };

  const handleAddSampleScreenshot = async (sample: (typeof SAMPLE_SCREENSHOTS)[0]) => {
    if (isProcessing) return;

    const existingTripWithSample = trips.find((t) =>
      t.screenshots.some((s) => s.name === sample.name)
    );

    if (existingTripWithSample) {
      setActiveTripId(existingTripWithSample.id);
      setFormError(`Switched to your existing ${existingTripWithSample.destination || "trip"}.`);
      setTimeout(() => setFormError(null), 3500);
      return;
    }

    const sourceTripId = activeTripId;
    setIsProcessing(true);
    setFormError(null);

    const mockScreenshot: UploadedScreenshot = {
      id: `sample-${Date.now()}`,
      previewUrl: sample.previewUrl,
      name: sample.name,
      size: 1024 * 450,
      uploadedAt: new Date(),
      status: "analyzing",
    };

    updateActiveTrip((prev) => ({
      screenshots: [mockScreenshot, ...prev.screenshots],
    }));

    try {
      const places = await analyzeScreenshotPlaces(mockScreenshot);
      commitAnalysisResults(sourceTripId, [mockScreenshot], places, sample.defaultDestination);
    } catch (err: unknown) {
      const rawMsg = err instanceof Error ? err.message : "Failed to analyze sample image";
      setFormError(rawMsg);
      updateActiveTrip((prev) => ({
        screenshots: prev.screenshots.map((s) =>
          s.id === mockScreenshot.id ? { ...s, status: "error", errorMessage: rawMsg } : s
        ),
      }));
    }

    setIsProcessing(false);
  };

  const handleRemoveScreenshot = (id: string) => {
    updateActiveTrip((prev) => ({
      screenshots: prev.screenshots.filter((s) => s.id !== id),
      extractedPlaces: prev.extractedPlaces.filter((p) => p.sourceImageId !== id),
    }));
  };

  const handleAddManualPlace = (input: {
    title: string;
    category: PlaceCategory;
    notes?: string;
    estimatedCost?: string;
  }) => {
    const newPlace: ExtractedPlace = {
      id: `manual-${Date.now()}`,
      title: input.title,
      category: input.category,
      notes: input.notes,
      estimatedCost: input.estimatedCost,
      confidence: 1.0,
      rawDetectedText: "Manually added",
    };

    updateActiveTrip((prev) => ({
      extractedPlaces: [newPlace, ...prev.extractedPlaces],
    }));

    enrichPlace(newPlace, destination).then((enriched) => {
      updateActiveTrip((prev) => ({
        extractedPlaces: prev.extractedPlaces.map((p: ExtractedPlace) =>
          p.id === enriched.id ? enriched : p
        ),
      }));
    });
  };

  const handleDeletePlace = (id: string) => {
    updateActiveTrip((prev) => ({
      extractedPlaces: prev.extractedPlaces.filter((p) => p.id !== id),
    }));
  };

  const handleUpdatePlace = (id: string, updates: Partial<ExtractedPlace>) => {
    updateActiveTrip((prev) => ({
      extractedPlaces: prev.extractedPlaces.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
  };

  const handleGenerateItinerary = async () => {
    if (isProcessing) return;

    let activeDest = destination.trim();
    if (!activeDest && extractedPlaces.length > 0) {
      const inferred = inferDestinationFromPlaces(extractedPlaces);
      if (inferred) {
        activeDest = inferred;
        updateActiveTrip({ destination: inferred });
      }
    }

    if (!activeDest) {
      setFormError("Please select or enter a destination first.");
      return;
    }
    if (tripDaysCount <= 0) {
      setFormError("Please select valid start and end dates.");
      return;
    }
    if (extractedPlaces.length === 0) {
      setFormError("Please upload screenshots or add at least one place first.");
      return;
    }

    setFormError(null);
    setIsProcessing(true);

    try {
      let finalPlacesPool = extractedPlaces;
      const minRequired = Math.max(3, tripDaysCount * 2.5);
      if (extractedPlaces.length < minRequired) {
        setFormError(
          `Discovering nearby spots in ${activeDest} to complete your ${tripDaysCount}-day plan...`
        );
        const discovered = await discoverNearbyPlaces(activeDest, extractedPlaces, tripDaysCount);
        finalPlacesPool = expandAndRankPlacesPool(
          extractedPlaces,
          discovered,
          tripDaysCount,
          activeDest
        );
        setFormError(
          `Added ${finalPlacesPool.length - extractedPlaces.length} nearby spots in ${activeDest}.`
        );
        setTimeout(() => setFormError(null), 4000);
      }

      const generatedSched = buildItinerary(finalPlacesPool, tripDaysCount, "normal", activeDest);

      updateActiveTrip({
        extractedPlaces: finalPlacesPool,
        customSchedule: generatedSched,
        isItineraryGenerated: true,
      });

      setActiveDay(1);
      setTimeout(() => {
        document.getElementById("itinerary-output")?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } catch (err) {
      console.error("Discovery error:", err);
      updateActiveTrip({ isItineraryGenerated: true });
    } finally {
      setIsProcessing(false);
    }
  };

  const dailySchedule = useMemo(() => {
    if (isProcessing) return {};
    if (activeTrip.customSchedule && Object.keys(activeTrip.customSchedule).length > 0) {
      return activeTrip.customSchedule;
    }
    if (extractedPlaces.length === 0) return {};
    return buildItinerary(extractedPlaces, tripDaysCount, "normal", destination);
  }, [extractedPlaces, tripDaysCount, isProcessing, destination, activeTrip.customSchedule]);

  return (
    <main className="w-full min-h-screen bg-[#F4F7F9] text-[#0F172A] py-8 sm:py-10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Compact Workspace Header */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#0F172A]">
              Trip Planner Studio
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Turn saved screenshots and ideas into a distance-optimized day-by-day schedule.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 rounded-full bg-[#F4F7F9] border border-slate-200 text-xs font-medium text-[#0F172A] flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#3B6E8C]" />
              <span>{destination || "No destination selected"}</span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-500">{extractedPlaces.length} places</span>
            </div>

            <button
              type="button"
              onClick={() => handleSaveTripToCloud()}
              className="px-4 py-2 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Cloud className="w-3.5 h-3.5" />
              <span>{user ? "Sync to cloud" : "Save to cloud"}</span>
            </button>
          </div>
        </section>

        <DestinationStep
          trips={trips}
          activeTripId={activeTripId}
          destination={destination}
          startDate={startDate}
          endDate={endDate}
          tripDaysCount={tripDaysCount}
          extractedCount={extractedPlaces.length}
          isProcessing={isProcessing}
          onSelectTrip={setActiveTripId}
          onCreateNewTrip={handleCreateNewTrip}
          onSelectDestination={handleSelectDestination}
          onUpdateTrip={updateActiveTrip}
          onResetTrip={() => {
            if (window.confirm("Reset this trip and clear its extracted places?")) {
              resetActiveTrip();
              setAiPromptText("");
              setFormError("Trip reset.");
              setTimeout(() => setFormError(null), 2500);
            }
          }}
          onRunSample={handleAddSampleScreenshot}
          onClearError={() => setFormError(null)}
        />

        <CaptureStep
          activeWorkflow={activeWorkflow}
          setActiveWorkflow={setActiveWorkflow}
          destination={destination}
          aiPromptText={aiPromptText}
          setAiPromptText={setAiPromptText}
          isAiPlanning={isAiPlanning}
          isProcessing={isProcessing}
          screenshots={screenshots}
          onAiSubmit={handleAiTripSubmit}
          onFileUpload={handleFileUpload}
          onAddSample={handleAddSampleScreenshot}
          onRemoveScreenshot={handleRemoveScreenshot}
          onAddManual={handleAddManualPlace}
        />

        <PlacesArchive
          destination={destination}
          places={extractedPlaces}
          hasScreenshots={screenshots.length > 0}
          isProcessing={isProcessing}
          formError={formError}
          onUpdatePlace={handleUpdatePlace}
          onDeletePlace={handleDeletePlace}
          onClearPlaces={() => {
            if (
              window.confirm(
                "Clear extracted places from the planner? Previously saved trips stay untouched."
              )
            ) {
              clearPlannerPlaces();
            }
          }}
          onGenerateItinerary={handleGenerateItinerary}
        />

        {isProcessing ? (
          <section className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-2 shadow-card">
            <RefreshCw className="w-6 h-6 text-[#3B6E8C] animate-spin mx-auto" />
            <h3 className="font-display font-semibold text-base text-[#0F172A]">
              Processing places and building route...
            </h3>
            <p className="text-xs text-slate-500">
              Your day-by-day schedule will appear automatically once extraction finishes.
            </p>
          </section>
        ) : isItineraryGenerated ? (
          <ItineraryBoard
            destination={destination}
            startDate={startDate}
            endDate={endDate}
            tripDaysCount={tripDaysCount}
            totalPlaces={extractedPlaces.length}
            activeDay={activeDay}
            setActiveDay={setActiveDay}
            dailySchedule={dailySchedule}
            onUpdateDuration={updateTripDuration}
            onOpenAddModal={() => setIsAddPlaceModalOpen(true)}
            onCloseView={() => updateActiveTrip({ isItineraryGenerated: false })}
            onMovePlace={movePlaceInSchedule}
            onRemovePlace={removePlaceFromSchedule}
            onReorderPlace={reorderPlaceInSlot}
          />
        ) : null}

        <AddPlaceModal
          isOpen={isAddPlaceModalOpen}
          onClose={() => setIsAddPlaceModalOpen(false)}
          totalDays={tripDaysCount}
          activeDay={activeDay}
          onAddPlace={addPlaceToSchedule}
        />
      </div>
    </main>
  );
}
