import { ScrollView, StyleSheet, Text } from "react-native";
import React from "react";
import BasicComponents from "./examples/BasicComponents";
import { styles } from "./styles";

const index = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Chapter 01 – Core Components</Text>
      <BasicComponents />
    </ScrollView>
  );
};

export default index;
