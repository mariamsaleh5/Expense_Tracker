import { View, Text ,FlatList} from 'react-native'
import React, { useState } from 'react'
import Header from '../../components/header'
import ExpenseCard from '../../components/expensecard'
import SearchBar from '@/src/components/Searchbar/searchbar';
import EmptyState from '@/src/components/emptyspace/emptyspace';
import { SafeAreaView, StatusBar } from "react-native";
import Colors from "../../../constants/color";
export default function homescreen() {
  const [search, setSearch] = useState("");

  const expenses = [
  {
    id: "1",
    title: "Pizza",
    amount: 120,
    category: "Food",
    date: "Today",
  },
  {
    id: "2",
    title: "Uber",
    amount: 70,
    category: "Transport",
    date: "Yesterday",
  },
  {
    id: "3",
    title: "T-Shirt",
    amount: 300,
    category: "Shopping",
    date: "25 Jul",
  },
  
];
  const filteredExpenses = expenses.filter((expense)=>{
    return expense.title.toLowerCase().includes(search.toLowerCase());
  });
  return (
    <SafeAreaView>
         <StatusBar
        barStyle="light-content"
        backgroundColor={Colors.primary}
      />
    <SearchBar
  value={search}
  onChangeText={setSearch}
/>
{filteredExpenses.length === 0 ? (<EmptyState/>):(   <FlatList 
    data={filteredExpenses}
    renderItem={({item})=>(
      <ExpenseCard 
        title={item.title}
        amount={item.amount}
        category={item.category}
        date={item.date}
      />
    )}/>)}
 
    </SafeAreaView>
  )
}