import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import VetShell from './VetShell';
import { useLowerHeaderMotion } from './useLowerHeaderMotion';

const CHATS = [
  { id: '1', ownerName: 'John Doe', petName: 'Buddy', lastMessage: 'Is the prescription ready for pick up?', time: '09:45 AM', unreadCount: 2 },
  { id: '2', ownerName: 'Jane Smith', petName: 'Luna', lastMessage: 'Thank you for the check-up yesterday!', time: 'Yesterday', unreadCount: 0 },
  { id: '3', ownerName: 'Mike Ross', petName: 'Max', lastMessage: 'When is the next vaccination due?', time: 'Saturday', unreadCount: 0 },
];

const VetMessages = ({ navigation, route }) => {
  const { scrollViewRef, lowerHeaderAnimation, handleScroll } = useLowerHeaderMotion();

  return (
  <VetShell navigation={navigation} route={route} subtitle="Messages" caption="Owner Conversations" lowerHeaderAnimation={lowerHeaderAnimation}>
    <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
      {CHATS.map((chat) => (
        <TouchableOpacity key={chat.id} style={styles.chatCard} activeOpacity={0.9}>
          <View style={styles.avatarPlaceholder}><Text style={styles.avatarText}>{chat.ownerName.charAt(0)}</Text></View>
          <View style={styles.chatDetails}>
            <View style={styles.chatHeader}><Text style={styles.ownerName}>{chat.ownerName}</Text><Text style={styles.chatTime}>{chat.time}</Text></View>
            <Text style={styles.petNameTag}>Pet: {chat.petName}</Text>
            <View style={styles.messageRow}>
              <Text style={styles.lastMessage} numberOfLines={1}>{chat.lastMessage}</Text>
              {chat.unreadCount > 0 ? <View style={styles.unreadBadge}><Text style={styles.unreadText}>{chat.unreadCount}</Text></View> : null}
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  </VetShell>
  );
};

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 120 },
  chatCard: { flexDirection: 'row', backgroundColor: '#fcfeff', borderRadius: 22, borderWidth: 1, borderColor: '#dceef8', padding: 14, marginBottom: 12 },
  avatarPlaceholder: { width: 54, height: 54, borderRadius: 20, backgroundColor: '#e7f6f8', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  avatarText: { fontSize: 20, fontWeight: '900', color: '#24566d' },
  chatDetails: { flex: 1 },
  chatHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  ownerName: { flex: 1, fontSize: 15, fontWeight: '900', color: '#24566d', marginRight: 10 },
  chatTime: { fontSize: 11, fontWeight: '800', color: '#7a94a6' },
  petNameTag: { marginTop: 4, fontSize: 11, fontWeight: '900', color: '#447C99' },
  messageRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  lastMessage: { flex: 1, fontSize: 13, lineHeight: 18, fontWeight: '600', color: '#5d7b91' },
  unreadBadge: { minWidth: 24, height: 24, borderRadius: 12, backgroundColor: '#447C99', alignItems: 'center', justifyContent: 'center', marginLeft: 10, paddingHorizontal: 7 },
  unreadText: { fontSize: 11, fontWeight: '900', color: '#ffffff' },
});

export default VetMessages;
