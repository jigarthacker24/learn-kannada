import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import {
  ProgressState,
  DayProgress,
  exportProgressCode,
} from '../store/progressStore';

interface Props {
  progress: ProgressState;
  onToggleCell: (day: number, gate: keyof DayProgress) => void;
  onImportCode: (code: string) => boolean;
  onToggleReadingUnlock: () => void;
}

export default function ProgressMatrixScreen({
  progress,
  onToggleCell,
  onImportCode,
  onToggleReadingUnlock,
}: Props) {
  const [importText, setImportText] = useState('');
  const [status, setStatus] = useState('');
  const exported = exportProgressCode(progress);

  const handleImport = () => {
    const ok = onImportCode(importText);
    setStatus(ok ? '✓ Progress Matrix restored!' : '✗ Invalid KNG30 code. Please check and retry.');
    if (ok) setImportText('');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Reinstall-Safe Progress Matrix</Text>
      <Text style={styles.sub}>
        Save your portable code to Notes/WhatsApp before reinstalling, OR tap any cell below to
        manually mark days/skills you already know!
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Your Portable Progress Code (100% Offline Backup)</Text>
        <Text selectable style={styles.codeBox}>{exported}</Text>

        <Text style={[styles.label, { marginTop: 12 }]}>Restore from Saved Code</Text>
        <TextInput
          style={styles.input}
          placeholder="Paste KNG30-... code here"
          value={importText}
          onChangeText={setImportText}
        />
        <TouchableOpacity style={styles.btn} onPress={handleImport}>
          <Text style={styles.btnTxt}>Restore Progress Matrix</Text>
        </TouchableOpacity>
        {status ? <Text style={styles.status}>{status}</Text> : null}
      </View>

      <TouchableOpacity style={styles.unlockBtn} onPress={onToggleReadingUnlock}>
        <Text style={styles.unlockTxt}>
          {progress.readingUnlockedManual
            ? '✓ Reading Track Manually Unlocked (Tap to Auto-Gate)'
            : '🔓 Manually Unlock Days 16–30 Reading Track Now'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.label}>Manual 30-Day Skill Matrix (Tap L / S / Q / R to Toggle)</Text>
      <View style={styles.matrixCard}>
        {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
          const dp = progress.days[day];
          return (
            <View key={day} style={styles.row}>
              <Text style={styles.dayLbl}>Day {day}</Text>
              {(['listen', 'speak', 'quiz', 'read'] as (keyof DayProgress)[]).map((g) => (
                <TouchableOpacity
                  key={g}
                  style={[styles.cell, dp?.[g] && styles.cellOn]}
                  onPress={() => onToggleCell(day, g)}>
                  <Text style={[styles.cellTxt, dp?.[g] && styles.cellTxtOn]}>
                    {g[0].toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7F4' },
  content: { padding: 16, paddingBottom: 36 },
  title: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  sub: { fontSize: 12, color: '#475569', marginTop: 4, marginBottom: 14 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  label: { fontSize: 13, fontWeight: '800', color: '#0F172A', marginBottom: 6 },
  codeBox: {
    backgroundColor: '#F1F5F9',
    padding: 10,
    borderRadius: 8,
    fontFamily: 'monospace',
    fontSize: 11,
    color: '#0F172A',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 10,
    fontSize: 12,
    backgroundColor: '#FFFFFF',
  },
  btn: {
    backgroundColor: '#1E293B',
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
    marginTop: 8,
  },
  btnTxt: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  status: { marginTop: 8, fontSize: 12, fontWeight: '700', color: '#166534' },
  unlockBtn: {
    backgroundColor: '#EFF6FF',
    borderColor: '#2563EB',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginBottom: 14,
  },
  unlockTxt: { color: '#1E40AF', fontWeight: '700', fontSize: 12 },
  matrixCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  dayLbl: { width: 58, fontWeight: '700', fontSize: 12, color: '#334155' },
  cell: {
    width: 44,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cellOn: { backgroundColor: '#16A34A' },
  cellTxt: { fontWeight: '800', fontSize: 12, color: '#475569' },
  cellTxtOn: { color: '#FFFFFF' },
});
