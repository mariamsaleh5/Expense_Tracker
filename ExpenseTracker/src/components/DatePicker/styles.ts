import { StyleSheet } from "react-native";
import Colors from "../../../constants/color";

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: 8,
  },

  dateButton: {
    flexDirection: "row",
    alignItems: "center",

    borderWidth: 1,
    borderColor: Colors.gray,
    borderRadius: 10,

    paddingVertical: 14,
    paddingHorizontal: 15,

    backgroundColor: Colors.background,
  },

  dateText: {
    marginLeft: 10,
    fontSize: 16,
    color: Colors.text,
  },
});

export default styles;