// components/HabitCard.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "../styles";
import { Habit } from "../types";
import { todayKey, findDayRecord } from "../utils";

type Props = {
  item: Habit;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onToggleActive: (id: string) => void;
};

export default function HabitCard({
  item,
  onIncrement,
  onDecrement,
  onToggleActive,
}: Props) {
  const today = todayKey();
  const rec = findDayRecord(item, today) || { date: today, count: 0 };
  const met = rec.count >= item.targetPerDay;

  // label to show positive/negative
  const typeLabel = item.type === "positive" ? "+" : "-";

  return (
    <View style={styles.habitCard}>
      <View style={{ flex: 1 }}>
        <Text style={styles.habitTitle}>
          {item.title} {item.type === "negative" ? " (Bad)" : ""}
        </Text>
        <Text style={styles.habitMeta}>
          Target/day: {item.targetPerDay} · Points: {item.pointsPerCompletion}
        </Text>
        <Text style={styles.habitMeta}>
          Today: {rec.count} · Streak: {item.streak}
        </Text>
      </View>

      <View style={{ alignItems: "flex-end" }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity
            onPress={() => onDecrement(item.id)}
            style={styles.smallBtn}
          >
            <Text style={styles.smallBtnText}>-</Text>
          </TouchableOpacity>

          <View style={{ width: 8 }} />

          <TouchableOpacity
            onPress={() => onIncrement(item.id)}
            style={[styles.smallBtn, met ? styles.smallBtnDone : {}]}
          >
            <Text style={styles.smallBtnText}>{met ? "✓" : typeLabel}</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 8 }} />

        <TouchableOpacity
          onPress={() => onToggleActive(item.id)}
          style={styles.smallGhostBtn}
        >
          <Text style={{ fontSize: 12 }}>
            {item.active ? "Active" : "Paused"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
