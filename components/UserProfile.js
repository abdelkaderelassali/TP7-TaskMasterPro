// File: components/UserProfile.js
// This matches Module 1 instructions [cite: 16]
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const UserProfile = ({ username, role }) => {
  return (
    <View style={styles.container}>
      <Image 
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }} 
        style={styles.avatar} 
      />
      <View>
        <Text style={styles.name}>{username || 'Invité'}</Text>
        <Text style={styles.role}>{role || 'Utilisateur'}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: '#e1e1e1', borderRadius: 10, marginBottom: 20 },
  avatar: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  name: { fontSize: 20, fontWeight: 'bold' },
  role: { fontSize: 14, color: '#666' }
});

export default UserProfile;