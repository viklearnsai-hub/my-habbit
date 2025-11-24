// components/PointsRow.tsx
import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { styles } from "../styles";

type Props = {
  onPenalty: () => void;
  onReset: () => void;
};

export default function PointsRow({ onPenalty, onReset }: Props) {
  return (
    <View style={styles.pointsRow}>
      <TouchableOpacity onPress={onPenalty} style={styles.warnBtn}>
        <Text style={{ color: "white" }}>End-of-day Check</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onReset} style={styles.secondaryBtn}>
        <Text>Reset</Text>
      </TouchableOpacity>
    </View>
  );
}
