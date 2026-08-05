import { StyleSheet } from "react-native";
import Colors from "../../constants/color";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    backgroundColor: Colors.card,

    padding: 16,

    marginHorizontal: 16,
    marginVertical: 8,

    borderRadius: 12,

    elevation: 3,
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconContainer: {
    width: 50,
    height: 50,

    borderRadius: 25,

    backgroundColor: "#EEF4FF",

    justifyContent: "center",
    alignItems: "center",

    marginRight: 12,
  },

  title: {
    fontSize: 16,
    fontWeight: "600",

    color: Colors.text,
  },

  category: {
    fontSize: 13,

    color: Colors.gray,

    marginTop: 3,
  },

  date: {
    fontSize: 12,

    color: Colors.gray,

    marginTop: 2,
  },

  amount: {
    fontSize: 18,
    fontWeight: "bold",

    color: Colors.primary,
  },
});

export default styles;