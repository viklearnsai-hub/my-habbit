import React from "react";
import { View, Text } from "react-native";
import { styles } from "../styles";

type Props = {
  points: number;
  level: string;
};

export default function LevelProgressBar({ points, level }: Props) {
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

  // Find current level index
  const currentLevelIndex = levels.findIndex((l) => l.name === level);
  const currentLevelMin = levels[currentLevelIndex].minPoints;
  const nextLevelMin =
    currentLevelIndex < levels.length - 1
      ? levels[currentLevelIndex + 1].minPoints
      : levels[currentLevelIndex].minPoints + 1000;

  // Calculate progress percentage - clamp between 0 and 100
  const pointsInCurrentLevel = Math.max(0, points - currentLevelMin);
  const pointsNeededForNextLevel = nextLevelMin - currentLevelMin;
  const progressPercentage = Math.min(
    100,
    Math.max(0, (pointsInCurrentLevel / pointsNeededForNextLevel) * 100)
  );

  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
      {/* Level and Points */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "bold", color: "#333" }}>
          {level}
        </Text>
        <Text style={{ fontSize: 14, color: "#666" }}>
          {points} / {nextLevelMin} pts
        </Text>
      </View>

      {/* Progress Bar */}
      <View
        style={{
          height: 8,
          backgroundColor: "#e0e0e0",
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            height: "100%",
            width: `${progressPercentage}%`,
            backgroundColor: "#4CAF50",
          }}
        />
      </View>

      {/* Progress Text */}
      <Text style={{ fontSize: 12, color: "#999", marginTop: 4 }}>
        {Math.round(progressPercentage)}% to{" "}
        {levels[Math.min(currentLevelIndex + 1, levels.length - 1)].name}
      </Text>
    </View>
  );
}
