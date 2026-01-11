import { Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { createMobileStyles } from "@shiftasa/design-system/mobile";

const styles = createMobileStyles();

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Shiftasa</Text>
        <Text style={styles.subtitle}>班次管理系统</Text>
        <Text style={styles.body}>
          优雅的多租户班次管理解决方案
        </Text>
      </View>
      <StatusBar style="light" />
    </View>
  );
}
