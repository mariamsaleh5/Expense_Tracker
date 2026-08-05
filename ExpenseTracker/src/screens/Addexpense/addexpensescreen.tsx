import { View, Text } from 'react-native'
import React from 'react'
import {useState} from 'react'
import Header from '../../components/header'
import FormInput from '../../components/Forminput/forminput'
import CategorySelector from '../../components/CategorySelector/categoryselector'
import DatePicker from '../../components/DatePicker/DatePicker'
import CustomButton from '@/src/components/Custombutton/custombutton'
import { Alert } from "react-native";
export default function addexpensescreen() {
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const[note, setNote] = useState("");
  const [date, setDate] = useState(new Date());
  const handleSave = () => {
    const handleSave = () => {
  if (title.trim() === "") {
    Alert.alert("Error", "Please enter a title.");
    return;
  }

  if (amount.trim() === "") {
    Alert.alert("Error", "Please enter an amount.");
    return;
  }

  if (isNaN(Number(amount))) {
    Alert.alert("Error", "Amount must be a number.");
    return;
  }

  if (Number(amount) <= 0) {
    Alert.alert("Error", "Amount must be greater than zero.");
    return;
  }

  if (category === "") {
    Alert.alert("Error", "Please select a category.");
    return;
  }

  console.log({
    title,
    amount: Number(amount),
    category,
    date,
    note,
  });
};
};
  return (
    <View>
        <Header title="Add Expense" subtitle="Manage your expenses"/>
      <Text>addexpensescreen</Text>
      <FormInput
        label="Title"
        placeholder="Enter expense title"
        value={title}
        onChangeText={setTitle}
      />
      <FormInput
        label="Amount"
        placeholder="Enter expense amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />
      <FormInput
        label="Note"
        placeholder="Enter expense note"
        value={note}
        onChangeText={setNote}
      />
      <DatePicker
    date={date}
    onChangeDate={setDate}
/>
      <CategorySelector
        selectedCategory={category}
        onSelectCategory={setCategory}
      />
     <CustomButton
  title="Save Expense"
  onPress={handleSave}
/>
    </View>
  )
}