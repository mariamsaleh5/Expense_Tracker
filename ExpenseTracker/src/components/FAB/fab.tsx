import { Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "./style";
import Colors from "../../../constants/color";

type FloatingButtonProps = {
  onPress: () => void;
};

export default function FloatingButton({
  onPress,
}: FloatingButtonProps) {
  return (
    <Pressable
      style={styles.container}
      onPress={onPress}
    >
      <Ionicons
        name="add"
        size={30}
        color={Colors.background}
      />
    </Pressable>
  );
}