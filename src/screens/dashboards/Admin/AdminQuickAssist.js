import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { styles as dashboardStyles } from '../../styles/AdminDashboardDesign';

const QUICK_ACTIONS = [
  { key: 'users', title: 'Review Users', subtitle: 'Open user management', icon: require('../../assets/UserManagement_Icon.png'), route: 'AdminUserManagement' },
  { key: 'create', title: 'Create Account', subtitle: 'Add a clinic account', icon: require('../../assets/UserManagement_Icon.png'), route: 'AdminCreateAccount' },
  { key: 'messages', title: 'Open Messages', subtitle: 'Check admin conversations', icon: require('../../assets/Message_Icon.png'), route: 'AdminMessages' },
  { key: 'notif', title: 'View Alerts', subtitle: 'Review notifications', icon: require('../../assets/Bell_Icon.png'), route: 'AdminNotif' },
];

const getAdminName = (user) => user?.username || user?.fullName || user?.name || 'Admin';

export default function AdminQuickAssist({ navigation, route }) {
  const currentUser = route?.params?.user || route?.params || null;
  const navigateAdmin = (screen) => navigation.navigate(screen, currentUser ? { user: currentUser } : undefined);

  return (
    <LinearGradient colors={['#f7fbfc', '#eef7f8', '#ffffff']} style={localStyles.background}>
      <SafeAreaView style={localStyles.container}>
        <LinearGradient colors={['#63B6C5', '#63B6C5', '#63B6C5']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={dashboardStyles.headerBar}>
          <LinearGradient colors={['#1f4e66', '#2f6f86', '#447C99', '#5f9eb4']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={dashboardStyles.headerTopBand}>
            <View style={dashboardStyles.headerTopRow}>
              <TouchableOpacity style={dashboardStyles.brandSection} onPress={() => navigateAdmin('admin-screen')} activeOpacity={0.85}>
                <View style={dashboardStyles.logoWrap}><Image source={require('../../assets/paw1.png')} style={dashboardStyles.headerLogo} resizeMode="contain" /></View>
                <View style={dashboardStyles.brandBlock}><Text style={dashboardStyles.headerTitle}>PawCruz</Text><Text style={dashboardStyles.headerSubtitle}>Quick Assist</Text></View>
              </TouchableOpacity>
              <TouchableOpacity style={dashboardStyles.notifButton} onPress={() => navigateAdmin('AdminNotif')} activeOpacity={0.85}><View style={dashboardStyles.notifBadge} /><Image source={require('../../assets/Bell_Icon.png')} style={dashboardStyles.notifIcon} resizeMode="contain" /></TouchableOpacity>
            </View>
          </LinearGradient>
          <View style={dashboardStyles.headerBottomRow}>
            <TouchableOpacity style={dashboardStyles.menuTriggerButton} onPress={() => navigateAdmin('admin-screen')} activeOpacity={0.85}><Image source={require('../../assets/Back_Icon.png')} style={dashboardStyles.menuTriggerIcon} resizeMode="contain" /></TouchableOpacity>
            <View style={dashboardStyles.ownerSummary}><Text style={dashboardStyles.headerCaption}>Admin Shortcuts</Text><Text style={dashboardStyles.ownerName}>{getAdminName(currentUser)}</Text></View>
          </View>
        </LinearGradient>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={localStyles.scrollContent}>
          <View style={localStyles.assistCard}>
            <Text style={localStyles.assistTitle}>How can I help?</Text>
            <Text style={localStyles.assistText}>Jump to the admin tools you use most often.</Text>
          </View>
          {QUICK_ACTIONS.map((item) => (
            <TouchableOpacity key={item.key} style={localStyles.actionCard} onPress={() => navigateAdmin(item.route)} activeOpacity={0.9}>
              <View style={localStyles.actionIconWrap}><Image source={item.icon} style={localStyles.actionIcon} resizeMode="contain" /></View>
              <View style={localStyles.actionTextWrap}><Text style={localStyles.actionTitle}>{item.title}</Text><Text style={localStyles.actionSubtitle}>{item.subtitle}</Text></View>
              <Text style={localStyles.actionArrow}>></Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const localStyles = StyleSheet.create({
  background: { flex: 1 },
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 40 },
  assistCard: { backgroundColor: '#fcfeff', borderRadius: 26, borderWidth: 1, borderColor: '#dceef8', padding: 18, marginBottom: 14 },
  assistTitle: { fontSize: 22, fontWeight: '900', color: '#24566d' },
  assistText: { marginTop: 6, fontSize: 13, lineHeight: 20, fontWeight: '600', color: '#5d7b91' },
  actionCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fcfeff', borderRadius: 22, borderWidth: 1, borderColor: '#dceef8', padding: 14, marginBottom: 12 },
  actionIconWrap: { width: 50, height: 50, borderRadius: 18, backgroundColor: '#e7f6f8', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  actionIcon: { width: 24, height: 24, tintColor: '#24566d' },
  actionTextWrap: { flex: 1 },
  actionTitle: { fontSize: 15, fontWeight: '900', color: '#24566d' },
  actionSubtitle: { marginTop: 4, fontSize: 12, lineHeight: 17, fontWeight: '600', color: '#5d7b91' },
  actionArrow: { fontSize: 26, fontWeight: '900', color: '#447C99', marginLeft: 10 },
});

