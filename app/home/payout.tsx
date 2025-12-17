import React from "react";
import { View, Text, StyleSheet, FlatList, StatusBar } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// 1. Setup Dummy Data matching the screenshot
const TRANSACTIONS = [
  { id: "1", amount: "₹1,200", date: "Sept 2, 2025", status: "Completed" },
  { id: "2", amount: "₹800", date: "Aug 25, 2025", status: "Processing" },
  { id: "3", amount: "₹1,500", date: "Aug 21, 2025", status: "Completed" },
  { id: "4", amount: "₹1100", date: "Aug 15, 2025", status: "Completed" },
  { id: "5", amount: "₹950", date: "Aug 13, 2025", status: "Completed" },
  { id: "6", amount: "₹1000", date: "Aug 21, 2025", status: "Completed" },
];

const TransactionListScreen = () => {
  // 2. Render Item Component
  const renderItem = ({ item }: { item: any }) => {
    const isCompleted = item.status === "Completed";

    // Dynamic styles for the badge
    const badgeBackgroundColor = isCompleted ? "#66FF66" : "#FFCC00";

    return (
      <View style={styles.card}>
        {/* Left Side: Amount and Date */}
        <View style={styles.infoContainer}>
          <Text style={styles.amountText}>{item.amount}</Text>
          <Text style={styles.dateText}>{item.date}</Text>
        </View>

        {/* Right Side: Status Badge */}
        <View style={[styles.badge, { backgroundColor: badgeBackgroundColor }]}>
          <Text style={styles.badgeText}>{item.status}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
        <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

        <FlatList
          data={TRANSACTIONS}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

// 3. Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA", // Light gray background
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 16,
    marginBottom: 16, // Space between cards
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",

    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,

    // Shadow for Android
    elevation: 3,
  },
  infoContainer: {
    flexDirection: "column",
    justifyContent: "center",
    gap: 6, // Adds space between Amount and Date
  },
  amountText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1A1A1A",
  },
  dateText: {
    fontSize: 14,
    color: "#9E9E9E", // Light gray text
  },
  badge: {
    borderRadius: 4,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignSelf: "flex-start", // Prevents badge from stretching
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#1A1A1A",
  },
});

export default TransactionListScreen;
