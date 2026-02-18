import { View, Text, StyleSheet, SafeAreaView, ScrollView } from "react-native";

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Navbar */}
      <View style={styles.navbar}>
        <Text style={styles.navText}>Jira Lites</Text>
      </View>

      {/* Board */}
      <ScrollView style={styles.board}>
        <View style={styles.box}>
          <Text style={styles.boxTitle}>To Do</Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.boxTitle}>In Progress</Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.boxTitle}>In Review</Text>
        </View>

        <View style={styles.box}>
          <Text style={styles.boxTitle}>Done</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  navbar: {
    height: 60,
    backgroundColor: "#0052CC",
    justifyContent: "center",
    alignItems: "center",
  },
  navText: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
  },
  board: {
    padding: 15,
  },
  box: {
    backgroundColor: "#F4F5F7",
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 3,
  },
  boxTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#172B4D",
  },
});