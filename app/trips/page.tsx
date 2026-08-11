"use client";

import React, { useState, useMemo, memo } from "react";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Calendar,
  Plus,
  Trash2,
  Luggage,
  Search,
  Clock,
  ChevronDown,
  ChevronUp,
  X,
  Eye,
  Edit3,
  Printer,
  Cloud,
  Hotel,
  Route,
} from "lucide-react";
import { useTripContext } from "@/context/TripContext";
import { buildItinerary, TripSchedule } from "@/lib/itineraryEngine";
import { PlaceCategory, ExtractedPlace } from "@/lib/vision";
import { CATEGORY_CONFIG } from "@/components/planner/categoryConfig";

const DESTINATION_IMAGES: Record<string, string> = {
  paris: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
  agra: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80",
  tokyo: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80",
  rome: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&q=80",
  bali: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80",
  london: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80",
  "new york": "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80",
  barcelona: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&q=80",
};

const DEFAULT_COVER =
  "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80";

const SavedPlaceCard = memo(function SavedPlaceCard({
  place,
  onEdit,
  onDelete,
}: {
  place: ExtractedPlace;
  onEdit?: (place: ExtractedPlace) => void;
  onDelete?: (placeId: string) => void;
}) {
  const catInfo = CATEGORY_CONFIG[place.category] || CATEGORY_CONFIG.sightseeing;
  return (
    <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2 shadow-2xs">
      <div className="flex items-start justify-between gap-2">
        <span className="font-display font-semibold text-sm text-[#0F172A] leading-snug">
          {place.title}
        </span>
        <div className="flex items-center gap-1 shrink-0">
          {onEdit && (
            <button
              type="button"
              onClick={() => onEdit(place)}
              aria-label="Edit place"
              className="p-1 rounded-md text-slate-400 hover:text-[#0F172A] hover:bg-slate-100 transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={() => onDelete(place.id)}
              aria-label="Delete place"
              className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <span
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${catInfo.badgeClass}`}
      >
        {catInfo.icon}
        <span>{catInfo.label}</span>
      </span>

      {place.notes && <p className="text-[11px] text-slate-600 leading-relaxed">{place.notes}</p>}

      {(place.address || place.locationHint || place.estimatedCost) && (
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 pt-1.5 border-t border-slate-100">
          <span className="truncate flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#3B6E8C] shrink-0" />
            <span className="truncate">{place.address || place.locationHint || ""}</span>
          </span>
          {place.estimatedCost && (
            <span className="font-semibold text-[#0F172A] shrink-0">{place.estimatedCost}</span>
          )}
        </div>
      )}
    </div>
  );
});

const SavedSlotColumn = memo(function SavedSlotColumn({
  title,
  timeWindow,
  places,
  onEdit,
  onDelete,
}: {
  title: string;
  timeWindow: string;
  places: ExtractedPlace[];
  onEdit?: (place: ExtractedPlace) => void;
  onDelete?: (placeId: string) => void;
}) {
  return (
    <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/80 space-y-3 flex-1 flex flex-col">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <div>
          <h4 className="font-display font-semibold text-sm text-[#0F172A]">{title}</h4>
          <p className="text-[11px] text-slate-400">{timeWindow}</p>
        </div>
        <span className="bg-[#F4F7F9] text-slate-700 px-2 py-0.5 rounded-full text-[11px] font-semibold">
          {places.length}
        </span>
      </div>

      {places.length === 0 ? (
        <div className="py-8 text-center text-slate-400 text-xs">
          <Clock className="w-4 h-4 mx-auto mb-1 opacity-60" />
          No places in this slot
        </div>
      ) : (
        <div className="space-y-2.5">
          {places.map((p) => (
            <SavedPlaceCard key={p.id} place={p} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
});

export default function MyTripsPage() {
  const {
    trips,
    activeTripId,
    setActiveTripId,
    handleCreateNewTrip,
    deleteTrip,
    deletePlaceFromTrip,
    updatePlaceInTrip,
    clearPlacesFromTrip,
    user,
    openAuthGate,
  } = useTripContext();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<"all" | "ready" | "draft">("all");
  const [expandedTripId, setExpandedTripId] = useState<string | null>(null);
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [modalActiveDay, setModalActiveDay] = useState<number>(1);

  const [editingPlace, setEditingPlace] = useState<ExtractedPlace | null>(null);
  const [editTitle, setEditTitle] = useState<string>("");
  const [editCategory, setEditCategory] = useState<PlaceCategory>("sightseeing");
  const [editNotes, setEditNotes] = useState<string>("");
  const [editCost, setEditCost] = useState<string>("");
  const [editAddress, setEditAddress] = useState<string>("");

  const selectedTrip = useMemo(() => {
    if (!selectedTripId) return null;
    return trips.find((t) => t.id === selectedTripId) || null;
  }, [trips, selectedTripId]);

  const handleOpenTripModal = (tripId: string) => {
    setSelectedTripId(tripId);
    setModalActiveDay(1);
  };

  const handleEditInStudio = (tripId: string) => {
    setActiveTripId(tripId);
    router.push("/planner");
  };

  const handleDeleteTrip = async (tripId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (window.confirm("Delete this saved trip permanently?")) {
      if (selectedTripId === tripId) setSelectedTripId(null);
      await deleteTrip(tripId);
    }
  };

  const handleStartEditPlace = (place: ExtractedPlace) => {
    setEditingPlace(place);
    setEditTitle(place.title);
    setEditCategory(place.category);
    setEditNotes(place.notes || "");
    setEditCost(place.estimatedCost || "");
    setEditAddress(place.address || place.locationHint || "");
  };

  const handleSavePlaceEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrip || !editingPlace) return;

    updatePlaceInTrip(selectedTrip.id, editingPlace.id, {
      title: editTitle.trim() || editingPlace.title,
      category: editCategory,
      notes: editNotes.trim() || undefined,
      estimatedCost: editCost.trim() || undefined,
      address: editAddress.trim() || undefined,
      locationHint: editAddress.trim() || undefined,
    });
    setEditingPlace(null);
  };

  const handleDeletePlaceInModal = (placeId: string) => {
    if (!selectedTrip) return;
    if (window.confirm("Remove this place from the itinerary?")) {
      deletePlaceFromTrip(selectedTrip.id, placeId);
    }
  };

  const handleClearAllPlacesInModal = () => {
    if (!selectedTrip) return;
    if (
      window.confirm(
        `Clear all places from "${selectedTrip.destination || "Saved Trip"}"?`
      )
    ) {
      clearPlacesFromTrip(selectedTrip.id);
    }
  };

  const filteredTrips = useMemo(() => {
    return trips.filter((t) => {
      const matchSearch =
        !searchQuery.trim() ||
        t.destination.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
        t.id.toLowerCase().includes(searchQuery.toLowerCase().trim());

      const isReady = t.isItineraryGenerated;
      const matchStatus =
        filterStatus === "all" ||
        (filterStatus === "ready" && isReady) ||
        (filterStatus === "draft" && !isReady);

      return matchSearch && matchStatus;
    });
  }, [trips, searchQuery, filterStatus]);

  const totalPlacesCollected = useMemo(
    () => trips.reduce((acc, t) => acc + t.extractedPlaces.length, 0),
    [trips]
  );

  const modalTripDaysCount = useMemo(() => {
    if (!selectedTrip) return 1;
    if (selectedTrip.startDate && selectedTrip.endDate) {
      const start = new Date(selectedTrip.startDate);
      const end = new Date(selectedTrip.endDate);
      const diff = end.getTime() - start.getTime();
      if (diff >= 0) return Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
    }
    if (selectedTrip.customSchedule && Object.keys(selectedTrip.customSchedule).length > 0) {
      return Object.keys(selectedTrip.customSchedule).length;
    }
    return 1;
  }, [selectedTrip]);

  const modalTripSchedule: TripSchedule = useMemo(() => {
    if (!selectedTrip) return {};
    if (selectedTrip.customSchedule && Object.keys(selectedTrip.customSchedule).length > 0) {
      return selectedTrip.customSchedule;
    }
    return buildItinerary(
      selectedTrip.extractedPlaces,
      modalTripDaysCount,
      "normal",
      selectedTrip.destination
    );
  }, [selectedTrip, modalTripDaysCount]);

  const currentDaySchedule = useMemo(() => {
    return (
      modalTripSchedule[modalActiveDay] ||
      modalTripSchedule[1] || {
        dayNumber: modalActiveDay,
        morning: [],
        afternoon: [],
        evening: [],
        accommodations: [],
        totalDistanceKm: 0,
        totalTravelMinutes: 0,
      }
    );
  }, [modalTripSchedule, modalActiveDay]);

  return (
    <main className="w-full min-h-screen bg-[#F4F7F9] text-[#0F172A] py-8 sm:py-10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header Summary */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#0F172A]">
              My Saved Trips
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              {trips.length} {trips.length === 1 ? "trip" : "trips"} saved ·{" "}
              {totalPlacesCollected} total places collected
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              handleCreateNewTrip();
              router.push("/planner");
            }}
            className="px-5 py-2.5 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Plan new trip</span>
          </button>
        </section>

        {/* Guest Sync Banner */}
        {!user && (
          <section className="bg-[#E6EFF4] rounded-2xl border border-[#3B6E8C]/20 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Cloud className="w-5 h-5 text-[#3B6E8C] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <h3 className="font-display font-semibold text-sm text-[#0F172A]">
                  Browsing in guest mode
                </h3>
                <p className="text-xs text-slate-600">
                  Your trips are saved locally in this browser. Sign in to sync them to the cloud.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openAuthGate("my_trips")}
              className="px-4 py-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-[#0F172A] text-xs font-semibold transition-colors shrink-0 cursor-pointer"
            >
              Sign in to sync
            </button>
          </section>
        )}

        {/* Filter Bar */}
        <section className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs flex flex-wrap items-center justify-between gap-4">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search trips by destination..."
              className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 bg-[#F4F7F9] text-xs font-medium text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#3B6E8C]"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {(["all", "ready", "draft"] as const).map((status) => {
              const label =
                status === "all"
                  ? `All (${trips.length})`
                  : status === "ready"
                  ? `Ready (${trips.filter((t) => t.isItineraryGenerated).length})`
                  : `Drafts (${trips.filter((t) => !t.isItineraryGenerated).length})`;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilterStatus(status)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    filterStatus === status
                      ? "bg-[#0F172A] text-white"
                      : "bg-[#F4F7F9] text-slate-600 hover:text-[#0F172A]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Trips Grid */}
        {trips.length === 0 ? (
          <section className="py-16 text-center space-y-4 border border-dashed border-slate-300 rounded-3xl bg-white p-8">
            <div className="w-12 h-12 rounded-2xl bg-[#E6EFF4] text-[#3B6E8C] flex items-center justify-center mx-auto">
              <Luggage className="w-6 h-6" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="font-display font-bold text-lg text-[#0F172A]">No trips saved yet</h3>
              <p className="text-xs text-slate-500">
                Upload travel screenshots or select a destination in the Planner to generate your first itinerary.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                handleCreateNewTrip();
                router.push("/planner");
              }}
              className="px-6 py-2.5 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create your first trip</span>
            </button>
          </section>
        ) : filteredTrips.length === 0 ? (
          <section className="py-12 text-center space-y-3 border border-slate-200 rounded-3xl bg-white p-8">
            <p className="font-display font-semibold text-base text-[#0F172A]">
              No matching trips found
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setFilterStatus("all");
              }}
              className="px-4 py-2 rounded-full bg-[#F4F7F9] text-xs font-semibold text-[#0F172A] hover:bg-slate-200 transition-colors"
            >
              Clear filters
            </button>
          </section>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTrips.map((trip) => {
              const isActive = trip.id === activeTripId;
              const isExpanded = expandedTripId === trip.id;
              const placeCount = trip.extractedPlaces.length;
              const isReady = trip.isItineraryGenerated;

              const destKey = trip.destination.toLowerCase().trim();
              const matchedKey = Object.keys(DESTINATION_IMAGES).find((k) =>
                destKey.includes(k)
              );
              const coverImage = matchedKey ? DESTINATION_IMAGES[matchedKey] : DEFAULT_COVER;

              return (
                <div
                  key={trip.id}
                  onClick={() => handleOpenTripModal(trip.id)}
                  className={`group bg-white rounded-3xl border overflow-hidden cursor-pointer transition-all shadow-card hover:shadow-floating flex flex-col justify-between ${
                    isActive
                      ? "border-[#3B6E8C] ring-2 ring-[#3B6E8C]/20"
                      : "border-slate-200/80"
                  }`}
                >
                  <div className="h-44 w-full relative overflow-hidden bg-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverImage}
                      alt={trip.destination || "Trip"}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />

                    <div className="absolute top-3.5 right-3.5">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-semibold backdrop-blur-md ${
                          isActive
                            ? "bg-[#3B6E8C] text-white"
                            : isReady
                            ? "bg-white/90 text-[#0F172A]"
                            : "bg-amber-100/95 text-amber-900"
                        }`}
                      >
                        {isActive ? "Active" : isReady ? "Ready" : "Draft"}
                      </span>
                    </div>

                    <div className="absolute bottom-3.5 left-4 right-4 text-white space-y-0.5">
                      <h3 className="font-display font-bold text-xl leading-tight truncate">
                        {trip.destination.trim() || `Trip #${trip.id.slice(-4)}`}
                      </h3>
                      <p className="text-[11px] text-white/80 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" />
                        {trip.startDate && trip.endDate
                          ? `${trip.startDate} to ${trip.endDate}`
                          : "Dates not set"}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-slate-600 bg-[#F4F7F9] px-3.5 py-2.5 rounded-xl">
                        <span>{placeCount} places saved</span>
                        <span>{trip.screenshots.length} screenshots</span>
                      </div>

                      {isExpanded && (
                        <div className="p-3 rounded-xl border border-slate-100 bg-[#F4F7F9]/60 space-y-1.5 text-xs animate-fade-in">
                          {placeCount === 0 ? (
                            <p className="text-slate-400">No spots saved yet.</p>
                          ) : (
                            trip.extractedPlaces.slice(0, 4).map((p) => (
                              <div
                                key={p.id}
                                className="flex items-center justify-between text-slate-700"
                              >
                                <span className="truncate font-medium">{p.title}</span>
                                <span className="text-[10px] text-slate-400 ml-2 shrink-0">
                                  {p.category}
                                </span>
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedTripId(isExpanded ? null : trip.id);
                        }}
                        className="text-xs font-medium text-slate-500 hover:text-[#0F172A] flex items-center gap-1"
                      >
                        {isExpanded ? (
                          <>
                            <span>Less</span>
                            <ChevronUp className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            <span>Preview</span>
                            <ChevronDown className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => handleDeleteTrip(trip.id, e)}
                          aria-label="Delete trip"
                          className="p-2 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditInStudio(trip.id);
                          }}
                          aria-label="Edit in Planner"
                          className="p-2 rounded-full text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenTripModal(trip.id);
                          }}
                          className="px-3.5 py-1.5 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        )}
      </div>

      {/* Saved Itinerary Viewer Modal */}
      {selectedTrip && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-xs overflow-y-auto"
          onClick={() => setSelectedTripId(null)}
        >
          <div
            className="bg-white rounded-3xl border border-slate-200 max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-floating flex flex-col my-auto animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-7 border-b border-slate-100 flex items-start justify-between gap-4 shrink-0">
              <div className="space-y-1">
                <h2 className="font-display font-bold text-2xl text-[#0F172A]">
                  {selectedTrip.destination || "Saved Trip"}
                </h2>
                <p className="text-xs text-slate-500">
                  {selectedTrip.startDate && selectedTrip.endDate
                    ? `${selectedTrip.startDate} to ${selectedTrip.endDate} · `
                    : ""}
                  {modalTripDaysCount} {modalTripDaysCount === 1 ? "day" : "days"} ·{" "}
                  {selectedTrip.extractedPlaces.length} places
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleClearAllPlacesInModal}
                  className="px-3 py-1.5 rounded-full border border-slate-200 hover:bg-rose-50 hover:text-rose-700 text-xs font-medium text-slate-600 transition-colors"
                >
                  Clear places
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  aria-label="Print itinerary"
                  className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 flex items-center justify-center"
                >
                  <Printer className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTripId(null)}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-full hover:bg-slate-100 text-slate-500 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5 overflow-y-auto flex-1 bg-[#F4F7F9]/60">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {Array.from({ length: Math.max(1, modalTripDaysCount) }, (_, i) => i + 1).map(
                    (dayNum) => (
                      <button
                        key={dayNum}
                        type="button"
                        onClick={() => setModalActiveDay(dayNum)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors shrink-0 ${
                          modalActiveDay === dayNum
                            ? "bg-[#0F172A] text-white"
                            : "bg-white text-slate-600 border border-slate-200 hover:text-[#0F172A]"
                        }`}
                      >
                        Day {dayNum}
                      </button>
                    )
                  )}
                </div>

                {typeof currentDaySchedule.totalDistanceKm === "number" &&
                  currentDaySchedule.totalDistanceKm > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-xs font-semibold text-[#0F172A] border border-slate-200">
                      <Route className="w-3.5 h-3.5 text-[#3B6E8C]" />~
                      {currentDaySchedule.totalDistanceKm} km (
                      {currentDaySchedule.totalTravelMinutes} min transit)
                    </span>
                  )}
              </div>

              {currentDaySchedule.accommodations &&
                currentDaySchedule.accommodations.length > 0 && (
                  <div className="px-4 py-3 rounded-2xl bg-white border border-slate-200 flex items-center gap-2 text-xs text-[#0F172A]">
                    <Hotel className="w-4 h-4 text-[#3B6E8C] shrink-0" />
                    <span>
                      Stay anchor:{" "}
                      <strong>
                        {currentDaySchedule.accommodations.map((a) => a.title).join(", ")}
                      </strong>
                    </span>
                  </div>
                )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SavedSlotColumn
                  title="Morning"
                  timeWindow="9:00 AM – 12:00 PM"
                  places={currentDaySchedule.morning}
                  onEdit={handleStartEditPlace}
                  onDelete={handleDeletePlaceInModal}
                />
                <SavedSlotColumn
                  title="Afternoon"
                  timeWindow="1:00 PM – 5:00 PM"
                  places={currentDaySchedule.afternoon}
                  onEdit={handleStartEditPlace}
                  onDelete={handleDeletePlaceInModal}
                />
                <SavedSlotColumn
                  title="Evening"
                  timeWindow="6:00 PM – 10:00 PM"
                  places={currentDaySchedule.evening}
                  onEdit={handleStartEditPlace}
                  onDelete={handleDeletePlaceInModal}
                />
              </div>
            </div>

            <div className="p-5 bg-white border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap">
              <button
                type="button"
                onClick={() => handleDeleteTrip(selectedTrip.id)}
                className="px-4 py-2 rounded-full border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete trip</span>
              </button>

              <button
                type="button"
                onClick={() => handleEditInStudio(selectedTrip.id)}
                className="px-5 py-2.5 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Open in Planner</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Place Edit Modal */}
      {editingPlace && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
          onClick={() => setEditingPlace(null)}
        >
          <div
            className="bg-white rounded-3xl border border-slate-200 max-w-md w-full p-6 space-y-4 shadow-floating animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-display font-bold text-base text-[#0F172A]">Edit place</h3>
              <button
                type="button"
                onClick={() => setEditingPlace(null)}
                className="w-7 h-7 rounded-full hover:bg-slate-100 text-slate-500 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSavePlaceEdit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Place title</label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-[#F4F7F9] focus:bg-white focus:outline-none focus:border-[#3B6E8C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value as PlaceCategory)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-[#F4F7F9] focus:bg-white focus:outline-none focus:border-[#3B6E8C]"
                  >
                    <option value="sightseeing">Sightseeing</option>
                    <option value="food">Food &amp; Dining</option>
                    <option value="activity">Activity</option>
                    <option value="culture">Culture &amp; Art</option>
                    <option value="shopping">Shopping</option>
                    <option value="stay">Stay &amp; Hotels</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Estimated cost</label>
                  <input
                    type="text"
                    value={editCost}
                    onChange={(e) => setEditCost(e.target.value)}
                    placeholder="e.g. Free"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-[#F4F7F9] focus:bg-white focus:outline-none focus:border-[#3B6E8C]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Address</label>
                <input
                  type="text"
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-[#F4F7F9] focus:bg-white focus:outline-none focus:border-[#3B6E8C]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Notes</label>
                <textarea
                  rows={3}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-[#F4F7F9] focus:bg-white focus:outline-none focus:border-[#3B6E8C] resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingPlace(null)}
                  className="px-4 py-2 rounded-full border border-slate-200 text-slate-600 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white font-semibold"
                >
                  Save changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
