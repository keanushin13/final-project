import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import VetShell from './VetShell';
import { useLowerHeaderMotion } from './useLowerHeaderMotion';

export default function VetMedRecDetail({ navigation, route }) {
  const record = route?.params?.record;
  const patient = route?.params?.patient;
  const title = record?.petName || patient?.name || 'Medical Record';
  const { scrollViewRef, lowerHeaderAnimation, handleScroll } = useLowerHeaderMotion();

  return (
    <VetShell navigation={navigation} route={route} subtitle="Record Detail" caption="Clinical Detail" showBack lowerHeaderAnimation={lowerHeaderAnimation}>
      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <View style={styles.detailCard}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{record?.owner || patient?.owner || 'Owner not listed'}</Text>
          <View style={styles.infoGrid}>
            <View style={styles.infoCard}><Text style={styles.infoLabel}>Date</Text><Text style={styles.infoValue}>{record?.date || patient?.lastVisit || 'Not listed'}</Text></View>
            <View style={styles.infoCard}><Text style={styles.infoLabel}>Status</Text><Text style={styles.infoValue}>{record?.status || patient?.status || 'For review'}</Text></View>
            <View style={styles.infoCard}><Text style={styles.infoLabel}>Diagnosis</Text><Text style={styles.infoValue}>{record?.diagnosis || 'Pending assessment'}</Text></View>
            <View style={styles.infoCard}><Text style={styles.infoLabel}>Treatment</Text><Text style={styles.infoValue}>{record?.treatment || 'No treatment note yet'}</Text></View>
          </View>
        </View>
      </ScrollView>
    </VetShell>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 120 },
  detailCard: { backgroundColor: '#fcfeff', borderRadius: 26, borderWidth: 1, borderColor: '#dceef8', padding: 18 },
  title: { fontSize: 24, fontWeight: '900', color: '#24566d' },
  subtitle: { marginTop: 5, fontSize: 13, fontWeight: '700', color: '#5d7b91' },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 18 },
  infoCard: { width: '48.5%', backgroundColor: '#f8fcff', borderRadius: 18, borderWidth: 1, borderColor: '#e4f1f8', padding: 12, marginBottom: 12 },
  infoLabel: { fontSize: 11, fontWeight: '900', color: '#6a8aa0', textTransform: 'uppercase', marginBottom: 6 },
  infoValue: { fontSize: 13, lineHeight: 18, fontWeight: '800', color: '#24566d' },
});
