import { View, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "./style";
import Colors from "../../../constants/color";

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
};

export default function SearchBar({
  value,
  onChangeText,
}: SearchBarProps) {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search"
        size={22}
        color={Colors.gray}
      />

      <TextInput
        style={styles.input}
        placeholder="Search expenses..."
        placeholderTextColor={Colors.gray}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}