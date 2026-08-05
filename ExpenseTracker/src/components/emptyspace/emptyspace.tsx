import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../../../constants/color";
import styles from "./style";

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="wallet-outline"
        size={80}
        color={Colors.gray}
      />

      <Text style={styles.title}>
        No expenses yet
      </Text>

      <Text style={styles.subtitle}>
        Tap + to add your first expense
      </Text>
    </View>
  );
}