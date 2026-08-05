import { StyleSheet } from "react-native";
import Colors from "../../../constants/color";

const styles = StyleSheet.create({
  container: {
    flex: 1,

    justifyContent: "center",
    alignItems: "center",

    paddingHorizontal: 30,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",

    color: Colors.text,

    marginTop: 20,
  },

  subtitle: {
    fontSize: 16,

    color: Colors.gray,

    marginTop: 10,

    textAlign: "center",
  },
});

export default styles;