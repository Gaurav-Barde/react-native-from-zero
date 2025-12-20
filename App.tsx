import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import Chapter01 from "./chapters/chapter-01-core-components";

export default function App() {
  const ACTIVE_CHAPTER = "CHAPTER_01";

  switch (ACTIVE_CHAPTER) {
    case "CHAPTER_01":
      return <Chapter01 />;

    default:
      return null;
  }
}
