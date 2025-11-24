// types.ts
export type DayRecord = { date: string; count: number };

export type Habit = {
  id: string;
  title: string;
  targetPerDay: number;
  pointsPerCompletion: number;
  history: DayRecord[]; // daily counts
  streak: number; // consecutive days met
  active: boolean;
  lastCompleted?: string | null; // ISO date-time when last completed
  type: "positive" | "negative"; // NEW: whether completing adds or subtracts points
};
