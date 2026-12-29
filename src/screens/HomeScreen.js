import { Feather, Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import DetailsModal from '../components/DetailsModal';
import { colors } from '../theme';

// Sample data. A real app would load this from a city server.
const SERVICES = [
  {
    id: 'events',
    icon: 'calendar',
    title: 'Upcoming Events in Kandy',
    detail: 'Esala Perahera Festival : Jul 20 : 6.00PM',
    items: [
      { name: 'Esala Perahera Festival', status: 'Jul 20', info: '6.00PM, city centre' },
      { name: 'Kandy Food Fair', status: 'Jul 24', info: '4.00PM, city park' },
      { name: 'Lake Clean-up Day', status: 'Jul 27', info: '7.30AM, Kandy Lake' },
    ],
  },
  {
    id: 'crowd',
    icon: 'users',
    title: 'Live Crowd Status',
    detail: 'Supermarket : 70% Crowd',
    items: [
      { name: 'Supermarket', status: '70%', info: 'Busy. Try after 7PM', level: 70 },
      { name: 'Central Market', status: '85%', info: 'Very busy', level: 85 },
      { name: 'Bus Stand', status: '55%', info: 'Moderate', level: 55 },
      { name: 'Kandy Lake', status: '30%', info: 'Quiet. Good time to visit', level: 30 },
    ],
  },
  {
    id: 'alerts',
    icon: 'alert-triangle',
    title: 'Today’s Alerts in Kandy',
    detail: 'Road Closure : Gordan Rd until 4PM',
    items: [
      { name: 'Road Closure', status: 'Until 4PM', info: 'Gordan Rd. Use another route' },
      { name: 'Water Supply', status: '2PM - 5PM', info: 'Low pressure in the city centre' },
      { name: 'Heavy Traffic', status: 'Now', info: 'Near the bus stand. Expect delays' },
    ],
  },
];

const TABS = [
  { label: 'Home', icon: 'home' },
  { label: 'Map', icon: 'map-pin' },
  { label: 'Buses', icon: 'bus-outline' },
  { label: 'Report', icon: 'alert-triangle' },
  { label: 'Profile', icon: 'user' },
];

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [loadingWeather, setLoadingWeather] = useState(true);
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Pretend to load the weather for 1.5 seconds, showing the spinner.
  useEffect(() => {
    const timer = setTimeout(() => setLoadingWeather(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const query = search.trim().toLowerCase();
  const visibleServices = SERVICES.filter((service) =>
    `${service.title} ${service.detail}`.toLowerCase().includes(query)
  );

  function openDetails(service) {
    setSelectedService(service);
    setDetailsOpen(true);
  }

  function confirmLogout() {
    Alert.alert('Log out', 'Do you want to log out of SmartKandy?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', onPress: () => navigation.replace('Login') },
    ]);
  }

  function openTab(label) {
    if (label !== 'Home') {
      Alert.alert(label, `The ${label} screen is coming soon.`);
    }
  }

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.appName}>SmartKandy</Text>
        <Feather
          name={notificationsOn ? 'bell' : 'bell-off'}
          size={24}
          color={colors.text}
        />
        <TouchableOpacity
          style={styles.logout}
          onPress={confirmLogout}
          accessibilityRole="button"
          accessibilityLabel="Log out"
        >
          <Feather name="x-circle" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.searchBox}>
          <Feather name="search" size={22} color={colors.placeholder} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search services, events, places"
            placeholderTextColor={colors.placeholder}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <Text style={styles.title}>Welcome to Kandy!</Text>
        <Text style={styles.subtitle}>What do you want to do today?</Text>
        <Image
          source={require('../../assets/home-photo.png')}
          style={styles.photo}
          accessibilityLabel="Temple of the Tooth, Kandy"
        />

        <View style={styles.section}>
          <View style={styles.notificationRow}>
            <Text style={styles.heading}>Notifications</Text>
            <Switch
              value={notificationsOn}
              onValueChange={setNotificationsOn}
              trackColor={{ false: '#a9b3ba', true: colors.primary }}
              thumbColor={colors.white}
              accessibilityLabel="Notifications"
            />
          </View>

          <Text style={[styles.heading, styles.explore]}>Explore</Text>
          {visibleServices.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={styles.card}
              onPress={() => openDetails(service)}
              accessibilityRole="button"
            >
              <Feather name={service.icon} size={24} color={colors.white} />
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{service.title}</Text>
                <Text style={styles.cardDetail}>{service.detail}</Text>
              </View>
              <Feather name="chevron-right" size={24} color={colors.white} />
            </TouchableOpacity>
          ))}
          {visibleServices.length === 0 ? (
            <Text style={styles.empty}>No results for “{search.trim()}”</Text>
          ) : null}

          <View style={styles.weather}>
            {loadingWeather ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : (
              <>
                <Feather name="sun" size={24} color={colors.text} />
                <View style={styles.weatherTextBox}>
                  <Text style={styles.weatherText}>
                    Weather : 24°C Sunny | AQI : Good
                  </Text>
                  <Text style={styles.weatherText}>Kandy</Text>
                </View>
              </>
            )}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.tabBar, { paddingBottom: insets.bottom + 12 }]}>
        {TABS.map((tab) => {
          const color = tab.label === 'Home' ? colors.primary : colors.text;
          // Feather has no bus icon, so that one comes from Ionicons.
          const Icon = tab.label === 'Buses' ? Ionicons : Feather;
          return (
            <TouchableOpacity
              key={tab.label}
              style={styles.tab}
              onPress={() => openTab(tab.label)}
              accessibilityRole="button"
            >
              <Icon name={tab.icon} size={24} color={color} />
              <Text style={[styles.tabLabel, { color }]}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <DetailsModal
        visible={detailsOpen}
        service={selectedService}
        onClose={() => setDetailsOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 8,
  },
  appName: { flex: 1, fontSize: 24, fontWeight: 'bold', color: colors.text },
  logout: { marginLeft: 16, padding: 8 },
  content: { paddingBottom: 20 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    marginHorizontal: 28,
    marginBottom: 12,
    paddingHorizontal: 20,
    borderRadius: 50,
    backgroundColor: colors.field,
  },
  searchInput: { flex: 1, marginLeft: 14, fontSize: 14, color: colors.text },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: colors.text,
    marginBottom: 12,
  },
  photo: { width: '100%', height: 220, resizeMode: 'cover' },
  section: { paddingHorizontal: 28, paddingTop: 14 },
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heading: { fontSize: 20, fontWeight: 'bold', color: colors.text },
  explore: { marginTop: 10, marginBottom: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 67,
    marginBottom: 14,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: colors.primary,
  },
  cardText: { flex: 1, marginHorizontal: 18 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: colors.white },
  cardDetail: { fontSize: 12, color: colors.white, marginTop: 4 },
  empty: { fontSize: 14, color: colors.text, marginBottom: 14 },
  weather: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 64,
    paddingHorizontal: 20,
    borderRadius: 10,
    backgroundColor: colors.weather,
  },
  weatherTextBox: { flex: 1, marginLeft: 18 },
  weatherText: { fontSize: 15, color: colors.text },
  tabBar: {
    flexDirection: 'row',
    paddingTop: 14,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: colors.white,
  },
  tab: { flex: 1, alignItems: 'center' },
  tabLabel: { fontSize: 12, marginTop: 4 },
});
