import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CURRICULUM, Phrase } from '../data/curriculum';
import { ProgressState } from '../store/progressStore';
import { createInitialCard, reviewCard, SrsRating } from '../engine/srs';
import { speakKannada } from '../services/speechService';

interface Props {
  progress: ProgressState;
  onRateCard: (phraseId: string, rating: SrsRating) => void;
}

export default function SrsReviewScreen({ progress, onRateCard }: Props) {
  const [revealed, setRevealed] = useState(false);
  const allPhrases: Phrase[] = CURRICULUM.flatMap((d) => d.phrases);
  const now = Date.now();
  const due = allPhrases.filter((p) => {
    const st = progress.srs[p.id];
    return !st || st.nextReview <= now;
  });
  const card = due[0];

  if (!card) {
    return (
      <View style={styles.center}>
        <Text style={styles.doneTitle}>🎉 All Spaced Repetition Cards Caught Up!</Text>
        <Text style={styles.doneSub}>Come back tomorrow—your brain consolidates best during sleep.</Text>
      </View>
    );
  }

  const handleRate = (r: SrsRating) => {
    onRateCard(card.id, r);
    setRevealed(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>SM-2 Spaced Repetition ({due.length} due)</Text>
      <View style={styles.card}>
        <Text style={styles.prompt}>How do you say this in spoken Bengaluru Kannada?</Text>
        <Text style={styles.en}>{card.en}</Text>

        {revealed ? (
          <View style={styles.revealBox}>
            <Text style={styles.kn}>{card.kn}</Text>
            <Text style={styles.rom}>{card.rom}</Text>
            <Text style={styles.tip}>{card.tip}</Text>
            <TouchableOpacity style={styles.audioBtn} onPress={() => speakKannada(card.kn, false)}>
              <Text style={styles.audioTxt}>🔊 Hear Pronunciation</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.showBtn} onPress={() => setRevealed(true)}>
            <Text style={styles.showBtnTxt}>Say It Aloud, Then Tap to Reveal</Text>
          </TouchableOpacity>
        )}
      </View>

      {revealed && (
        <View style={styles.rateRow}>
          {(['again', 'hard', 'good', 'easy'] as SrsRating[]).map((r) => (
            <TouchableOpacity key={r} style={styles.rateBtn} onPress={() => handleRate(r)}>
              <Text style={styles.rateTxt}>{r.toUpperCase()}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7F4', padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  doneTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A', textAlign: 'center' },
  doneSub: { fontSize: 13, color: '#475569', marginTop: 8, textAlign: 'center' },
  header: { fontSize: 16, fontWeight: '800', color: '#0F172A', marginBottom: 14 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  prompt: { fontSize: 12, color: '#64748B', fontWeight: '700' },
  en: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginTop: 10 },
  revealBox: { marginTop: 18, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#E2E8F0' },
  kn: { fontSize: 22, fontWeight: '800', color: '#1E293B' },
  rom: { fontSize: 15, fontWeight: '700', color: '#D97706', marginTop: 4 },
  tip: { fontSize: 12, color: '#475569', marginTop: 6 },
  audioBtn: {
    marginTop: 12,
    backgroundColor: '#1E293B',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  audioTxt: { color: '#FFFFFF', fontWeight: '700' },
  showBtn: {
    marginTop: 22,
    backgroundColor: '#D97706',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  showBtnTxt: { color: '#FFFFFF', fontWeight: '800' },
  rateRow: { flexDirection: 'row', gap: 8, marginTop: 14 },
  rateBtn: {
    flex: 1,
    backgroundColor: '#1E293B',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  rateTxt: { color: '#FFFFFF', fontWeight: '800', fontSize: 12 },
});
