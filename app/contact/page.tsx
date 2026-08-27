"use client";

import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const QUICK_TEMPLATES = [
  {
    label: "Feature suggestion",
    category: "feature",
    text: "I would love to export generated itineraries to Google Maps or PDF.",
  },
  {
    label: "Screenshot parsing feedback",
    category: "bug",
    text: "Sharing feedback on landmark recognition accuracy for a recent upload.",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("feedback");
  const [message, setMessage] = useState("");

  const applyTemplate = (tmpl: (typeof QUICK_TEMPLATES)[0]) => {
    setCategory(tmpl.category);
    setMessage(tmpl.text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <main className="w-full min-h-screen bg-[#F4F7F9] text-[#0F172A] py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-2">
          <h1 className="font-display font-bold text-3xl text-[#0F172A]">
            Contact &amp; Feedback
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Questions about screenshot extraction or itinerary suggestions? Send us a note.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {QUICK_TEMPLATES.map((tmpl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => applyTemplate(tmpl)}
              className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#3B6E8C] text-xs font-medium text-slate-700 transition-colors cursor-pointer"
            >
              {tmpl.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card">
          {submitted ? (
            <div className="py-12 text-center space-y-3 animate-fade-in">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="font-display font-bold text-xl text-[#0F172A]">Message received</h2>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Thanks, {name}. We logged your {category} note for {email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setCategory("feedback");
                  setMessage("");
                }}
                className="px-5 py-2 rounded-full bg-[#3B6E8C] text-white text-xs font-semibold"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7F9] text-sm focus:outline-none focus:bg-white focus:border-[#3B6E8C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7F9] text-sm focus:outline-none focus:bg-white focus:border-[#3B6E8C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Topic
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7F9] text-sm focus:outline-none focus:bg-white focus:border-[#3B6E8C]"
                >
                  <option value="feedback">General feedback</option>
                  <option value="feature">Feature request</option>
                  <option value="bug">Parsing issue</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full p-3.5 rounded-xl border border-slate-200 bg-[#F4F7F9] text-sm focus:outline-none focus:bg-white focus:border-[#3B6E8C] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#3B6E8C] hover:bg-[#2E5A75] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
