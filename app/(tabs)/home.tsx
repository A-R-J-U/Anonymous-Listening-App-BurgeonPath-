import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Switch,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

export default function App() {
  const [isAvailable, setIsAvailable] = useState(true);

  // Dummy data for the bar chart
  const chartData = [30, 50, 40, 70, 15, 15, 35, 40, 60];

  // Helper to render stars
  const renderStars = (rating :any) => {
    let stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={{ color: '#333', fontSize: 14 }}>
          {i <= rating ? '★' : '☆'}
        </Text>
      );
    }
    return <View style={{ flexDirection: 'row' }}>{stars}</View>;
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" />
        
        {/* --- Header --- */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Listener #4521</Text>
          <View style={styles.headerRight}>
            <Text style={styles.availableText}>Available</Text>
            <Switch
              trackColor={{ false: '#767577', true: '#34C759' }} // Green color
              thumbColor={'#f4f3f4'}
              ios_backgroundColor="#3e3e3e"
              onValueChange={() => setIsAvailable(!isAvailable)}
              value={isAvailable}
            />
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.contentContainer}>
          
          {/* --- Stats Row --- */}
          <View style={styles.statsRow}>
            {/* Card 1 */}
            <TouchableOpacity style={styles.statCard} onPress={()=> router.push("/home/earnings")}>
              <Text style={styles.statLabel}>Total Earnings</Text>
              <Text style={styles.statValue}>₹4,500</Text>
            </TouchableOpacity>

            {/* Card 2 */}
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Sessions</Text>
              <Text style={styles.statValue}>12</Text>
            </View>

            {/* Card 3 */}
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>Rating</Text>
              <View style={{ marginTop: 4 }}>
                {renderStars(4)}
              </View>
            </View>
          </View>

          {/* --- Session Trend Chart --- */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Session Trend (7 days)</Text>
            <View style={styles.chartContainer}>
              {/* Custom CSS Bar Chart */}
              <View style={styles.chartBarsRow}>
                {chartData.map((height, index) => (
                  <View key={index} style={styles.barWrapper}>
                    <View style={[styles.bar, { height: height, opacity: 0.8 }]} />
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* --- Action Button --- */}
          <TouchableOpacity style={styles.actionButton} onPress={()=> router.push("/home/availability")}>
            <Text style={styles.actionButtonText}>Set My Availability</Text>
          </TouchableOpacity>

          {/* --- Next Bookings --- */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Next Bookings</Text>
            
            <View style={styles.bookingItem}>
              <Text style={styles.bookingText}>Today 2:00 PM - User#892</Text>
            </View>
            
            <View style={styles.bookingItem}>
              <Text style={styles.bookingText}>Today 4:30 PM - User#749</Text>
            </View>

            <View style={styles.bookingItem}>
              <Text style={styles.bookingText}>Tomorrow 3:15 PM - User#919</Text>
            </View>
          </View>

        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  availableText: {
    marginRight: 10,
    color: '#333',
    fontSize: 14,
  },
  
  // Content
  contentContainer: {
    padding: 20,
    paddingBottom: 40, // Extra padding at bottom for scrolling
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: '#fff',
    width: '31%', 
    padding: 10,
    borderRadius: 8,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Shadow for Android
    elevation: 3,
    justifyContent: 'center',
  },
  statLabel: {
    fontSize: 11,
    color: '#333',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },

  // Section Cards (Chart & Bookings)
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 15,
    color: '#333',
  },

  // Chart (Simulated)
  chartContainer: {
    backgroundColor: '#E0E0E0',
    height: 120,
    borderRadius: 12,
    justifyContent: 'flex-end',
    paddingBottom: 10,
    paddingHorizontal: 15,
  },
  chartBarsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: '100%',
  },
  barWrapper: {
    width: 20,
    alignItems: 'center',
  },
  bar: {
    width: 18,
    backgroundColor: '#222',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },

  // Button
  actionButton: {
    backgroundColor: '#00C4C4',
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#00C4C4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },

  // Bookings List
  bookingItem: {
    backgroundColor: '#D9D9D9',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 6,
    marginBottom: 10,
  },
  bookingText: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
  },
});