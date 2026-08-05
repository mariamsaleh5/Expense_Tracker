import { StyleSheet } from "react-native";
import Colors from "../../../constants/color";

const styles = StyleSheet.create({
  container: {
    position: "absolute",

    bottom: 25,
    right: 20,

    width: 60,
    height: 60,

    borderRadius: 30,

    backgroundColor: Colors.primary,

    justifyContent: "center",
    alignItems: "center",

    elevation: 6,
  },
});

export default styles;