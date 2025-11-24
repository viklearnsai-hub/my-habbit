import React, { useState, useEffect } from "react";
import { View, Text } from "react-native";

export default function MidnightCountdown() {
  const [timeLeft, setTimeLeft] = useState<string>("00:00:00");

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const endOfDay = new Date(now);
      endOfDay.setHours(0, 0, 0, 0); // 4:26 PM

      // If we've already passed 4:26 PM today, set for tomorrow
      if (endOfDay <= now) {
        endOfDay.setDate(endOfDay.getDate() + 1);
      }

      const diff = endOfDay.getTime() - now.getTime();

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(
        `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
          2,
          "0"
        )}:${String(seconds).padStart(2, "0")}`
      );
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View
      style={{
        paddingHorizontal: 16,
        paddingVertical: 8,
        alignItems: "flex-end",
      }}
    >
      <Text style={{ fontSize: 12, color: "#999", marginBottom: 4 }}>
        End of Day in:
      </Text>
      <Text style={{ fontSize: 20, fontWeight: "bold", color: "#FF6B6B" }}>
        {timeLeft}
      </Text>
    </View>
  );
}
