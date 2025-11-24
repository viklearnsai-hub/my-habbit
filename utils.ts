// utils.ts
import { Habit } from "./types";

export const STORAGE_KEY = "HABBIT_TRACKER_v1";

export const todayKey = () => new Date().toISOString().slice(0, 10);

export const findDayRecord = (habit: Habit, date: string) =>
  habit.history.find((h) => h.date === date);

export const ensureTodayRecord = (habit: Habit) => {
  const today = todayKey();
  const rec = findDayRecord(habit, today);
  if (!rec) habit.history.push({ date: today, count: 0 });
};

export const calculateLevel = (points: number) => {
  const levels = [
    { name: "Novice", minPoints: 0 },
    { name: "Beginner", minPoints: 100 },
    { name: "Amateur", minPoints: 300 },
    { name: "Intermediate", minPoints: 600 },
    { name: "Advanced", minPoints: 1000 },
    { name: "Expert", minPoints: 1500 },
    { name: "Master", minPoints: 2100 },
    { name: "Legendary", minPoints: 3000 },
  ];

  for (let i = levels.length - 1; i >= 0; i--) {
    if (points >= levels[i].minPoints) {
      return levels[i].name;
    }
  }

  return "Novice";
};
