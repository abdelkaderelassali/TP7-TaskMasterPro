// File: components/TaskCard.js
// This matches Module 1 instructions [cite: 15]
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const TaskCard = ({ title, description, onPress }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.desc} numberOfLines={2}>{description}</Text>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.btnText}>Voir détails</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 15, borderRadius: 12, marginBottom: 15, elevation: 3 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  desc: { color: '#555', marginBottom: 10 },
  button: { alignSelf: 'flex-start', backgroundColor: '#007AFF', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 8 },
  btnText: { color: 'white', fontWeight: '600' }
});

export default TaskCard;