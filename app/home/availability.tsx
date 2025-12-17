import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
  StatusBar,
} from "react-native";
// 1. Import from safe-area-context
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

const COLORS = {
  primary: "#00C4C4",
  available: "#10B981",
  booked: "#8E8E93",
  unavailableBorder: "#D1D5DB",
  textPrimary: "#1F2937",
  textSecondary: "#6B7280",
  background: "#F9FAFB",
  white: "#FFFFFF",
};

const DAYS_OF_WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const generateCalendarData = () => {
  const days = [];
  days.push({ id: "empty-1", day: "", status: "none" });
  for (let i = 1; i <= 30; i++) {
    let status = "none";
    if (i === 9 || i === 13) status = "available";
    if (i >= 10 && i <= 12) status = "booked";
    days.push({ id: `day-${i}`, day: i, status });
  }
  for (let i = 1; i <= 4; i++) {
    days.push({ id: `next-${i}`, day: i, status: "faded" });
  }
  return days;
};

export default function SetAvailabilityScreen() {
  const calendarData = generateCalendarData();

  const renderCalendarDay = (item: any, index: any) => {
    const isAvailable = item.status === "available";
    const isBooked = item.status === "booked";
    const isFaded = item.status === "faded";

    const bgStyle = isAvailable
      ? styles.dayAvailable
      : isBooked
      ? styles.dayBooked
      : null;

    const textStyle =
      isAvailable || isBooked
        ? styles.dayTextWhite
        : isFaded
        ? styles.dayTextFaded
        : styles.dayText;

    if (item.day === "") {
      return <View key={index} style={styles.dayContainer} />;
    }

    return (
      <View key={index} style={styles.dayContainer}>
        <TouchableOpacity
          style={[styles.dayButton, bgStyle]}
          disabled={item.status === "faded"}
        >
          <Text style={textStyle}>{item.day}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    // 2. Use SafeAreaView with edges.
    // We set background to white so the status bar area looks white (like the header).
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* Main Content - Grey Background */}
      <View style={styles.mainContainer}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.calendarCard}>
            <View style={styles.calendarControls}>
              <TouchableOpacity style={styles.controlArrow}>
                <Text style={styles.arrowText}>‹</Text>
              </TouchableOpacity>

              <View style={styles.dropdownContainer}>
                <TouchableOpacity style={styles.dropdown}>
                  <Text style={styles.dropdownText}>Sep</Text>
                  <Text style={styles.dropdownIcon}>⌄</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.dropdown, { width: 80 }]}>
                  <Text style={styles.dropdownText}>2025</Text>
                  <Text style={styles.dropdownIcon}>⌄</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.controlArrow}>
                <Text style={styles.arrowText}>›</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.weekRow}>
              {DAYS_OF_WEEK.map((day) => (
                <Text key={day} style={styles.weekText}>
                  {day}
                </Text>
              ))}
            </View>

            <View style={styles.daysGrid}>
              {calendarData.map((item, index) =>
                renderCalendarDay(item, index)
              )}
            </View>
          </View>

          <View style={styles.legendContainer}>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendIcon,
                  { backgroundColor: COLORS.available, borderWidth: 0 },
                ]}
              />
              <Text style={styles.legendText}>Available</Text>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendIcon,
                  { borderColor: COLORS.unavailableBorder },
                ]}
              />
              <Text style={styles.legendText}>Unavailable</Text>
            </View>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendIcon,
                  { backgroundColor: COLORS.booked, borderWidth: 0 },
                ]}
              />
              <Text style={styles.legendText}>Booked</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionButtonText}>Edit Today's Schedule</Text>
          </TouchableOpacity>

          {/* Bottom spacing for scrolling */}
          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white, // Matches Header
  },
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.background, // Grey body
  },
  content: {
    padding: 20,
  },
  calendarCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 24,
  },
  calendarControls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  controlArrow: {
    padding: 8,
  },
  arrowText: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.textPrimary,
  },
  dropdownContainer: {
    flexDirection: "row",
    gap: 10,
  },
  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    width: 70,
  },
  dropdownText: {
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  dropdownIcon: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  weekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  weekText: {
    width: (width - 72) / 7,
    textAlign: "center",
    fontSize: 12,
    color: "#9CA3AF",
    fontWeight: "500",
  },
  daysGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  dayContainer: {
    width: (width - 72) / 7,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  dayButton: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },
  dayAvailable: {
    backgroundColor: COLORS.available,
  },
  dayBooked: {
    backgroundColor: COLORS.booked,
  },
  dayText: {
    color: COLORS.textPrimary,
    fontSize: 15,
  },
  dayTextWhite: {
    color: COLORS.white,
    fontWeight: "600",
    fontSize: 15,
  },
  dayTextFaded: {
    color: "#D1D5DB",
    fontSize: 15,
  },
  legendContainer: {
    marginBottom: 24,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  legendIcon: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "transparent",
    marginRight: 12,
  },
  legendText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: "500",
  },
  actionButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  actionButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "600",
  },
});
