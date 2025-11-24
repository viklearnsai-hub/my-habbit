// App.jsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  Modal,
  ScrollView,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import BackgroundTimer from "react-native-background-timer";

import { styles } from "./styles";
import { Habit, DayRecord } from "./types";
import { STORAGE_KEY, todayKey, findDayRecord, calculateLevel } from "./utils";

import Header from "./components/Header";
import HabitCard from "./components/HabitCard";
import AddHabitModal from "./components/AddHabitModal";
import PointsRow from "./components/PointsRow";

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [points, setPoints] = useState<number>(0);

  // Add Habit Modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [titleInput, setTitleInput] = useState("");
  const [targetInput, setTargetInput] = useState("");
  const [pointsInput, setPointsInput] = useState("");
  const [typeValue, setTypeValue] = useState<"positive" | "negative">(
    "positive"
  );

  // Help Modal
  const [showHelp, setShowHelp] = useState(false);

  const level = calculateLevel(points);

  // Load from storage
  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) {
          const parsed = JSON.parse(json);
          setHabits(parsed.habits || []);
          setPoints(parsed.points || 0);
        }
      } catch (e) {
        console.warn("Failed to load storage", e);
      }
    })();
  }, []);

  // Save on changes
  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ habits, points })
        );
      } catch (e) {
        console.warn("Failed to save storage", e);
      }
    })();
  }, [habits, points]);

  // Schedule automatic end-of-day check at 4:10 PM (for testing)
  useEffect(() => {
    const scheduleEndOfDayCheck = () => {
      const checkEndOfDay = () => {
        const today = todayKey();
        let earnedPositive = 0;
        let earnedNegative = 0;
        let incompletePenalty = 0;

        const updated = habits.map((h) => {
          const rec = h.history.find((r) => r.date === today);
          const count = rec ? rec.count : 0;
          const met = count >= h.targetPerDay;

          if (!h.active) {
            // Inactive habits do nothing
            return { ...h, streak: met ? h.streak + 1 : 0 };
          }

          if (h.type === "positive") {
            if (met) {
              // full completion
              earnedPositive += h.pointsPerCompletion;
            } else if (count > 0) {
              // partial completion
              const partial = Math.floor(
                (count / h.targetPerDay) * h.pointsPerCompletion
              );
              earnedPositive += partial;
            } else {
              // not started: -10 penalty
              incompletePenalty += 10;
            }
          } else if (h.type === "negative") {
            // negative habits subtract full points when limit is reached
            if (met) {
              earnedNegative += h.pointsPerCompletion;
            }
          }

          return {
            ...h,
            streak: met ? h.streak + 1 : 0,
          };
        });

        setHabits(updated);

        const finalPoints =
          points + earnedPositive - earnedNegative - incompletePenalty;

        setPoints(finalPoints);

        Alert.alert(
          "End of Day Summary",
          `+${earnedPositive} from positive habits\n` +
            `-${earnedNegative} from negative habits\n` +
            `-${incompletePenalty} penalty for unstarted habits`
        );

        // Clear today's record
        const cleared = updated.map((h) => ({
          ...h,
          history: h.history.filter((r) => r.date !== today),
        }));

        setHabits(cleared);
      };

      // Calculate time until next 4:26 PM
      const now = new Date();
      const nextEndOfDay = new Date(now);
      nextEndOfDay.setHours(0, 0, 0, 0); // 4:26 PM

      // If we've already passed 4:10 PM today, schedule for tomorrow
      if (nextEndOfDay <= now) {
        nextEndOfDay.setDate(nextEndOfDay.getDate() + 1);
      }

      const timeUntilEndOfDay = nextEndOfDay.getTime() - now.getTime();

      console.log(
        "Next end of day check scheduled in",
        Math.floor(timeUntilEndOfDay / 1000),
        "seconds"
      );

      // Set timeout for first check
      const timeoutId = setTimeout(() => {
        checkEndOfDay();
        // Then set interval for every 24 hours using standard setInterval
        setInterval(checkEndOfDay, 24 * 60 * 60 * 1000);
      }, timeUntilEndOfDay);

      return () => clearTimeout(timeoutId);
    };

    return scheduleEndOfDayCheck();
  }, [habits, points]);

  // Helper: immutably update (or add) today's record for a habit
  const upsertTodayRecord = (
    h: Habit,
    updater: (r: DayRecord) => DayRecord
  ) => {
    const today = todayKey();
    const idx = h.history.findIndex((r) => r.date === today);

    if (idx === -1) {
      // create new record
      const newRec = updater({ date: today, count: 0 });
      // Copy all existing records to maintain immutability
      return [...h.history.map((r) => ({ ...r })), newRec];
    } else {
      // Update today's record and copy all others
      return h.history.map((r, i) => (i === idx ? updater(r) : { ...r }));
    }
  };

  // Increment habit for today
  const incrementHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id || !h.active) return h;

        const newHistory = upsertTodayRecord(h, (rec) => ({
          ...rec,
          count: rec.count + 1,
        }));

        return { ...h, history: newHistory };
      })
    );
  };

  // Decrement habit for today (no negative counts)
  const decrementHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id || !h.active) return h;

        const newHistory = upsertTodayRecord(h, (rec) => ({
          ...rec,
          count: Math.max(0, rec.count - 1),
        }));

        return { ...h, history: newHistory };
      })
    );
  };

  const toggleHabitActive = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, active: !h.active } : h))
    );
  };

  // ---------------------------
  // END OF DAY CHECK (Option A)
  // Always subtract negative habit points
  // ---------------------------
  const handleEndOfDay = () => {
    const today = todayKey();

    let earnedPositive = 0;
    let earnedNegative = 0;

    const updated = habits.map((h) => {
      // find today's record immutably
      const rec = h.history.find((r) => r.date === today);

      const met = rec ? rec.count >= h.targetPerDay : false;

      if (met) {
        if (h.type === "positive") earnedPositive += h.pointsPerCompletion;
        else earnedNegative += h.pointsPerCompletion;
      }

      return {
        ...h,
        // update streak immutably
        streak: met ? h.streak + 1 : 0,
      };
    });

    setHabits(updated);

    let final = points + earnedPositive - earnedNegative;
    setPoints(final);

    Alert.alert(
      "End of Day Complete",
      `+${earnedPositive} from positive habits\n-${earnedNegative} from negative habits`
    );
  };

  // ---------------------------
  // RESET day (delete all habits and reset points)
  // ---------------------------
  const handleReset = async () => {
    Alert.alert(
      "Reset Today's Tasks",
      "Are you sure you want to delete all habits for today and reset points?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete All",
          onPress: async () => {
            const today = todayKey();
            console.log("Resetting for date:", today);

            // Clear all habits for today
            const updated = habits.map((h) => {
              // Remove today's record from history
              const newHistory = h.history.filter((r) => r.date !== today);
              return { ...h, history: newHistory };
            });

            console.log("Updated habits:", JSON.stringify(updated, null, 2));

            // Update both habits and points
            setHabits(updated);
            setPoints(0);

            // Then, explicitly save the updated data to storage
            try {
              const dataToSave = { habits: updated, points: 0 };
              console.log(
                "Saving to storage:",
                JSON.stringify(dataToSave, null, 2)
              );
              await AsyncStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(dataToSave)
              );
              console.log("Saved successfully!");
              Alert.alert(
                "Success",
                "All habits and points cleared for today!"
              );
            } catch (e) {
              console.warn("Failed to save reset to storage", e);
              Alert.alert("Error", "Failed to clear habits: " + e);
            }
          },
          style: "destructive",
        },
      ]
    );
  };

  // ---------------------------
  // Create new Habit
  // ---------------------------
  const createHabit = () => {
    if (!titleInput.trim()) {
      Alert.alert("Validation", "Please enter a habit name.");
      return;
    }

    const today = todayKey();
    const newHabit: Habit = {
      id: Date.now().toString(),
      title: titleInput.trim(),
      targetPerDay: Number(targetInput) || 1,
      pointsPerCompletion: Number(pointsInput) || 10,
      history: [{ date: today, count: 0 }],
      streak: 0,
      active: true,
      lastCompleted: null,
      type: typeValue,
    };

    setHabits((old) => [...old, newHabit]);

    // reset modal fields
    setTitleInput("");
    setTargetInput("");
    setPointsInput("");
    setTypeValue("positive");
    setShowAddModal(false);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Header points={points} level={level} />

      {/* Points / EOD Row */}
      {/* <PointsRow onPenalty={handleEndOfDay} onReset={handleReset} /> */}

      {/* Habit list - only show habits with today's record */}
      <FlatList
        data={habits.filter((h) => findDayRecord(h, todayKey()))}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HabitCard
            item={item}
            onIncrement={incrementHabit}
            onDecrement={decrementHabit}
            onToggleActive={toggleHabitActive}
          />
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 40, color: "#666" }}>
            No habits yet. Add one!
          </Text>
        }
        // ensure FlatList re-renders when history changes:
        extraData={habits}
      />

      {/* Add Habit Modal */}
      <AddHabitModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onCreate={createHabit}
        titleInput={titleInput}
        setTitleInput={setTitleInput}
        targetInput={targetInput}
        setTargetInput={setTargetInput}
        pointsInput={pointsInput}
        setPointsInput={setPointsInput}
        typeValue={typeValue}
        setTypeValue={setTypeValue}
      />

      {/* Help Modal */}
      <Modal visible={showHelp} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <ScrollView>
              <Text
                style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}
              >
                Help / How It Works
              </Text>

              <Text style={styles.helpParagraph}>
                • Positive habits add points when you reach your target.
              </Text>
              <Text style={styles.helpParagraph}>
                • Negative habits subtract points when you reach their limit.
              </Text>
              <Text style={styles.helpParagraph}>
                • End-of-day check calculates today's earned/deducted points and
                updates streaks.
              </Text>
              <Text style={styles.helpParagraph}>
                • Reset sets today's count to zero (creates today's record if
                needed).
              </Text>
            </ScrollView>

            <TouchableOpacity
              style={[styles.primaryBtn, { marginTop: 12 }]}
              onPress={() => setShowHelp(false)}
            >
              <Text style={styles.primaryText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.fabBtn}
        onPress={() => setShowAddModal(true)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Floating Help Button */}
      <TouchableOpacity
        style={styles.helpBtn}
        onPress={() => setShowHelp(true)}
      >
        <Text style={styles.helpText}>?</Text>
      </TouchableOpacity>
    </View>
  );
}
