// Hardcoded mood entries (simulated daily logs)

export type MoodEntry = {
  date: string;
  mood: number; // 1-10
  sleepHours: number;
  studyAfter11pm: boolean;
  symptomNotes: string;
  energy: number; // 1-10
};

// Days with good sleep (>=7h) and no late study
export const goodDayEntries: MoodEntry[] = []= [
  {
    date: "2025-07-14",
    mood: 8,
    sleepHours: 7.5,
    studyAfter11pm: false,
    symptomNotes: "Felt calm, productive",
    energy: 8,
  },
  {
    date: "2025-07-15",
    mood: 7,
    sleepHours: 8,
    studyAfter11pm: false,
    symptomNotes: "Mild anxiety in morning, passed",
    energy: 7,
  },
  {
    date: "2025-07-16",
    mood: 9,
    sleepHours: 7.2,
    studyAfter11pm: false,
    symptomNotes: "Great day, socialized",
    energy: 9,
  },
  {
    date: "2025-07-17",
    mood: 6,
    sleepHours: 7,
    studyAfter11pm: false,
    symptomNotes: "Tired but okay",
    energy: 6,
  },
  {
    date: "2025-07-18",
    mood: 8,
    sleepHours: 8.5,
    studyAfter11pm: false,
    symptomNotes: "Felt focused",
    energy: 8,
  },
];

// Days with poor sleep (<6h) or late study
export const roughDayEntries: Mood []= [
  {
    date: "2025-07-14",
    mood: 3,
    sleepHours: 4.5,
    studyAfter11pm: true,
    symptomNotes: "Irritable, headache",
    energy: 2,
  },
  {
    date: "2025-07-15",
    mood: 4,
    sleepHours: 5,
    studyAfter11pm: true,
    symptomNotes: "Anxious, couldn't concentrate",
    energy: 3,
  },
  {
    date: "2025-07-16",
    mood: 2,
    sleepHours: 3.5,
    studyAfter11pm: true,
    symptomNotes: "Very low energy, skipped class",
    energy: 1,
  },
  {
    date: "2025-07-17",
17",
    mood: 5,
    sleepHours: 5.5,
    studyAfter11pm: true,
    symptomNotes: "Better but still tired",
    energy: 4,
  },
  {
    date: "2025-07-18",
    mood: 3,
    sleepHours: 4,
    studyAfter11pm: true,
    symptomNotes: "Headache, low motivation",
    energy: 2,
  },
];

// Aggregated stats for display
export const goodDayStats = {
  avgMood: 7.6,
  avgSleep: 7.64,
  avgEnergy: 7.6,
  entriesCount: 5,
};

export const roughDayStats = {
  avgMood: 3.4,
  avgSleep: 4.5,
  avgEnergy: 2.4,
  entriesCount: 5,
};
// idk
// works
