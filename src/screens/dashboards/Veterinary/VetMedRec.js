import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import VetShell, { getVetUser } from './VetShell';
import { useLowerHeaderMotion } from './useLowerHeaderMotion';

const MEDICAL_RECORDS = [
  { id: '1', date: 'Feb 05, 2026', petName: 'Buddy', owner: 'John Doe', diagnosis: 'Seasonal Allergies', treatment: 'Antihistamines prescribed', status: 'Closed' },
  { id: '2', date: 'Feb 01, 2026', petName: 'Luna', owner: 'Jane Smith', diagnosis: 'Post-Vaccination Follow-up', treatment: 'Normal recovery, no fever', status: 'Open' },
  { id: '3', date: 'Jan 28, 2026', petName: 'Max', owner: 'Mike Ross', diagnosis: 'Mild Gastritis', treatment: 'Special diet for 7 days', status: 'Closed' },
];

const VetMedRec = ({ navigation, route }) => {
  const currentUser = getVetUser(route);
  const { scrollViewRef, lowerHeaderAnimation, handleScroll } = useLowerHeaderMotion();
  const openRecord = (record) => navigation.navigate('VetMedRecDetail', currentUser ? { user: currentUser, record } : { record });

  return (
    <VetShell navigation={navigation} route={route} subtitle="Medical Records" caption="Treatment Notes" lowerHeaderAnimation={lowerHeaderAnimation}>
      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {MEDICAL_RECORDS.length ? MEDICAL_RECORDS.map((record) => (
          <View key={record.id} style={styles.recordCard}>
            <View style={styles.recordHeader}>
              <Text style={styles.recordDate}>{record.date}</Text>
              <View style={[styles.statusTag, record.status === 'Open' ? styles.statusOpen : styles.statusClosed]}><Text style={styles.statusTagText}>{record.status}</Text></View>
            </View>
            <Text style={styles.petNameText}>{record.petName}</Text>
            <Text style={styles.ownerText}>Owner: {record.owner}</Text>
            <View style={styles.divider} />
            <View style={styles.detailRow}><Text style={styles.detailLabel}>Diagnosis</Text><Text style={styles.detailValue}>{record.diagnosis}</Text></View>
            <View style={styles.detailRow}><Text style={styles.detailLabel}>Treatment</Text><Text style={styles.detailValue}>{record.treatment}</Text></View>
            <TouchableOpacity style={styles.viewButton} onPress={() => openRecord(record)} activeOpacity={0.9}><Text style={styles.viewButtonText}>View Full Report</Text></TouchableOpacity>
          </View>
        )) : (
          <View style={styles.emptyCard}><Text style={styles.emptyTitle}>No medical records available</Text></View>
        )}
      </ScrollView>
    </VetShell>
  );
};

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 120 },
  recordCard: { backgroundColor: '#fcfeff', borderRadius: 22, borderWidth: 1, borderColor: '#dceef8', padding: 16, marginBottom: 12 },
  recordHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  recordDate: { fontSize: 12, fontWeight: '900', color: '#447C99' },
  statusTag: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 7 },
  statusOpen: { backgroundColor: '#fff4e6' },
  statusClosed: { backgroundColor: '#e8f7ef' },
  statusTagText: { fontSize: 11, fontWeight: '900', color: '#24566d' },
  petNameText: { fontSize: 18, fontWeight: '900', color: '#24566d' },
  ownerText: { marginTop: 4, fontSize: 12, fontWeight: '600', color: '#5d7b91' },
  divider: { height: 1, backgroundColor: '#edf4f8', marginVertical: 14 },
  detailRow: { marginBottom: 10 },
  detailLabel: { fontSize: 11, fontWeight: '900', color: '#6a8aa0', textTransform: 'uppercase', marginBottom: 4 },
  detailValue: { fontSize: 13, lineHeight: 19, fontWeight: '700', color: '#24566d' },
  viewButton: { minHeight: 44, borderRadius: 16, backgroundColor: '#447C99', alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  viewButtonText: { fontSize: 13, fontWeight: '900', color: '#ffffff' },
  emptyCard: { backgroundColor: '#fcfeff', borderRadius: 22, borderWidth: 1, borderColor: '#dceef8', padding: 18 },
  emptyTitle: { fontSize: 16, fontWeight: '900', color: '#24566d' },
});

export default VetMedRec;
