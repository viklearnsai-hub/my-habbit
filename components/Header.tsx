// components/Header.tsx
import React from "react";
import { View, Text } from "react-native";
import { styles } from "../styles";
import LevelProgressBar from "./LevelProgressBar";
import MidnightCountdown from "./MidnightCountdown";

type Props = {
  points: number;
  level: string;
};

export default function Header({ points, level }: Props) {
  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.title}>Habbit — Gamified Tracker</Text>
        <View style={{ alignItems: "flex-end" }}>
          <Text style={{ fontWeight: "700" }}>Points: {points}</Text>
          <Text style={{ color: "#555" }}>Level: {level}</Text>
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <View style={{ flex: 1 }}>
          <LevelProgressBar points={points} level={level} />
        </View>
        <MidnightCountdown />
      </View>
    </View>
  );
}
