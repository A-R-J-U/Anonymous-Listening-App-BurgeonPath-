import React from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

const DashboardScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* --- Card 1: Total Balance --- */}
        <View style={styles.card}>
          <Text style={styles.label}>Total Balance</Text>
          <Text style={styles.balanceText}>₹4,500.00</Text>

          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Withdraw Funds</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push("/home/payout")}
          >
            <Text style={styles.actionButtonText}>View Payout History</Text>
          </TouchableOpacity>
        </View>

        {/* --- Card 2: Performance Metrics --- */}
        <View style={styles.card}>
          <Text style={[styles.label, styles.sectionTitle]}>
            Performance Metrics
          </Text>

          {/* Metric Item: Acceptance Rate */}
          <View style={styles.metricRow}>
            <View style={styles.metricHeader}>
              <Text style={styles.metricLabel}>Acceptance Rate</Text>
              <Text style={styles.metricValue}>92%</Text>
            </View>
            {/* Custom Progress Bar */}
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, { width: "92%" }]} />
            </View>
          </View>

          {/* Metric Item: Avg Session Duration */}
          <View style={styles.metricRow}>
            <View style={styles.metricHeader}>
              <Text style={styles.metricLabel}>Avg Session Duration</Text>
              <Text style={styles.metricValue}>38 min</Text>
            </View>
          </View>

          {/* Metric Item: User Feedback Score */}
          <View style={styles.metricRow}>
            <View style={styles.metricHeader}>
              <Text style={styles.metricLabel}>User Feedback Score</Text>
              <Text style={styles.metricValue}>4.8/5.0</Text>
            </View>
            <View style={styles.starContainer}>
              {/* Rendering 4 filled stars and 1 outline/half star */}
              <Text style={styles.starFilled}>★</Text>
              <Text style={styles.starFilled}>★</Text>
              <Text style={styles.starFilled}>★</Text>
              <Text style={styles.starFilled}>★</Text>
              <Text style={styles.starEmpty}>☆</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <DashboardScreen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA", // Light grey background for the screen
  },
  scrollContent: {
    padding: 16,
    paddingTop: 20,
  },
  // --- Card Styles ---
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    // iOS Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Android Elevation
    elevation: 3,
  },
  // --- Typography & General ---
  label: {
    fontSize: 14,
    color: "#4B5563", // Dark gray
    marginBottom: 8,
    fontWeight: "500",
  },
  balanceText: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827", // Almost black
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 15,
    marginBottom: 16,
    color: "#1F2937",
    fontWeight: "600",
  },
  // --- Buttons ---
  actionButton: {
    backgroundColor: "#E5E7EB", // Light gray button background
    borderRadius: 25, // Pill shape
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 12,
  },
  actionButtonText: {
    color: "#374151",
    fontWeight: "600",
    fontSize: 14,
  },
  // --- Metric Rows ---
  metricRow: {
    backgroundColor: "#E5E7EB", // Light gray background for items
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  metricHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  metricLabel: {
    fontSize: 13,
    fontWeight: "500",
    color: "#1F2937",
  },
  metricValue: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1F2937",
  },
  // --- Progress Bar ---
  progressBarBackground: {
    height: 6,
    backgroundColor: "#D1D5DB", // Darker gray for track
    borderRadius: 3,
    marginTop: 4,
    width: "100%",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#2563EB", // Blue
    borderRadius: 3,
  },
  // --- Stars ---
  starContainer: {
    flexDirection: "row",
    marginTop: 2,
  },
  starFilled: {
    color: "#1F2937", // Dark star
    fontSize: 16,
    marginRight: 2,
  },
  starEmpty: {
    color: "#6B7280", // Gray empty star
    fontSize: 16,
  },
});
