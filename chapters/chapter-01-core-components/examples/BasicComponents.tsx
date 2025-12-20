import { View, Text, StyleSheet, Image, TextInput } from "react-native";
import React from "react";

const BasicComponents = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Some text</Text>
      <View>
        <Text style={styles.text}>Some more text</Text>
        <Image
          source={{ uri: "https://reactnative.dev/docs/assets/p_cat2.png" }}
          style={styles.image}
        />
        <TextInput defaultValue="You can type in me" style={styles.textInput} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
  },
  text: {
    fontSize: 16,
  },
  image: {
    width: 200,
    height: 200,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "black",
    padding: 10,
  },
});

export default BasicComponents;
