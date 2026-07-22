import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import VetShell, { getVetUser } from './VetShell';

const QUICK_ACTIONS = [
  { key: 'patients', title: 'Review Patients', subtitle: 'Open patient records', icon: require('../../assets/Pets_Icon.png'), route: 'VetPatients' },
  { key: 'appointments', title: 'Today\'s Schedule', subtitle: 'Check appointments', icon: require('../../assets/Appointment_Icon.png'), route: 'VetAppointment' },
  { key: 'records', title: 'Medical Records', subtitle: 'Review treatment notes', icon: require('../../assets/Medical_Icon.png'), route: 'VetMedRec' },
  { key: 'messages', title: 'Owner Messages', subtitle: 'Open conversations', icon: require('../../assets/Message_Icon.png'), route: 'VetMessages' },
];

export default function VetQuickAssist({ navigation, route }) {
  const currentUser = getVetUser(route);
  const navigateVet = (screen) => navigation.navigate(screen, currentUser ? { user: currentUser } : undefined);

  return (
    <VetShell navigation={navigation} route={route} subtitle="Quick Assist" caption="Clinical Shortcuts">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.assistCard}>
          <Text style={styles.assistTitle}>What needs attention?</Text>
          <Text style={styles.assistText}>Jump to common veterinary workflows without leaving the clinical dashboard style.</Text>
        </View>
        {QUICK_ACTIONS.map((item) => (
          <TouchableOpacity key={item.key} style={styles.actionCard} onPress={() => navigateVet(item.route)} activeOpacity={0.9}>
            <View style={styles.actionIconWrap}><Image source={item.icon} style={styles.actionIcon} resizeMode="contain" /></View>
            <View style={styles.actionTextWrap}><Text style={styles.actionTitle}>{item.title}</Text><Text style={styles.actionSubtitle}>{item.subtitle}</Text></View>
            <Text style={styles.actionArrow}>&gt;</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </VetShell>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 120 },
  assistCard: { backgroundColor: '#fcfeff', borderRadius: 26, borderWidth: 1, borderColor: '#dceef8', padding: 18, marginBottom: 14 },
  assistTitle: { fontSize: 22, fontWeight: '900', color: '#24566d' },
  assistText: { marginTop: 6, fontSize: 13, lineHeight: 20, fontWeight: '600', color: '#5d7b91' },
  actionCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fcfeff', borderRadius: 22, borderWidth: 1, borderColor: '#dceef8', padding: 14, marginBottom: 12 },
  actionIconWrap: { width: 50, height: 50, borderRadius: 18, backgroundColor: '#e7f6f8', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  actionIcon: { width: 24, height: 24, tintColor: '#24566d' },
  actionTextWrap: { flex: 1 },
  actionTitle: { fontSize: 15, fontWeight: '900', color: '#24566d' },
  actionSubtitle: { marginTop: 4, fontSize: 12, lineHeight: 17, fontWeight: '600', color: '#5d7b91' },
  actionArrow: { fontSize: 22, fontWeight: '900', color: '#447C99', marginLeft: 10 },
});
