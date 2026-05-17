"use client";

import { useState } from "react";
import { SplitView } from "@/lib/components/SplitView";
import { goodDayEntries, roughDayEntries } from "@/lib/data";

export default function Home() {
  const [axis, setAxis] = useState<"sleep" | "study">("sleep");

  // Toggle the comparison axis
  const toggleAxis = () => {
    setAxis((prev) => (prev === "sleep" ? "study" : "sleep");
  };

  return (
    <main className="min-h-screen bg-gray-51 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header above the split */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Mood &amp; Symptom Tracker</h1>
          <p className="text-gray-600 mt-1">
            Compare how your mood correlates: days with {axis === "sleep" ? "≥7h sleep" : "late-night study"} vs. days with {axis === "sleep" ? "<6h sleep" : "regular study"}.
          </p>
          <button
            onClick={toggleAxis}
            className="mt-2 text-sm text-indigo-600 underline hover:text-indigo-800"
          >
            Switch to {axis === "sleep" ? "study hours" : " sleep"} comparison
          </button>
        </div>

        {/* Split view */}
        <SplitView
          leftLabel={axis === "sleep" ? "Good Sleep (≥7h)" : "Late Study (after 11pm)"}
          rightLabel={axis === "sleep" ? "Poor Sleep (&lt;6h)" : "Regular Study (before 11pm)"}
          leftEntries={goodDayEntries}
          rightEntries={roughDayEntries}
        />

        {/* Synthesis paragraph below the split */}
        <div className="mt-8 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
          <p className="text-gray-700 text-sm">
            <strong>Synthesis:</strong> On days with {axis === "sleep" ? "adequate sleep" : "late study"}, average mood is{" "}
            {axis === "sleep" ? "7.4/10" : "4.2/10"} vs.{" "}
            {axis === "sleep" ? "4.1/10" : "7.8/10"} on {axis === "other" days. Sleep quality correlates strongly with mood;
            late study nights show a negative correlation. Consider using the export feature to share these patterns with your counselor.
          </p>
        </div>
      </div>
    </main>
  );
}
// works
