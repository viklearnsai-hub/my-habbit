// styles.ts
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },

  header: {
    paddingTop: 48,
    paddingBottom: 12,
    paddingHorizontal: 20,
    backgroundColor: "#f2f2f2",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { fontSize: 20, fontWeight: "700" },

  pointsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    paddingHorizontal: 20,
  },
  warnBtn: { backgroundColor: "#ef4444", padding: 8, borderRadius: 8 },
  secondaryBtn: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  habitCard: {
    backgroundColor: "#fff",
    marginHorizontal: 12,
    marginVertical: 8,
    padding: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },
  habitTitle: { fontSize: 16, fontWeight: "700" },
  habitMeta: { color: "#555", marginTop: 4 },

  smallBtn: {
    backgroundColor: "#e6f7ff",
    padding: 10,
    borderRadius: 8,
    minWidth: 48,
    alignItems: "center",
  },
  smallBtnDone: { backgroundColor: "#d1fad7" },
  smallBtnText: { fontWeight: "700" },
  smallGhostBtn: { marginTop: 4, padding: 6 },

  primaryBtn: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 10,
    marginLeft: 8,
  },
  primaryText: { color: "white", fontWeight: "700" },

  modalBackdrop: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  modalCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    elevation: 4,
  },
  input: {
    backgroundColor: "#f3f4f6",
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
  },
  ghostBtn: { padding: 12, marginRight: 8, borderRadius: 10 },

  fabBtn: {
    position: "absolute",
    right: 20,
    bottom: 40,
    width: 60,
    height: 60,
    backgroundColor: "#2563eb",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },
  fabText: { color: "white", fontSize: 32, marginTop: -2 },

  helpBtn: {
    position: "absolute",
    left: 20,
    bottom: 40,
    width: 50,
    height: 50,
    backgroundColor: "#10b981",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },
  helpText: { color: "white", fontSize: 28, fontWeight: "800" },

  // small helpers used in AddHabitModal for type selector
  typeRow: { flexDirection: "row", marginTop: 12 },
  typeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#e5e7eb",
    borderRadius: 8,
    marginRight: 8,
  },
  typeBtnActive: { backgroundColor: "#10b981" },
  typeBtnText: { color: "#fff", fontWeight: "700" },

  helpParagraph: {
    marginBottom: 6,
    color: "#444",
    fontSize: 14,
  },
  typeBtnActivePositive: {
    backgroundColor: "#10b981", // green
  },

  typeBtnActiveNegative: {
    backgroundColor: "#ef4444", // red
  },
});
