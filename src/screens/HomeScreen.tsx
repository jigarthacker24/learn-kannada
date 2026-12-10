import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { CURRICULUM } from '../data/curriculum';
import {
  ProgressState,
  countMasteredDays,
  isDayMastered,
  isReadingUnlocked,
} from '../store/progressStore';

interface Props {
  progress: ProgressState;
  onSelectDay: (day: number) => void;
  onTwoMinWin: () => void;
}

export default function HomeScreen({ progress, onSelectDay, onTwoMinWin }: Props) {
  const mastered = countMasteredDays(progress);
  const readingOpen = isReadingUnlocked(progress);
  const nextDay = CURRICULUM.find((d) => !isDayMastered(progress.days[d.day]))?.day ?? 30;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.heroEyebrow}>100% OFFLINE • BENGALURU SPOKEN KANNADA</Text>
        <Text style={styles.heroTitle}>Namma Kannada 30</Text>
        <Text style={styles.heroSub}>
          Speak naturally in 30 days using German CEFR sequencing + Atomic Habits.
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{progress.streak}d</Text>
            <Text style={styles.statLbl}>Streak</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{mastered}/30</Text>
            <Text style={styles.statLbl}>Mastered</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{progress.xp}</Text>
            <Text style={styles.statLbl}>XP</Text>
          </View>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => onSelectDay(nextDay)}>
            <Text style={styles.primaryBtnTxt}>Continue Day {nextDay} →</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={onTwoMinWin}>
            <Text style={styles.secondaryBtnTxt}>⚡ 2-Min Habit Win</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>
          {readingOpen ? '🔓 Reading Track Unlocked!' : '🔒 Reading Track (Spoken-First Gate)'}
        </Text>
        <Text style={styles.bannerBody}>
          {readingOpen
            ? 'Days 16–30 now include Bengaluru signage & Kannada script recognition.'
            : 'Clear 10 Speaking Gates in Days 1–15 to unlock script reading (or toggle in Progress Matrix).'}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Atomic Habits 30-Day Mastery Grid</Text>
      <View style={styles.grid}>
        {CURRICULUM.map((lesson) => {
          const dp = progress.days[lesson.day];
          const done = isDayMastered(dp);
          const partial = !done && (dp?.listen || dp?.speak || dp?.quiz);
          return (
            <TouchableOpacity
              key={lesson.day}
              style={[
                styles.dayCard,
                done && styles.dayCardDone,
                partial && styles.dayCardPartial,
              ]}
              onPress={() => onSelectDay(lesson.day)}>
              <View style={styles.dayHeader}>
                <Text style={styles.dayNum}>Day {lesson.day}</Text>
                <Text style={styles.cefr}>{lesson.cefr}</Text>
              </View>
              <Text style={styles.dayTitle} numberOfLines={2}>
                {lesson.title}
              </Text>
              <View style={styles.gateRow}>
                <Text style={[styles.gateDot, dp?.listen && styles.gateOn]}>L</Text>
                <Text style={[styles.gateDot, dp?.speak && styles.gateOn]}>S</Text>
                <Text style={[styles.gateDot, dp?.quiz && styles.gateOn]}>Q</Text>
                {lesson.reading && (
                  <Text style={[styles.gateDot, dp?.read && styles.gateRead]}>R</Text>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7F4' },
  content: { padding: 16, paddingBottom: 32 },
  hero: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  heroEyebrow: { color: '#FACC15', fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },
  heroTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '800', marginTop: 4 },
  heroSub: { color: '#CBD5E1', fontSize: 13, marginTop: 4, lineHeight: 18 },
  statsRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  statBox: {
    flex: 1,
    backgroundColor: '#334155',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  statVal: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  statLbl: { color: '#94A3B8', fontSize: 11, marginTop: 2 },
  actionRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  primaryBtn: {
    flex: 1.3,
    backgroundColor: '#D97706',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryBtnTxt: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  secondaryBtn: {
    flex: 1,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#475569',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryBtnTxt: { color: '#FDE68A', fontWeight: '700', fontSize: 13 },
  banner: {
    backgroundColor: '#FEF3C7',
    borderColor: '#F59E0B',
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
  },
  bannerTitle: { fontWeight: '800', color: '#92400E', fontSize: 13 },
  bannerBody: { color: '#78350F', fontSize: 12, marginTop: 3 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#0F172A', marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  dayCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  dayCardDone: { borderColor: '#16A34A', backgroundColor: '#F0FDF4' },
  dayCardPartial: { borderColor: '#F59E0B', backgroundColor: '#FFFBEB' },
  dayHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dayNum: { fontWeight: '800', color: '#0F172A', fontSize: 13 },
  cefr: { fontSize: 10, fontWeight: '700', color: '#64748B' },
  dayTitle: { fontSize: 12, color: '#334155', marginTop: 6, minHeight: 32 },
  gateRow: { flexDirection: 'row', gap: 6, marginTop: 8 },
  gateDot: {
    width: 22,
    height: 22,
    borderRadius: 6,
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: '#E2E8F0',
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
  },
  gateOn: { backgroundColor: '#16A34A', color: '#FFFFFF' },
  gateRead: { backgroundColor: '#2563EB', color: '#FFFFFF' },
});
