import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import VetShell from './VetShell';
import { useLowerHeaderMotion } from './useLowerHeaderMotion';

const DAYS = [
  { day: 'Mon', date: '09' },
  { day: 'Tue', date: '10' },
  { day: 'Wed', date: '11' },
  { day: 'Thu', date: '12' },
  { day: 'Fri', date: '13' },
  { day: 'Sat', date: '14' },
];

const APPOINTMENTS = [
  { id: '1', time: '09:00 AM', petName: 'Buddy', owner: 'John Doe', type: 'Check-up' },
  { id: '2', time: '10:30 AM', petName: 'Luna', owner: 'Jane Smith', type: 'Vaccination' },
  { id: '3', time: '02:00 PM', petName: 'Max', owner: 'Mike Ross', type: 'Surgery' },
];

const VetAppointment = ({ navigation, route }) => {
  const [selectedDay, setSelectedDay] = React.useState('12');
  const { scrollViewRef, lowerHeaderAnimation, handleScroll } = useLowerHeaderMotion();

  return (
    <VetShell navigation={navigation} route={route} subtitle="Appointments" caption="Daily Schedule" lowerHeaderAnimation={lowerHeaderAnimation}>
      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <View style={styles.calendarCard}>
          <Text style={styles.monthText}>February 2026</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.daysRow}>
            {DAYS.map((item) => {
              const selected = selectedDay === item.date;
              return (
                <TouchableOpacity key={item.date} onPress={() => setSelectedDay(item.date)} style={[styles.dateCard, selected && styles.dateCardActive]} activeOpacity={0.9}>
                  <Text style={[styles.dayLabel, selected && styles.dateTextActive]}>{item.day}</Text>
                  <Text style={[styles.dateLabel, selected && styles.dateTextActive]}>{item.date}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <Text style={styles.sectionTitle}>Today's Schedule</Text>
        {APPOINTMENTS.map((item) => (
          <View key={item.id} style={styles.appointmentCard}>
            <View style={styles.appointmentInfo}>
              <Text style={styles.timeText}>{item.time}</Text>
              <Text style={styles.petNameText}>{item.petName}</Text>
              <Text style={styles.ownerText}>Owner: {item.owner}</Text>
            </View>
            <View style={styles.typeBadge}><Text style={styles.typeText}>{item.type}</Text></View>
          </View>
        ))}
      </ScrollView>
    </VetShell>
  );
};

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 120 },
  calendarCard: { backgroundColor: '#fcfeff', borderRadius: 24, borderWidth: 1, borderColor: '#dceef8', padding: 16, marginBottom: 16 },
  monthText: { fontSize: 18, fontWeight: '900', color: '#24566d', marginBottom: 12 },
  daysRow: { paddingRight: 12 },
  dateCard: { width: 68, minHeight: 82, borderRadius: 20, backgroundColor: '#eef8ff', borderWidth: 1, borderColor: '#d8eaf5', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  dateCardActive: { backgroundColor: '#447C99', borderColor: '#447C99' },
  dayLabel: { fontSize: 12, fontWeight: '800', color: '#5d7b91' },
  dateLabel: { marginTop: 6, fontSize: 22, fontWeight: '900', color: '#24566d' },
  dateTextActive: { color: '#ffffff' },
  sectionTitle: { fontSize: 18, fontWeight: '900', color: '#24566d', marginBottom: 12, paddingHorizontal: 2 },
  appointmentCard: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#fcfeff', borderRadius: 22, borderWidth: 1, borderColor: '#dceef8', padding: 16, marginBottom: 12 },
  appointmentInfo: { flex: 1, marginRight: 12 },
  timeText: { fontSize: 13, fontWeight: '900', color: '#447C99' },
  petNameText: { marginTop: 5, fontSize: 17, fontWeight: '900', color: '#24566d' },
  ownerText: { marginTop: 4, fontSize: 12, fontWeight: '600', color: '#5d7b91' },
  typeBadge: { alignSelf: 'flex-start', borderRadius: 999, backgroundColor: '#e7f6f8', paddingHorizontal: 12, paddingVertical: 8 },
  typeText: { fontSize: 11, fontWeight: '900', color: '#447C99' },
});

export default VetAppointment;
