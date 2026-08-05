import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Colors from "../../constants/color";
   type HeaderProps = {
        title: string,
        subtitle?: string

    }
export default function header({title,subtitle}:HeaderProps) {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      {subtitle && (
        <Text style={styles.subtitle}>
          {subtitle}
        </Text>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.primary,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },

  subtitle: {
    fontSize: 14,
    color: "white",
    marginTop: 5,
  },
});