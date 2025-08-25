import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: 320,
    backgroundColor: "#2C2C2E",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#007AFF",
    textAlign: "center",
    marginBottom: 15,
  },
  option: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#444",
  },
  optionText: {
    fontSize: 16,
    color: "#FFFFFF",
    textAlign: "center",
  },
  cancel: {
    marginTop: 15,
    paddingVertical: 14,
    backgroundColor: "#444",
    borderRadius: 8,
    alignItems: "center",
  },
  cancelText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
