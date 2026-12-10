import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SCIENCE_FRAMEWORK } from '../data/curriculum';

export default function ScienceGuideScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Why This 30-Day Method Works</Text>
      <Text style={styles.sub}>
        Built on Second Language Acquisition (SLA) research, German CEFR A1→A2 communicative
        sequencing, and James Clear's Atomic Habits.
      </Text>
      {SCIENCE_FRAMEWORK.map((item, idx) => (
        <View key={idx} style={styles.card}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.research}>{item.research}</Text>
          <Text style={styles.body}>{item.summary}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7F4' },
  content: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  sub: { fontSize: 12, color: '#475569', marginTop: 4, marginBottom: 14 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTitle: { fontSize: 14, fontWeight: '800', color: '#0F172A' },
  research: { fontSize: 11, fontWeight: '700', color: '#D97706', marginTop: 2 },
  body: { fontSize: 12, color: '#334155', marginTop: 6, lineHeight: 18 },
});
