import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import VetShell from './VetShell';
import { useLowerHeaderMotion } from './useLowerHeaderMotion';

const NOTIFICATIONS = [
  { id: '1', title: 'New Appointment', description: 'John Doe booked an appointment for Buddy at 09:00 AM.', time: '10m ago', type: 'appointment', isUnread: true },
  { id: '2', title: 'New Message', description: 'Jane Smith sent you a message regarding Luna\'s vaccination.', time: '1h ago', type: 'message', isUnread: true },
  { id: '3', title: 'System Reminder', description: 'Do not forget to update your clinic hours for the upcoming holiday.', time: '5h ago', type: 'system', isUnread: false },
];

const VetNotif = ({ navigation, route }) => {
  const { scrollViewRef, lowerHeaderAnimation, handleScroll } = useLowerHeaderMotion();

  return (
  <VetShell navigation={navigation} route={route} subtitle="Notifications" caption="Clinical Alerts" lowerHeaderAnimation={lowerHeaderAnimation}>
    <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
      <Text style={styles.timeDivider}>Today</Text>
      {NOTIFICATIONS.map((notif) => (
        <TouchableOpacity key={notif.id} style={[styles.notifCard, notif.isUnread && styles.unreadCard]} activeOpacity={0.9}>
          <View style={styles.iconCircle}>
            <Image source={notif.type === 'message' ? require('../../assets/Message_Icon.png') : require('../../assets/Bell_Icon.png')} style={styles.notifIcon} resizeMode="contain" />
          </View>
          <View style={styles.notifContent}>
            <View style={styles.notifHeaderRow}><Text style={styles.notifTitle}>{notif.title}</Text><Text style={styles.notifTime}>{notif.time}</Text></View>
            <Text style={styles.notifDescription} numberOfLines={2}>{notif.description}</Text>
          </View>
          {notif.isUnread ? <View style={styles.unreadDot} /> : null}
        </TouchableOpacity>
      ))}
    </ScrollView>
  </VetShell>
  );
};

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 120 },
  timeDivider: { fontSize: 13, fontWeight: '900', color: '#447C99', marginBottom: 12, paddingHorizontal: 2 },
  notifCard: { flexDirection: 'row', backgroundColor: '#fcfeff', borderRadius: 22, borderWidth: 1, borderColor: '#dceef8', padding: 14, marginBottom: 12, position: 'relative' },
  unreadCard: { borderColor: '#9bd4e0', backgroundColor: '#f4fbfd' },
  iconCircle: { width: 48, height: 48, borderRadius: 18, backgroundColor: '#e7f6f8', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  notifIcon: { width: 21, height: 21, tintColor: '#447C99' },
  notifContent: { flex: 1 },
  notifHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  notifTitle: { flex: 1, fontSize: 15, lineHeight: 20, fontWeight: '900', color: '#24566d', marginRight: 10 },
  notifTime: { fontSize: 11, fontWeight: '800', color: '#7a94a6' },
  notifDescription: { marginTop: 6, fontSize: 13, lineHeight: 19, fontWeight: '600', color: '#5d7b91' },
  unreadDot: { position: 'absolute', top: 13, right: 13, width: 9, height: 9, borderRadius: 4.5, backgroundColor: '#f47c6b' },
});

export default VetNotif;
