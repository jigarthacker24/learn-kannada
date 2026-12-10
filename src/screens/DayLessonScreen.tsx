import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { CURRICULUM } from '../data/curriculum';
import { DayProgress } from '../store/progressStore';
import {
  speakKannada,
  startKannadaListening,
  stopKannadaListening,
  scorePronunciation,
} from '../services/speechService';

interface Props {
  dayNumber: number;
  dayProgress: DayProgress;
  readingUnlocked: boolean;
  onUpdateGate: (day: number, gate: keyof DayProgress, value: boolean) => void;
  onBack: () => void;
}

export default function DayLessonScreen({
  dayNumber,
  dayProgress,
  readingUnlocked,
  onUpdateGate,
  onBack,
}: Props) {
  const lesson = CURRICULUM.find((d) => d.day === dayNumber) || CURRICULUM[0];
  const [tab, setTab] = useState<'learn' | 'speak' | 'quiz' | 'read'>('learn');
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [score, setScore] = useState<number | null>(null);
  const [speechErr, setSpeechErr] = useState('');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizChecked, setQuizChecked] = useState(false);

  const handleMicToggle = async () => {
    if (listening) {
      await stopKannadaListening();
      setListening(false);
      return;
    }
    setSpeechErr('');
    setTranscript('');
    setScore(null);
    setListening(true);
    startKannadaListening(
      (text) => {
        setListening(false);
        setTranscript(text);
        const s = scorePronunciation(lesson.speakTarget.kn, text);
        setScore(s);
        if (s >= 55) onUpdateGate(lesson.day, 'speak', true);
      },
      (err) => {
        setListening(false);
        setSpeechErr(err);
      }
    );
  };

  const checkQuiz = () => {
    setQuizChecked(true);
    const correct = lesson.quiz.filter((q, idx) => answers[idx] === q.ans).length;
    if (correct >= Math.ceil(lesson.quiz.length * 0.66)) {
      onUpdateGate(lesson.day, 'quiz', true);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={onBack} style={styles.backBtn}>
        <Text style={styles.backTxt}>← Back to 30-Day Grid</Text>
      </TouchableOpacity>

      <Text style={styles.eyebrow}>
        DAY {lesson.day} • {lesson.phase.toUpperCase()} ({lesson.cefr})
      </Text>
      <Text style={styles.title}>{lesson.title}</Text>
      <Text style={styles.goal}>Goal: {lesson.goal}</Text>

      <View style={styles.tipBox}>
        <Text style={styles.tipTitle}>Grammar & Fluency Hack</Text>
        <Text style={styles.tipBody}>{lesson.grammarTip}</Text>
      </View>

      <View style={styles.tabRow}>
        {(['learn', 'speak', 'quiz'] as const).map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tabBtn, tab === t && styles.tabBtnActive]}
            onPress={() => setTab(t)}>
            <Text style={[styles.tabTxt, tab === t && styles.tabTxtActive]}>
              {t === 'learn' ? '1. Listen' : t === 'speak' ? '2. Speak' : '3. Quiz'}
            </Text>
          </TouchableOpacity>
        ))}
        {lesson.reading && (
          <TouchableOpacity
            style={[styles.tabBtn, tab === 'read' && styles.tabBtnActive]}
            onPress={() => setTab('read')}>
            <Text style={[styles.tabTxt, tab === 'read' && styles.tabTxtActive]}>4. Read</Text>
          </TouchableOpacity>
        )}
      </View>

      {tab === 'learn' && (
        <View>
          {lesson.phrases.map((p) => (
            <View key={p.id} style={styles.card}>
              <Text style={styles.kn}>{p.kn}</Text>
              <Text style={styles.rom}>{p.rom}</Text>
              <Text style={styles.en}>{p.en}</Text>
              <Text style={styles.formal}>Formal written: {p.formal} • {p.tip}</Text>
              <View style={styles.audioRow}>
                <TouchableOpacity style={styles.audioBtn} onPress={() => speakKannada(p.kn, false)}>
                  <Text style={styles.audioTxt}>🔊 Natural (1.0x)</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.audioBtnSlow} onPress={() => speakKannada(p.kn, true)}>
                  <Text style={styles.audioTxtSlow}>🐢 Shadow (0.72x)</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          <Text style={styles.subHeading}>Real Bengaluru Dialogue</Text>
          <View style={styles.card}>
            {lesson.dialogue.map((line, i) => (
              <TouchableOpacity
                key={i}
                style={styles.dialogueRow}
                onPress={() => speakKannada(line.kn, false)}>
                <Text style={styles.speaker}>{line.speaker}:</Text>
                <Text style={styles.dKn}>{line.kn}</Text>
                <Text style={styles.dRom}>{line.rom}</Text>
                <Text style={styles.dEn}>{line.en}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            style={[styles.passBtn, dayProgress.listen && styles.passBtnDone]}
            onPress={() => onUpdateGate(lesson.day, 'listen', true)}>
            <Text style={styles.passBtnTxt}>
              {dayProgress.listen ? '✓ Listening & Shadowing Mastered' : 'Mark Listening Gate Complete'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {tab === 'speak' && (
        <View style={styles.card}>
          <Text style={styles.subHeading}>Active Speaking Gate</Text>
          <Text style={styles.en}>Listen once, shadow aloud, then test your voice offline:</Text>
          <Text style={[styles.kn, { marginTop: 12 }]}>{lesson.speakTarget.kn}</Text>
          <Text style={styles.rom}>{lesson.speakTarget.rom}</Text>
          <Text style={styles.en}>{lesson.speakTarget.en}</Text>

          <View style={styles.audioRow}>
            <TouchableOpacity
              style={styles.audioBtn}
              onPress={() => speakKannada(lesson.speakTarget.kn, true)}>
              <Text style={styles.audioTxt}>🐢 Hear Target</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.audioBtn, { backgroundColor: listening ? '#DC2626' : '#0F766E' }]}
              onPress={handleMicToggle}>
              <Text style={styles.audioTxt}>{listening ? '⏹ Stop Mic' : '🎙 Speak Now'}</Text>
            </TouchableOpacity>
          </View>

          {transcript ? (
            <Text style={styles.scoreBox}>
              Heard: "{transcript}" • Similarity: {score}%
            </Text>
          ) : null}
          {speechErr ? <Text style={styles.errBox}>{speechErr}</Text> : null}

          <TouchableOpacity
            style={[styles.passBtn, dayProgress.speak && styles.passBtnDone]}
            onPress={() => onUpdateGate(lesson.day, 'speak', true)}>
            <Text style={styles.passBtnTxt}>
              {dayProgress.speak
                ? '✓ Speaking Gate Passed'
                : 'I Spoke It Clearly 3x (Mark Speaking Complete)'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {tab === 'quiz' && (
        <View>
          {lesson.quiz.map((q, qIdx) => (
            <View key={qIdx} style={styles.card}>
              <Text style={styles.quizQ}>{qIdx + 1}. {q.q}</Text>
              {q.options.map((opt, oIdx) => {
                const picked = answers[qIdx] === oIdx;
                const isRight = quizChecked && oIdx === q.ans;
                const isWrong = quizChecked && picked && oIdx !== q.ans;
                return (
                  <TouchableOpacity
                    key={oIdx}
                    style={[
                      styles.optBtn,
                      picked && styles.optPicked,
                      isRight && styles.optRight,
                      isWrong && styles.optWrong,
                    ]}
                    onPress={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}>
                    <Text style={styles.optTxt}>{opt}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
          <TouchableOpacity style={styles.passBtn} onPress={checkQuiz}>
            <Text style={styles.passBtnTxt}>
              {dayProgress.quiz ? '✓ Quiz Gate Mastered (Check Again)' : 'Submit Quiz Gate'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {tab === 'read' && lesson.reading && (
        <View style={styles.card}>
          {!readingUnlocked ? (
            <Text style={styles.errBox}>
              🔒 Reading unlocks automatically after clearing 10 Speaking Gates in Days 1–15
              (so you build spoken fluency first!). You can also unlock it manually in the Progress Matrix tab.
            </Text>
          ) : (
            <>
              <Text style={styles.subHeading}>{lesson.reading.topic}</Text>
              {lesson.reading.items.map((item, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.dialogueRow}
                  onPress={() => speakKannada(item.kn, true)}>
                  <Text style={styles.kn}>{item.kn}</Text>
                  <Text style={styles.rom}>{item.rom}</Text>
                  <Text style={styles.en}>{item.en}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={[styles.passBtn, dayProgress.read && styles.passBtnDone]}
                onPress={() => onUpdateGate(lesson.day, 'read', true)}>
                <Text style={styles.passBtnTxt}>
                  {dayProgress.read ? '✓ Reading Gate Mastered' : 'Mark Reading Gate Complete'}
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7F4' },
  content: { padding: 16, paddingBottom: 40 },
  backBtn: { marginBottom: 10 },
  backTxt: { color: '#D97706', fontWeight: '700', fontSize: 14 },
  eyebrow: { fontSize: 11, fontWeight: '700', color: '#64748B' },
  title: { fontSize: 22, fontWeight: '800', color: '#0F172A', marginTop: 2 },
  goal: { fontSize: 13, color: '#334155', marginTop: 4, marginBottom: 12 },
  tipBox: {
    backgroundColor: '#EFF6FF',
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  tipTitle: { fontWeight: '800', color: '#1E40AF', fontSize: 12 },
  tipBody: { color: '#1E3A8A', fontSize: 12, marginTop: 3, lineHeight: 18 },
  tabRow: { flexDirection: 'row', gap: 6, marginBottom: 14 },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    alignItems: 'center',
  },
  tabBtnActive: { backgroundColor: '#1E293B' },
  tabTxt: { fontSize: 12, fontWeight: '700', color: '#334155' },
  tabTxtActive: { color: '#FFFFFF' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  kn: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  rom: { fontSize: 14, fontWeight: '700', color: '#D97706', marginTop: 2 },
  en: { fontSize: 14, color: '#334155', marginTop: 2 },
  formal: { fontSize: 11, color: '#64748B', marginTop: 6 },
  audioRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
  audioBtn: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  audioTxt: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  audioBtnSlow: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  audioTxtSlow: { color: '#92400E', fontSize: 12, fontWeight: '700' },
  subHeading: { fontSize: 15, fontWeight: '800', color: '#0F172A', marginBottom: 8 },
  dialogueRow: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    paddingVertical: 8,
  },
  speaker: { fontSize: 11, fontWeight: '800', color: '#2563EB' },
  dKn: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  dRom: { fontSize: 13, color: '#D97706' },
  dEn: { fontSize: 12, color: '#475569' },
  passBtn: {
    backgroundColor: '#D97706',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  passBtnDone: { backgroundColor: '#16A34A' },
  passBtnTxt: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
  scoreBox: { marginTop: 10, padding: 10, backgroundColor: '#F0FDF4', color: '#166534', borderRadius: 8 },
  errBox: { marginTop: 10, padding: 10, backgroundColor: '#FEF2F2', color: '#991B1B', borderRadius: 8, fontSize: 12 },
  quizQ: { fontSize: 14, fontWeight: '700', color: '#0F172A', marginBottom: 8 },
  optBtn: {
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    marginBottom: 6,
  },
  optPicked: { borderColor: '#2563EB', backgroundColor: '#EFF6FF' },
  optRight: { borderColor: '#16A34A', backgroundColor: '#DCFCE7' },
  optWrong: { borderColor: '#DC2626', backgroundColor: '#FEE2E2' },
  optTxt: { fontSize: 13, color: '#0F172A' },
});
