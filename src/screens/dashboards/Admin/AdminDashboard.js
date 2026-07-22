import React from 'react';
import { Animated, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { styles as dashboardStyles } from '../../styles/AdminDashboardDesign';

const DEFAULT_PROFILE_IMAGE = require('../../assets/Profile.png');

const HEADER_MENU_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: require('../../assets/Dashboard_Icon.png'), route: 'admin-screen' },
  { key: 'users', label: 'User Management', icon: require('../../assets/UserManagement_Icon.png'), route: 'AdminUserManagement' },
  { key: 'create', label: 'Create Account', icon: require('../../assets/UserManagement_Icon.png'), route: 'AdminCreateAccount' },
  { key: 'messages', label: 'Messages', icon: require('../../assets/Message_Icon.png'), route: 'AdminMessages' },
  { key: 'notifications', label: 'Notifications', icon: require('../../assets/Bell_Icon.png'), route: 'AdminNotif' },
];

const HERO_SLIDES = [
  {
    key: 'users',
    eyebrow: 'Admin Control',
    title: 'Manage clinic accounts',
    body: 'Review active users, create accounts, and keep roles organized across the clinic team.',
    route: 'AdminUserManagement',
    action: 'Open Users',
  },
  {
    key: 'support',
    eyebrow: 'Quick Assist',
    title: 'Track admin requests',
    body: 'Jump into admin support, notifications, and message updates from one clean workspace.',
    route: 'AdminQuickAssist',
    action: 'Open Assist',
  },
];

const SERVICE_CARDS = [
  { key: 'users', title: 'User Management', subtitle: 'View and filter accounts', icon: require('../../assets/UserManagement_Icon.png'), route: 'AdminUserManagement' },
  { key: 'create', title: 'Create Account', subtitle: 'Add new clinic users', icon: require('../../assets/UserManagement_Icon.png'), route: 'AdminCreateAccount' },
  { key: 'messages', title: 'Messages', subtitle: 'Review conversations', icon: require('../../assets/Message_Icon.png'), route: 'AdminMessages' },
  { key: 'notif', title: 'Notifications', subtitle: 'Check admin alerts', icon: require('../../assets/Bell_Icon.png'), route: 'AdminNotif' },
];

const getAdminName = (user) => user?.username || user?.fullName || user?.name || (user?.email ? String(user.email).split('@')[0] : 'Admin');

const AdminDashboard = ({ navigation, route }) => {
  const currentUser = route?.params?.user || route?.params || null;
  const profileImageUri = currentUser?.profileImageUri || currentUser?.avatar || '';
  const menuAnim = React.useRef(new Animated.Value(0)).current;
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [activeSlide, setActiveSlide] = React.useState(0);

  const navigateAdmin = (screen) => {
    navigation.navigate(screen, currentUser ? { user: currentUser } : undefined);
  };

  const toggleMenu = () => {
    const nextOpen = !menuOpen;
    setMenuOpen(nextOpen);
    Animated.timing(menuAnim, {
      toValue: nextOpen ? 1 : 0,
      duration: 220,
      useNativeDriver: true,
    }).start();
  };

  return (
    <LinearGradient colors={['#f7fbfc', '#eef7f8', '#ffffff']} style={localStyles.background}>
      <SafeAreaView style={localStyles.container}>
        <LinearGradient
          colors={['#63B6C5', '#63B6C5', '#63B6C5']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={dashboardStyles.headerBar}
        >
          <LinearGradient
            colors={['#1f4e66', '#2f6f86', '#447C99', '#5f9eb4']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={dashboardStyles.headerTopBand}
          >
            <View style={dashboardStyles.headerTopRow}>
              <TouchableOpacity style={dashboardStyles.brandSection} onPress={() => navigateAdmin('admin-screen')} activeOpacity={0.85}>
                <View style={dashboardStyles.logoWrap}>
                  <Image source={require('../../assets/paw1.png')} style={dashboardStyles.headerLogo} resizeMode="contain" />
                </View>
                <View style={dashboardStyles.brandBlock}>
                  <Text style={dashboardStyles.headerTitle}>PawCruz</Text>
                  <Text style={dashboardStyles.headerSubtitle}>Admin Dashboard</Text>
                </View>
              </TouchableOpacity>

              <View style={dashboardStyles.headerActions}>
                <TouchableOpacity style={dashboardStyles.notifButton} onPress={() => navigateAdmin('AdminNotif')} activeOpacity={0.85}>
                  <View style={dashboardStyles.notifBadge} />
                  <Image source={require('../../assets/Bell_Icon.png')} style={dashboardStyles.notifIcon} resizeMode="contain" />
                </TouchableOpacity>
                <TouchableOpacity style={dashboardStyles.profileButton} onPress={() => navigateAdmin('AdminProfile')} activeOpacity={0.85}>
                  {profileImageUri ? (
                    <Image source={{ uri: profileImageUri }} style={dashboardStyles.profileButtonImage} resizeMode="cover" />
                  ) : (
                    <Image source={DEFAULT_PROFILE_IMAGE} style={dashboardStyles.profileIcon} resizeMode="contain" />
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </LinearGradient>

          <View style={dashboardStyles.headerBottomRow}>
            <TouchableOpacity style={dashboardStyles.menuTriggerButton} onPress={toggleMenu} activeOpacity={0.85}>
              <Image source={require('../../assets/List.png')} style={dashboardStyles.menuTriggerIcon} resizeMode="contain" />
            </TouchableOpacity>
            <View style={dashboardStyles.ownerSummary}>
              <Text style={dashboardStyles.headerCaption}>System Administration</Text>
              <Text style={dashboardStyles.ownerName}>{getAdminName(currentUser)}</Text>
            </View>
          </View>

          {menuOpen ? (
            <Animated.View
              style={[
                dashboardStyles.headerMenuPanel,
                {
                  opacity: menuAnim,
                  transform: [{ translateY: menuAnim.interpolate({ inputRange: [0, 1], outputRange: [-16, 0] }) }],
                },
              ]}
            >
              {HEADER_MENU_ITEMS.map((item, index) => (
                <TouchableOpacity
                  key={item.key}
                  style={[dashboardStyles.headerMenuItem, index === HEADER_MENU_ITEMS.length - 1 && dashboardStyles.headerMenuItemLast]}
                  onPress={() => {
                    setMenuOpen(false);
                    menuAnim.setValue(0);
                    navigateAdmin(item.route);
                  }}
                  activeOpacity={0.88}
                >
                  <View style={dashboardStyles.headerMenuItemIconWrap}>
                    <Image source={item.icon} style={dashboardStyles.headerMenuItemIcon} resizeMode="contain" />
                  </View>
                  <Text style={dashboardStyles.headerMenuItemLabel}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </Animated.View>
          ) : null}
        </LinearGradient>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={localStyles.scrollContent}>
          <View style={localStyles.heroCard}>
            <Text style={localStyles.heroEyebrow}>{HERO_SLIDES[activeSlide].eyebrow}</Text>
            <Text style={localStyles.heroTitle}>{HERO_SLIDES[activeSlide].title}</Text>
            <Text style={localStyles.heroBody}>{HERO_SLIDES[activeSlide].body}</Text>
            <TouchableOpacity style={localStyles.heroButton} onPress={() => navigateAdmin(HERO_SLIDES[activeSlide].route)} activeOpacity={0.9}>
              <Text style={localStyles.heroButtonText}>{HERO_SLIDES[activeSlide].action}</Text>
            </TouchableOpacity>
            <View style={localStyles.slideDots}>
              {HERO_SLIDES.map((slide, index) => (
                <TouchableOpacity
                  key={slide.key}
                  style={[localStyles.slideDot, activeSlide === index && localStyles.slideDotActive]}
                  onPress={() => setActiveSlide(index)}
                  activeOpacity={0.85}
                />
              ))}
            </View>
          </View>

          <View style={dashboardStyles.sectionHeaderWrap}>
            <Text style={dashboardStyles.sectionTitle}>Admin Services</Text>
            <Text style={dashboardStyles.sectionSubtitle}>Core tools for managing PawCruz users, communication, and account access.</Text>
          </View>

          <View style={localStyles.serviceGrid}>
            {SERVICE_CARDS.map((item) => (
              <TouchableOpacity key={item.key} style={localStyles.serviceCard} onPress={() => navigateAdmin(item.route)} activeOpacity={0.9}>
                <View style={localStyles.serviceIconWrap}>
                  <Image source={item.icon} style={localStyles.serviceIcon} resizeMode="contain" />
                </View>
                <Text style={localStyles.serviceTitle}>{item.title}</Text>
                <Text style={localStyles.serviceSubtitle}>{item.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <View style={dashboardStyles.bottomNav}>
          <TouchableOpacity style={[dashboardStyles.navItem, dashboardStyles.activeNavItem]} onPress={() => navigateAdmin('AdminQuickAssist')} activeOpacity={0.9}>
            <View style={[dashboardStyles.navIconWrap, dashboardStyles.activeNavIconWrap]}>
              <Image source={require('../../assets/support.png')} style={[dashboardStyles.navIcon, dashboardStyles.activeNavIcon]} resizeMode="contain" />
            </View>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const localStyles = StyleSheet.create({
  background: { flex: 1 },
  container: { flex: 1, backgroundColor: 'transparent' },
  scrollContent: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 120 },
  heroCard: { backgroundColor: '#fcfeff', borderRadius: 26, borderWidth: 1, borderColor: '#dceef8', padding: 18, marginBottom: 18 },
  heroEyebrow: { fontSize: 12, fontWeight: '900', color: '#447C99', textTransform: 'uppercase', marginBottom: 8 },
  heroTitle: { fontSize: 24, lineHeight: 30, fontWeight: '900', color: '#24566d' },
  heroBody: { marginTop: 8, fontSize: 13, lineHeight: 20, fontWeight: '600', color: '#5d7b91' },
  heroButton: { alignSelf: 'flex-start', minHeight: 46, borderRadius: 16, backgroundColor: '#447C99', justifyContent: 'center', paddingHorizontal: 18, marginTop: 18 },
  heroButtonText: { fontSize: 13, fontWeight: '900', color: '#ffffff' },
  slideDots: { flexDirection: 'row', alignItems: 'center', marginTop: 18 },
  slideDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#c8e4ee', marginRight: 7 },
  slideDotActive: { width: 24, backgroundColor: '#447C99' },
  serviceGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  serviceCard: { width: '48%', backgroundColor: '#fcfeff', borderRadius: 22, borderWidth: 1, borderColor: '#dceef8', padding: 14, marginBottom: 12, minHeight: 150 },
  serviceIconWrap: { width: 48, height: 48, borderRadius: 18, backgroundColor: '#e7f6f8', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  serviceIcon: { width: 24, height: 24, tintColor: '#24566d' },
  serviceTitle: { fontSize: 14, lineHeight: 19, fontWeight: '900', color: '#24566d' },
  serviceSubtitle: { marginTop: 5, fontSize: 12, lineHeight: 17, fontWeight: '600', color: '#5d7b91' },
});

export default AdminDashboard;
