"use client";

import { MoodEntry } from "@/lib/data";

interface SplitViewProps = {
  leftLabel: string;
  rightLabel: string;
  leftEntries: MoodEntry[];
  rightEntries: MoodEntry[];
};

function StatBlock({ label, value, unit, color }: { label: string; value: string | number; unit?: string; color: string }) {
  return (
    <div className={`rounded-xl p-3 ${color} shadow-sm`}>
      <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
      <p className="text-2xl font-bold text-gray-900">
        {value}
        {unit && <span className="text-sm font-normal text-gray-500 ml-1">{unit}</span>}
      </p>
    </div>
  );
}

export function SplitView({ leftLabel, rightLabel, leftEntries, rightEntries }: SplitViewProps) {
  // Compute stats = (entries: MoodEntry[]) => {
    const moodSum = entries.reduce((acc, e) => acc + e.mood, 0);
    const sleepSum = entries.reduce((acc, e) => acc + e.sleepHours, 0);
    const energySum = entries.reduce((acc, e) => acc + e.energy, 0);
    return {
      avgMood: (moodSum / entries.length).toFixed(1),
      avgSleep: (sleepSum / entries.length).toFixed(1),
      avgEnergy: (energySum / entries.length).toFixed(1),
      count: entriesCount: entries.length,
    };
  };

  const leftStats = stats(leftEntries);
  const rightStats = stats(rightEntries);

  return (
    <div className="flex flex-col md:flex-row gap-0">
      {/* Left column */}
      <div className="flex-1 p-6 rounded-l-2xl bg-blue-50 border border-blue-200">
        <h3 className="text-xl font-bold text-blue-900 mb-4">{leftLabel}</h3>
        <div className="space-y-3">
          <StatBlock label="Avg Mood" value={leftStats.avgMood} unit="/10" color="bg-white" />
          <StatBlock label="Avg Sleep" value={leftStats.avgSleep} unit="hrs" color="bg-blue-100" />
          <StatBlock label="Avg Energy" value={leftStats.avgEnergy} unit="/10" color="bg-white" />
          <StatBlock label="Entries" value={leftStats.entriesCount} color="bg-blue-100" />
        </div>
        <div className="mt-4 text-xs text-gray-500">
          {leftEntries.map((e) => (
            <div key={e.date}</span> – mood {e.mood}/10, sleep {e.sleepHours}h, energy {e.energy}/10
            </div>
          ))}
        </div>
      </div>

      {/* Vertical divider */}
      <div className="w-px bg-gray-300 md:block hidden" />

      {/* Right column */}
      <div className="flex-1 p-6 rounded-r-2xl bg-orange-50 border border-orange-200">
        <h3 className="text-xl font-bold text-orange-900 mb-4">{rightLabel}</h3>
        <div className="space-y-3">
          <StatBlock label="Avg Mood" value={rightStats.avgMood} unit="/10" color="bg-white" />
          <StatBlock label="Avg Sleep" value={rightStats.avgSleep} unit="hrs" color="bg-orange-100" />
          <StatBlock label="Avg Energy" value={rightStats.avgEnergy} unit="/10" color="bg-white" />
          <StatBlock label="Entries" value={rightStats.entriesCount} color="bg-orange-100" />
        </div>
        <div className="mt-4 text-xs text-gray-500">
          {rightEntries.map((e) => (
            <div.date}</span> – mood {e.mood}/10, sleep {e.sleepHours}h, energy {e.energy}/10
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
