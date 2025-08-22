import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import Header from '../../components/Header';
import PromptInputSection from '../../components/promptInputSection';
import GeneratedPromptDisplay from '@/components/generatedPromptDisplay';
import JournalHistorySection from '../../components/journalHistorySection';
import RewardPopup from '../../components/rewardPopup';
import { JournalEntries, CustomTitles, JournalEntryWithTimestamp } from '../../lib/types';
import { getStreakData, updateStreak } from '../../lib/fireUp';

const MILESTONES = [7, 30, 365, 1461];

export default function HomeScreen() {
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [newEntryForHistory, setNewEntryForHistory] = useState<JournalEntryWithTimestamp | null>(null);
  const [showRewardPopup, setShowRewardPopup] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(0);

  useEffect(() => {
    const checkStreak = async () => {
      const data = await getStreakData();
      setCurrentStreak(data.currentStreak);
    };
    checkStreak();
  }, []);

  const handlePromptGenerated = async (prompt: string, entry: JournalEntries, customTitles: CustomTitles) => {
    setGeneratedPrompt(prompt);
    setNewEntryForHistory({ ...entry, timestamp: Date.now(), customTitles });

    await updateStreak();
    const data = await getStreakData();
    setCurrentStreak(data.currentStreak);

    if (MILESTONES.includes(data.currentStreak)) {
      setShowRewardPopup(true);
    }
  };

  return (
    <View style={styles.container}>
      <Header currentStreak={currentStreak} />
      <ScrollView style={styles.scrollView}>
        <PromptInputSection onPromptGenerated={handlePromptGenerated} />
        {generatedPrompt ? <GeneratedPromptDisplay prompt={generatedPrompt} /> : null}
        <JournalHistorySection newEntryToHistory={newEntryForHistory} />
      </ScrollView>
      <RewardPopup
        streak={currentStreak}
        visible={showRewardPopup}
        onClose={() => setShowRewardPopup(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    alignItems: 'center',
    paddingTop: 50,
  },
  scrollView: {
    width: '100%',
    paddingHorizontal: 16,
  },
});
