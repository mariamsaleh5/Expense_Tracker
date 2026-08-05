import { StyleSheet } from "react-native";
import Colors from "../../../constants/color";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: Colors.card,

    marginHorizontal: 16,
    marginVertical: 10,

    paddingHorizontal: 15,
    paddingVertical: 12,

    borderRadius: 12,

    elevation: 2,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    color: Colors.text,
    fontSize: 16,
  },
});

export default styles;