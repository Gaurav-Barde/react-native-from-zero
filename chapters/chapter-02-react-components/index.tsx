import { ScrollView, Text } from "react-native";
import React from "react";
import { styles } from "./styles";
import MyFirstComponent from "./examples/MyFirstComponent";

const index = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Chapter 02 – React Components</Text>
      <MyFirstComponent />
    </ScrollView>
  );
};

export default index;
