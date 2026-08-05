import { StyleSheet } from "react-native";
import Colors from "../../../constants/color";

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,

    paddingVertical: 16,

    borderRadius: 12,

    alignItems: "center",

    marginTop: 30,
  },

  disabledButton: {
    backgroundColor: Colors.gray,
  },

  buttonText: {
    color: "#fff",

    fontSize: 18,

    fontWeight: "600",
  },
});

export default styles;