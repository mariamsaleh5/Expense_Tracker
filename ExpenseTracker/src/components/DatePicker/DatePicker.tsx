import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";

import styles from "./styles";

type DatePickerProps = {
  date: Date;
  onChangeDate: (date: Date) => void;
};

export default function DatePicker({
  date,
  onChangeDate,
}: DatePickerProps) {
  const [showPicker, setShowPicker] = useState(false);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowPicker(false);

    if (selectedDate) {
      onChangeDate(selectedDate);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Date</Text>

      <Pressable
        style={styles.dateButton}
        onPress={() => setShowPicker(true)}
      >
        <Ionicons
          name="calendar-outline"
          size={20}
          color="#2563EB"
        />

        <Text style={styles.dateText}>
          {date.toLocaleDateString()}
        </Text>
      </Pressable>

      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={handleDateChange}
        />
      )}
    </View>
  );
}