import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "./cardstyle";
import Colors from "../../constants/color";

type ExpenseCardProps = {
  title: string;
  amount: number;
  category: string;
  date: string;
};

export default function ExpenseCard({
  title,
  amount,
  category,
  date,
}: ExpenseCardProps) {
  return (
    <View style={styles.container}>
      {/* Left Side */}
      <View style={styles.leftSection}>
        <View style={styles.iconContainer}>
          <Ionicons
            name="wallet-outline"
            size={24}
            color={Colors.primary}
          />
        </View>

        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.category}>{category}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
      </View>

      {/* Right Side */}
      <Text style={styles.amount}>${amount}</Text>
    </View>
  );
}