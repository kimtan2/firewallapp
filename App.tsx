import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';

const FireSymbol = () => {
  return (
    <View style={styles.fireSymbolContainer}>
      <Svg width="32" height="32" viewBox="0 0 32 32" style={styles.fireSymbolSvg}>
        <Path 
          d="M16 4C16 4 12 10 12 14C12 17.314 13.791 20 16 20C18.209 20 20 17.314 20 14C20 10 16 4 16 4Z" 
          fill="#FF6B00" 
        />
        <Path 
          d="M16 20C16 20 13.5 23 13.5 25C13.5 26.657 14.619 28 16 28C17.381 28 18.5 26.657 18.5 25C18.5 23 16 20 16 20Z" 
          fill="#FFD700" 
        />
      </Svg>
      <View style={styles.fireGlow}>
        <Svg width="32" height="32" viewBox="0 0 32 32">
          <Path 
            d="M16 4C16 4 12 10 12 14C12 17.314 13.791 20 16 20C18.209 20 20 17.314 20 14C20 10 16 4 16 4Z" 
            fill="#FF4500" 
            opacity="0.6"
          />
        </Svg>
      </View>
      <View style={styles.firePulse}>
        <Svg width="32" height="32" viewBox="0 0 32 32">
          <Circle cx="16" cy="16" r="14" fill="#FF6B00" opacity="0.2"/>
        </Svg>
      </View>
    </View>
  );
};

const VolleyballIcon = () => (
  <Svg width="32" height="32" viewBox="0 0 32 32">
    <Circle cx="16" cy="16" r="12" fill="white" stroke="#FFD700" strokeWidth="2"/>
    <Path d="M16 4 C16 4 10 10 10 16 C10 22 16 28 16 28" stroke="#FFD700" strokeWidth="1.5" fill="none"/>
    <Path d="M16 4 C16 4 22 10 22 16 C22 22 16 28 16 28" stroke="#FFD700" strokeWidth="1.5" fill="none"/>
    <Path d="M4 16 C4 16 10 16 16 16 C22 16 28 16 28 16" stroke="#FFD700" strokeWidth="1.5"/>
  </Svg>
);

// Icon components (simplified versions of Lucide icons)
const HomeIcon = ({ size = 24, color = '#666' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M9 22V12H15V22" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
);

const TrophyIcon = ({ size = 24, color = '#666' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M6 9H4.5C3.83696 9 3.20107 8.73661 2.73223 8.26777C2.26339 7.79893 2 7.16304 2 6.5C2 5.83696 2.26339 5.20107 2.73223 4.73223C3.20107 4.26339 3.83696 4 4.5 4H6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M18 9H19.5C20.163 9 20.7989 8.73661 21.2678 8.26777C21.7366 7.79893 22 7.16304 22 6.5C22 5.83696 21.7366 5.20107 21.2678 4.73223C20.7989 4.26339 20.163 4 19.5 4H18" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M6 9C6 10.6569 7.34315 12 9 12H15C16.6569 12 18 10.6569 18 9V4H6V9Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M12 12V15" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M8 21H16" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
);

const WindIcon = ({ size = 24, color = '#666' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M17.7 7.7C18.4 8.4 18.4 9.6 17.7 10.3L11.1 16.9C10.4 17.6 9.2 17.6 8.5 16.9C7.8 16.2 7.8 15 8.5 14.3L15.1 7.7C15.8 7 17 7 17.7 7.7Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M5 2H2V5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M22 2H19V5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M9.5 14.5L4.5 19.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M14.5 9.5L19.5 4.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
);

const TargetIcon = ({ size = 24, color = '#666' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Circle cx="12" cy="12" r="6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Circle cx="12" cy="12" r="2" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
);

const TrendingUpIcon = ({ size = 24, color = '#666' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M22 7L13.5 15.5L8.5 10.5L2 17" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M16 7H22V13" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
);

// Week Calendar View Component
const WeekCalendarView = () => {
  const today = new Date();
  const currentDay = today.getDay();

  // Get the start of the week (Sunday)
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - currentDay);

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    return {
      dayName: daysOfWeek[i],
      date: date.getDate(),
      isToday: i === currentDay,
      fullDate: date,
    };
  });

  // Get month and year for the current week
  const monthYear = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <View style={styles.calendarContainer}>
      <Text style={styles.calendarHeader}>{monthYear}</Text>
      <View style={styles.weekContainer}>
        {weekDays.map((day, index) => (
          <View
            key={index}
            style={[
              styles.dayItem,
              day.isToday && styles.dayItemToday
            ]}
          >
            <Text style={[
              styles.dayName,
              day.isToday && styles.dayNameToday
            ]}>
              {day.dayName}
            </Text>
            <Text style={[
              styles.dayDate,
              day.isToday && styles.dayDateToday
            ]}>
              {day.date}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

// Progress Screen Component
const ProgressScreen = () => {
  return (
    <ScrollView style={styles.mainContent} contentContainerStyle={styles.mainContentContainer}>
      <View style={styles.contentWrapper}>
        <Text style={styles.title}>Progress</Text>
        <Text style={styles.subtitle}>Track your training journey</Text>

        {/* Week Calendar */}
        <WeekCalendarView />

        {/* Progress content can be added below */}
        <View style={styles.cardsContainer}>
          <View style={[styles.card, styles.todayTrainingCard]}>
            <Text style={styles.cardTitle}>Weekly Summary</Text>
            <Text style={styles.cardSubtitle}>Your training progress this week</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const App = () => {
  const [activeTab, setActiveTab] = useState('home');

  const navItems = [
    { id: 'uniliga', icon: TrophyIcon, label: 'Uniliga' },
    { id: 'airbending', icon: WindIcon, label: 'Airbending' },
    { id: 'home', icon: HomeIcon, label: 'Home' },
    { id: 'skills', icon: TargetIcon, label: 'Skills' },
    { id: 'progress', icon: TrendingUpIcon, label: 'Progress' }
  ];

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#7F1D1D" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            {/* Replace './assets/logo.png' with your actual logo file path */}
            <Image
              source={require('./assets/logo.webp')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <View style={styles.headerRight}>
            <VolleyballIcon />
          </View>
        </View>
      </View>

      {/* Main Content */}
      {activeTab === 'progress' ? (
        <ProgressScreen />
      ) : (
        <ScrollView style={styles.mainContent} contentContainerStyle={styles.mainContentContainer}>
          <View style={styles.contentWrapper}>
            <Text style={styles.title}>Fire Nation</Text>
            <Text style={styles.subtitle}>Welcome to your volleyball training hub</Text>

            <View style={styles.cardsContainer}>
              <View style={[styles.card, styles.todayTrainingCard]}>
                <Text style={styles.cardTitle}>Today's Training</Text>
                <Text style={styles.cardSubtitle}>Ready to ignite your skills?</Text>
              </View>

              <View style={[styles.card, styles.statsCard]}>
                <Text style={styles.statsCardTitle}>Team Stats</Text>
                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>12</Text>
                    <Text style={styles.statLabel}>Wins</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>5</Text>
                    <Text style={styles.statLabel}>Losses</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>3</Text>
                    <Text style={styles.statLabel}>Upcoming</Text>
                  </View>
                </View>
              </View>

              <View style={[styles.card, styles.nextMatchCard]}>
                <Text style={styles.cardTitle}>Next Match</Text>
                <Text style={styles.cardSubtitle}>Saturday, 3:00 PM</Text>
                <Text style={styles.cardNote}>vs Water Tribe Warriors</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      )}

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <View style={styles.navContainer}>
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => setActiveTab(item.id)}
                style={[
                  styles.navItem,
                  isActive && styles.navItemActive
                ]}
              >
                <IconComponent 
                  size={24} 
                  color={isActive ? '#FB923C' : '#9CA3AF'} 
                />
                <Text style={[
                  styles.navLabel,
                  isActive ? styles.navLabelActive : styles.navLabelInactive
                ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  
  // Fire Symbol Styles
  fireSymbolContainer: {
    position: 'relative',
  },
  fireSymbolSvg: {
    position: 'relative',
    zIndex: 10,
  },
  fireGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.75,
  },
  firePulse: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  
  // Header Styles
  header: {
    backgroundColor: '#7F1D1D',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    position: 'relative',
    overflow: 'hidden',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 40,
    height: 40,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  // Main Content Styles
  mainContent: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  mainContentContainer: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  contentWrapper: {
    maxWidth: 400,
    alignSelf: 'center',
    width: '100%',
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 16,
    textAlign: 'left',
  },
  subtitle: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 32,
  },
  
  // Cards Styles
  cardsContainer: {
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  todayTrainingCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#DC2626',
  },
  nextMatchCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#EA580C',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 16,
    color: '#4B5563',
  },
  cardNote: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  
  // Stats Card Styles
  statsCard: {
    backgroundColor: '#DC2626',
    borderRadius: 12,
    padding: 24,
  },
  statsCardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: 14,
    color: '#FEE2E2',
    opacity: 0.9,
  },
  
  // Bottom Navigation Styles
  bottomNav: {
    backgroundColor: '#111827',
    borderTopWidth: 1,
    borderTopColor: '#7F1D1D',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 8,
  },
  navContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  navItem: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    minWidth: 60,
  },
  navItemActive: {
    backgroundColor: 'rgba(127, 29, 29, 0.5)',
  },
  navLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
  navLabelActive: {
    color: '#FB923C',
  },
  navLabelInactive: {
    color: '#9CA3AF',
  },

  // Calendar Styles
  calendarContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  calendarHeader: {
    fontSize: 18,
    fontWeight: '600',
    color: '#DC2626',
    marginBottom: 16,
    textAlign: 'center',
  },
  weekContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderRadius: 8,
  },
  dayItemToday: {
    backgroundColor: '#DC2626',
  },
  dayName: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 4,
  },
  dayNameToday: {
    color: '#FFFFFF',
  },
  dayDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  dayDateToday: {
    color: '#FFFFFF',
  },
});

export default App;
