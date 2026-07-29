"use client";

import React, { useRef, useState } from "react";
import {
  Sparkles,
  UploadCloud,
  Plus,
  RefreshCw,
  Check,
  Image as ImageIcon,
  Camera,
  X,
} from "lucide-react";
import { PlaceCategory, UploadedScreenshot } from "@/lib/vision";
import { CATEGORY_CONFIG, SAMPLE_SCREENSHOTS } from "./categoryConfig";

interface CaptureStepProps {
  activeWorkflow: "ai" | "upload" | "manual";
  setActiveWorkflow: (wf: "ai" | "upload" | "manual") => void;
  destination: string;
  aiPromptText: string;
  setAiPromptText: (text: string) => void;
  isAiPlanning: boolean;
  isProcessing: boolean;
  screenshots: UploadedScreenshot[];
  onAiSubmit: (e?: React.FormEvent) => void;
  onFileUpload: (files: FileList | File[]) => void;
  onAddSample: (sample: (typeof SAMPLE_SCREENSHOTS)[0]) => void;
  onRemoveScreenshot: (id: string) => void;
  onAddManual: (place: {
    title: string;
    category: PlaceCategory;
    notes?: string;
    estimatedCost?: string;
  }) => void;
}

export function CaptureStep({
  activeWorkflow,
  setActiveWorkflow,
  destination,
  aiPromptText,
  setAiPromptText,
  isAiPlanning,
  isProcessing,
  screenshots,
  onAiSubmit,
  onFileUpload,
  onAddSample,
  onRemoveScreenshot,
  onAddManual,
}: CaptureStepProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [manualTitle, setManualTitle] = useState("");
  const [manualCategory, setManualCategory] = useState<PlaceCategory>("sightseeing");
  const [manualNotes, setManualNotes] = useState("");
  const [manualCost, setManualCost] = useState("");

  const handleManualForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTitle.trim()) return;
    onAddManual({
      title: manualTitle.trim(),
      category: manualCategory,
      notes: manualNotes.trim() || undefined,
      estimatedCost: manualCost.trim() || undefined,
    });
    setManualTitle("");
    setManualNotes("");
    setManualCost("");
  };

  return (
    <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display font-bold text-xl text-[#0F172A]">
            2. Add Places from Screenshots or Prompts
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Upload saved travel clips, describe a trip in plain text, or enter spots manually
          </p>
        </div>

        {/* Segmented Tabs */}
        <div className="flex items-center p-1 bg-[#F4F7F9] rounded-full border border-slate-200/80 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveWorkflow("upload")}
            className={`px-3.5 py-1.5 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeWorkflow === "upload"
                ? "bg-white text-[#0F172A] shadow-xs"
                : "text-slate-600 hover:text-[#0F172A]"
            }`}
          >
            <UploadCloud className="w-3.5 h-3.5 text-[#3B6E8C]" />
            <span>Screenshots</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveWorkflow("ai")}
            className={`px-3.5 py-1.5 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeWorkflow === "ai"
                ? "bg-white text-[#0F172A] shadow-xs"
                : "text-slate-600 hover:text-[#0F172A]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#3B6E8C]" />
            <span>AI Prompt</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveWorkflow("manual")}
            className={`px-3.5 py-1.5 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeWorkflow === "manual"
                ? "bg-white text-[#0F172A] shadow-xs"
                : "text-slate-600 hover:text-[#0F172A]"
            }`}
          >
            <Plus className="w-3.5 h-3.5 text-[#3B6E8C]" />
            <span>Manual</span>
          </button>
        </div>
      </div>

      {/* Quick Sample Chips */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 mr-1">Sample screenshots:</span>
        {SAMPLE_SCREENSHOTS.map((sample, idx) => {
          const isAnalyzing = screenshots.some(
            (s) => s.name === sample.name && s.status === "analyzing"
          );
          const isDone = screenshots.some(
            (s) => s.name === sample.name && s.status === "completed"
          );
          return (
            <button
              key={idx}
              type="button"
              disabled={isProcessing}
              onClick={() => onAddSample(sample)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors flex items-center gap-1.5 cursor-pointer ${
                isDone
                  ? "bg-[#E6EFF4] border-[#3B6E8C]/40 text-[#0F172A]"
                  : isProcessing
                  ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-[#F4F7F9]"
              }`}
            >
              {isAnalyzing ? (
                <RefreshCw className="w-3 h-3 animate-spin text-[#3B6E8C]" />
              ) : isDone ? (
                <Check className="w-3 h-3 text-[#3B6E8C]" />
              ) : (
                <ImageIcon className="w-3 h-3 text-slate-400" />
              )}
              <span>{sample.label}</span>
            </button>
          );
        })}
      </div>

      {/* AI Prompt Mode */}
      {activeWorkflow === "ai" && (
        <form onSubmit={onAiSubmit} className="rounded-2xl bg-[#F4F7F9] border border-slate-200/80 p-5 space-y-4 animate-fade-in">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#3B6E8C]" />
              <span className="font-display font-semibold text-sm text-[#0F172A]">
                Describe your trip
              </span>
            </div>
            <span className="text-[11px] font-medium text-slate-500">
              Extracts destination, days &amp; places
            </span>
          </div>

          <textarea
            rows={3}
            value={aiPromptText}
            onChange={(e) => setAiPromptText(e.target.value)}
            placeholder='e.g. "Going to Agra for 3 days. I want Taj Mahal, Agra Fort, Mehtab Bagh and local food. Keep day 1 relaxed."'
            className="w-full p-3.5 rounded-2xl border border-slate-200 bg-white text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#3B6E8C] resize-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setAiPromptText(
                    "I'm going to Agra for 3 days. I want Taj Mahal, Agra Fort, Mehtab Bagh and good local food. Keep day 1 relaxed."
                  )
                }
                className="text-[11px] font-medium px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-[#0F172A] cursor-pointer"
              >
                Sample: Agra 3 days
              </button>
              <button
                type="button"
                onClick={() =>
                  setAiPromptText(
                    "Heading to Tokyo for 4 days! Want Shibuya Crossing, Senso-ji Temple, Akihabara shopping, Tsukiji Fish Market ramen, and stay at Park Hyatt Tokyo."
                  )
                }
                className="text-[11px] font-medium px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-[#0F172A] cursor-pointer"
              >
                Sample: Tokyo 4 days
              </button>
            </div>

            <button
              type="submit"
              disabled={isProcessing || !aiPromptText.trim()}
              className="px-5 py-2.5 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {isAiPlanning ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Extracting places...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Extract places</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* Upload Mode */}
      {activeWorkflow === "upload" && (
        <div className="space-y-5 animate-fade-in">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (!isProcessing && e.dataTransfer.files) onFileUpload(e.dataTransfer.files);
            }}
            onClick={() => !isProcessing && fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors flex flex-col items-center justify-center gap-3 ${
              isProcessing
                ? "border-[#3B6E8C]/50 bg-[#E6EFF4]/40 cursor-not-allowed"
                : "border-slate-300 hover:border-[#3B6E8C] bg-[#F4F7F9]/60 hover:bg-[#F4F7F9] cursor-pointer"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              disabled={isProcessing}
              accept="image/*"
              onChange={(e) => e.target.files && onFileUpload(e.target.files)}
              className="hidden"
            />

            <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#3B6E8C] shadow-2xs">
              {isProcessing ? (
                <RefreshCw className="w-5 h-5 animate-spin" />
              ) : (
                <UploadCloud className="w-5 h-5" />
              )}
            </div>

            <div className="space-y-1 max-w-md">
              <p className="font-display font-semibold text-sm text-[#0F172A]">
                {isProcessing
                  ? "Analyzing screenshot with Gemini Vision..."
                  : `Drop screenshots for ${destination || "your trip"}`}
              </p>
              <p className="text-xs text-slate-500">
                Drag and drop PNG, JPG, or WEBP camera roll saves, reels, or maps.
              </p>
            </div>

            <span className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#0F172A] inline-flex items-center gap-1.5 shadow-2xs">
              <Camera className="w-3.5 h-3.5 text-[#3B6E8C]" />
              <span>Choose images</span>
            </span>
          </div>

          {screenshots.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
              {screenshots.map((scr) => (
                <div
                  key={scr.id}
                  className="relative group rounded-2xl border border-slate-200 bg-white overflow-hidden"
                >
                  <div className="h-24 w-full bg-slate-100 relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={scr.previewUrl}
                      alt={scr.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => onRemoveScreenshot(scr.id)}
                      aria-label="Remove screenshot"
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-slate-900/75 hover:bg-rose-600 text-white flex items-center justify-center transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="p-2.5 text-[11px] space-y-0.5">
                    <p className="font-semibold text-[#0F172A] truncate">{scr.name}</p>
                    <p className="text-slate-500">
                      {scr.status === "analyzing"
                        ? "Analyzing..."
                        : scr.status === "error"
                        ? "Failed"
                        : `${scr.extractedCount || 0} places`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Manual Entry Mode */}
      {activeWorkflow === "manual" && (
        <form
          onSubmit={handleManualForm}
          className="rounded-2xl bg-[#F4F7F9] border border-slate-200/80 p-5 space-y-4 animate-fade-in"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Place name
              </label>
              <input
                type="text"
                required
                value={manualTitle}
                onChange={(e) => setManualTitle(e.target.value)}
                placeholder="e.g. Louvre Museum"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F172A] focus:outline-none focus:border-[#3B6E8C]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Category
              </label>
              <select
                value={manualCategory}
                onChange={(e) => setManualCategory(e.target.value as PlaceCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F172A] focus:outline-none focus:border-[#3B6E8C]"
              >
                {(Object.keys(CATEGORY_CONFIG) as PlaceCategory[]).map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_CONFIG[cat].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Notes (optional)
              </label>
              <input
                type="text"
                value={manualNotes}
                onChange={(e) => setManualNotes(e.target.value)}
                placeholder="e.g. Sunset viewpoint, book ahead"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F172A] focus:outline-none focus:border-[#3B6E8C]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Estimated cost (optional)
              </label>
              <input
                type="text"
                value={manualCost}
                onChange={(e) => setManualCost(e.target.value)}
                placeholder="e.g. Free or €20"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F172A] focus:outline-none focus:border-[#3B6E8C]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add to {destination || "trip"}</span>
          </button>
        </form>
      )}
    </section>
  );
}
