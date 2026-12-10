import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import {
  ProgressState,
  DayProgress,
  createEmptyProgress,
  loadProgress,
  saveProgress,
  importProgressCode,
  isReadingUnlocked,
} from './src/store/progressStore';
import { createInitialCard, reviewCard, SrsRating } from './src/engine/srs';
import { initOfflineSpeech } from './src/services/speechService';
import HomeScreen from './src/screens/HomeScreen';
import DayLessonScreen from './src/screens/DayLessonScreen';
import SrsReviewScreen from './src/screens/SrsReviewScreen';
import ProgressMatrixScreen from './src/screens/ProgressMatrixScreen';
import ScienceGuideScreen from './src/screens/ScienceGuideScreen';

type Tab = 'home' | 'srs' | 'matrix' | 'science';

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(createEmptyProgress());
  const [tab, setTab] = useState<Tab>('home');
  const [activeDay, setActiveDay] = useState<number | null>(null);

  useEffect(() => {
    initOfflineSpeech();
    loadProgress().then(setProgress);
  }, []);

  const commit = (next: ProgressState) => {
    setProgress(next);
    saveProgress(next);
  };

  const touchStreak = (state: ProgressState, addXp: number): ProgressState => {
    const today = new Date().toISOString().slice(0, 10);
    let streak = state.streak;
    if (state.lastActiveDate !== today) {
      streak = state.streak + 1;
    }
    return {
      ...state,
      streak,
      lastActiveDate: today,
      xp: state.xp + addXp,
    };
  };

  const handleUpdateGate = (day: number, gate: keyof DayProgress, value: boolean) => {
    const current = progress.days[day] || { listen: false, speak: false, quiz: false, read: false };
    const updated = touchStreak(
      {
        ...progress,
        days: { ...progress.days, [day]: { ...current, [gate]: value } },
      },
      value && !current[gate] ? 25 : 0
    );
    commit(updated);
  };

  const handleToggleCell = (day: number, gate: keyof DayProgress) => {
    const current = progress.days[day] || { listen: false, speak: false, quiz: false, read: false };
    handleUpdateGate(day, gate, !current[gate]);
  };

  const handleRateCard = (phraseId: string, rating: SrsRating) => {
    const card = progress.srs[phraseId] || createInitialCard(phraseId);
    const nextCard = reviewCard(card, rating);
    const updated = touchStreak(
      { ...progress, srs: { ...progress.srs, [phraseId]: nextCard } },
      10
    );
    commit(updated);
  };

  const handleTwoMinWin = () => {
    const updated = touchStreak(
      { ...progress, twoMinWins: progress.twoMinWins + 1 },
      15
    );
    commit(updated);
  };

  const handleImportCode = (code: string): boolean => {
    const restored = importProgressCode(code, progress);
    if (!restored) return false;
    commit(restored);
    return true;
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F7F4" />
      <View style={styles.body}>
        {activeDay !== null ? (
          <DayLessonScreen
            dayNumber={activeDay}
            dayProgress={progress.days[activeDay]}
            readingUnlocked={isReadingUnlocked(progress)}
            onUpdateGate={handleUpdateGate}
            onBack={() => setActiveDay(null)}
          />
        ) : tab === 'home' ? (
          <HomeScreen
            progress={progress}
            onSelectDay={(d) => setActiveDay(d)}
            onTwoMinWin={handleTwoMinWin}
          />
        ) : tab === 'srs' ? (
          <SrsReviewScreen progress={progress} onRateCard={handleRateCard} />
        ) : tab === 'matrix' ? (
          <ProgressMatrixScreen
            progress={progress}
            onToggleCell={handleToggleCell}
            onImportCode={handleImportCode}
            onToggleReadingUnlock={() =>
              commit({ ...progress, readingUnlockedManual: !progress.readingUnlockedManual })
            }
          />
        ) : (
          <ScienceGuideScreen />
        )}
      </View>

      {activeDay === null && (
        <View style={styles.nav}>
          {(
            [
              ['home', '🏠 30 Days'],
              ['srs', '🔁 SRS'],
              ['matrix', '🗂 Matrix'],
              ['science', '🧠 Science'],
            ] as [Tab, string][]
          ).map(([id, label]) => (
            <TouchableOpacity
              key={id}
              style={[styles.navItem, tab === id && styles.navItemActive]}
              onPress={() => setTab(id)}>
              <Text style={[styles.navTxt, tab === id && styles.navTxtActive]}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8F7F4' },
  body: { flex: 1 },
  nav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  navItem: { flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 10 },
  navItemActive: { backgroundColor: '#FEF3C7' },
  navTxt: { fontSize: 12, fontWeight: '700', color: '#64748B' },
  navTxtActive: { color: '#92400E' },
});
