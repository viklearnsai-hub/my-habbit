// components/AddHabitModal.tsx
import React from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  GestureResponderEvent,
} from "react-native";
import { styles } from "../styles";

type Props = {
  visible: boolean;
  onClose: () => void;
  onCreate: () => void;

  titleInput: string;
  setTitleInput: (v: string) => void;

  targetInput: string;
  setTargetInput: (v: string) => void;

  pointsInput: string;
  setPointsInput: (v: string) => void;

  typeValue: "positive" | "negative";
  setTypeValue: (t: "positive" | "negative") => void;
};

export default function AddHabitModal({
  visible,
  onClose,
  onCreate,
  titleInput,
  setTitleInput,
  targetInput,
  setTargetInput,
  pointsInput,
  setPointsInput,
  typeValue,
  setTypeValue,
}: Props) {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalBackdrop}>
        <View style={styles.modalCard}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>New Habit</Text>

          <TextInput
            placeholder="Habit name"
            value={titleInput}
            onChangeText={setTitleInput}
            style={styles.input}
          />

          <TextInput
            placeholder="Target per day (1)"
            keyboardType="number-pad"
            value={targetInput}
            onChangeText={setTargetInput}
            style={styles.input}
          />

          <TextInput
            placeholder="Points per completion (10)"
            keyboardType="number-pad"
            value={pointsInput}
            onChangeText={setPointsInput}
            style={styles.input}
          />

          {/* Type selector */}
          <View style={styles.typeRow}>
            <TouchableOpacity
              onPress={() => setTypeValue("positive")}
              style={[
                styles.typeBtn,
                typeValue === "positive" ? styles.typeBtnActivePositive : {},
              ]}
            >
              <Text style={styles.typeBtnText}>Positive</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setTypeValue("negative")}
              style={[
                styles.typeBtn,
                typeValue === "negative" ? styles.typeBtnActiveNegative : {},
              ]}
            >
              <Text style={styles.typeBtnText}>Negative</Text>
            </TouchableOpacity>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "flex-end",
              marginTop: 12,
            }}
          >
            <TouchableOpacity onPress={onClose} style={styles.ghostBtn}>
              <Text>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={onCreate} style={styles.primaryBtn}>
              <Text style={styles.primaryText}>Create</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
