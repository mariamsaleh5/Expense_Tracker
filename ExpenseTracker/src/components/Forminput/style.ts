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

  input: {
    height: 50,

    borderWidth: 1,
    borderColor: Colors.gray,

    borderRadius: 10,

    paddingHorizontal: 15,

    fontSize: 16,

    color: Colors.text,

    backgroundColor: Colors.background,
  },
});

export default styles;