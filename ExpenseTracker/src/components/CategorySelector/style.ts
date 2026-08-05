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
    marginBottom: 10,
  },

  categoriesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  categoryButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,

    borderWidth: 1,
    borderColor: Colors.gray,

    borderRadius: 25,

    backgroundColor: Colors.background,
  },

  selectedCategoryButton: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  categoryText: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: "500",
  },

  selectedCategoryText: {
    color: "#FFFFFF",
  },
});

export default styles;