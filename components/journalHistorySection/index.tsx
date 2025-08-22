import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Clipboard } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { JournalEntryWithTimestamp } from '../../lib/types';

import { INITIAL_DISPLAY_COUNT } from './journalHistory.constants';
import { getStartOfWeek, getEndOfWeek } from './journalHistory.utils';
import { styles } from './journalHistory.styles';
import JournalEntryItem from './JournalEntryItem';
import WeeklySummaryModal from './WeeklySummaryModal';

interface JournalHistorySectionProps {
  newEntryToHistory: JournalEntryWithTimestamp | null;
}

export default function JournalHistorySection({ newEntryToHistory }: JournalHistorySectionProps) {
  const [pastEntries, setPastEntries] = useState<JournalEntryWithTimestamp[]>([]);
  const [displayCount, setDisplayCount] = useState(INITIAL_DISPLAY_COUNT);
  const [copyPastEntryTextSuccess, setCopyPastEntryTextSuccess] = useState<number | null>(null);
  const [copyGeneratedPromptSuccess, setCopyGeneratedPromptSuccess] = useState<number | null>(null);
  const [selectedWeekStart, setSelectedWeekStart] = useState<Date>(getStartOfWeek(new Date()));
  const [selectedWeekEnd, setSelectedWeekEnd] = useState<Date>(getEndOfWeek(new Date()));
  const [showSummaryModal, setShowSummaryModal] = useState<boolean>(false);
  const [weeklySummaryText, setWeeklySummaryText] = useState<string>('');
  const [copySummarySuccess, setCopySummarySuccess] = useState<boolean>(false);

  useEffect(() => {
    const loadPastEntries = async () => {
      const savedPastEntries = await AsyncStorage.getItem('jourin_past_entries');
      if (savedPastEntries) {
        try {
          setPastEntries(JSON.parse(savedPastEntries));
        } catch (e) {
          console.error("Failed to parse past entries from AsyncStorage", e);
        }
      }
    };
    loadPastEntries();
  }, []);

  useEffect(() => {
    if (newEntryToHistory) {
      const updatedEntries = [newEntryToHistory, ...pastEntries].slice(0, 100);
      setPastEntries(updatedEntries);
      AsyncStorage.setItem('jourin_past_entries', JSON.stringify(updatedEntries));
    }
  }, [newEntryToHistory]);

  const handlePreviousWeek = () => {
    const newDate = new Date(selectedWeekStart);
    newDate.setDate(newDate.getDate() - 7);
    setSelectedWeekStart(getStartOfWeek(newDate));
    setSelectedWeekEnd(getEndOfWeek(newDate));
  };

  const handleNextWeek = () => {
    const newDate = new Date(selectedWeekStart);
    newDate.setDate(newDate.getDate() + 7);
    setSelectedWeekStart(getStartOfWeek(newDate));
    setSelectedWeekEnd(getEndOfWeek(newDate));
  };

  const generateWeeklySummary = () => {
    const entriesInWeek = pastEntries.filter(entry => {
      const entryDate = new Date(entry.timestamp);
      return entryDate >= selectedWeekStart && entryDate <= selectedWeekEnd;
    });

    if (entriesInWeek.length === 0) {
      setWeeklySummaryText('No journal entries found for this week.');
    } else {
      const summary = entriesInWeek.map(entry => {
        const defaultTitles = {
          whatWentWell: "What went well today",
          whatILearned: "What I learned today",
          whatWouldDoDifferently: "What I would do differently",
          nextStep: "My next step",
        };
        const title = entry.customTitles || defaultTitles;
        return (
          "---\"n" +
          `Journal Entry (${new Date(entry.timestamp).toLocaleDateString()}) ---` + "\n" +
          `${title.whatWentWell}: ${entry.whatWentWell}\n` +
          `${title.whatILearned}: ${entry.whatILearned}\n` +
          `${title.whatWouldDoDifferently}: ${entry.whatWouldDoDifferently}\n` +
          `${title.nextStep}: ${entry.nextStep}\n`
        );
      }).join("\n\n");
      setWeeklySummaryText(summary);
    }
    setShowSummaryModal(true);
  };

  // Original logic for copying raw entry text
  const copyPastEntryTextToClipboard = (entry: JournalEntryWithTimestamp) => {
    const defaultTitles = {
      whatWentWell: "What went well today",
      whatILearned: "What I learned today",
      whatWouldDoDifferently: "What I would do differently",
      nextStep: "My next step",
    };

    const title = entry.customTitles || defaultTitles;

    const textToCopy = `
--- Journal Entry (${new Date(entry.timestamp).toLocaleString()}) ---
${title.whatWentWell}:
${entry.whatWentWell}

${title.whatILearned}:
${entry.whatILearned}

${title.whatWouldDoDifferently}:
${entry.whatWouldDoDifferently}

${title.nextStep}:
${entry.nextStep}
`;
    Clipboard.setString(textToCopy);
    setCopyPastEntryTextSuccess(entry.timestamp);
    setTimeout(() => setCopyPastEntryTextSuccess(null), 2000);
  };

  // New function for copying generated prompt
  const copyGeneratedPromptToClipboard = (entry: JournalEntryWithTimestamp) => {
    if (entry.generatedPrompt) {
      Clipboard.setString(entry.generatedPrompt);
      setCopyGeneratedPromptSuccess(entry.timestamp);
      setTimeout(() => setCopyGeneratedPromptSuccess(null), 2000);
    }
  };

  const handleShowMore = () => {
    setDisplayCount(prevCount => prevCount + INITIAL_DISPLAY_COUNT);
  };

  const handleShowLess = () => {
    setDisplayCount(INITIAL_DISPLAY_COUNT);
  };

  return (
    <View style={styles.container}>
      <View style={styles.weeklySummaryContainer}>
        <Text style={styles.title}>Weekly Summary</Text>
        <View style={styles.dateNavigationContainer}>
          <TouchableOpacity onPress={handlePreviousWeek} style={styles.navButton}>
            <Text style={styles.navButtonText}>Previous</Text>
          </TouchableOpacity>
          <Text style={styles.dateText}>{`${selectedWeekStart.toLocaleDateString()} - ${selectedWeekEnd.toLocaleDateString()}`}</Text>
          <TouchableOpacity onPress={handleNextWeek} style={styles.navButton}>
            <Text style={styles.navButtonText}>Next</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={generateWeeklySummary} style={styles.summaryButton}>
          <Text style={styles.summaryButtonText}>Generate Weekly Summary</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>Your Past Entries</Text>
      <FlatList
        data={pastEntries.slice(0, displayCount)}
        renderItem={({ item }) => (
          <JournalEntryItem
            item={item}
            copyPastEntryTextSuccess={copyPastEntryTextSuccess}
            copyGeneratedPromptSuccess={copyGeneratedPromptSuccess}
            copyPastEntryTextToClipboard={copyPastEntryTextToClipboard}
            copyGeneratedPromptToClipboard={copyGeneratedPromptToClipboard}
          />
        )}
        keyExtractor={(item) => item.timestamp.toString()}
      />
      <View style={styles.buttonsContainer}>
        {displayCount < pastEntries.length && (
          <TouchableOpacity onPress={handleShowMore} style={styles.button}>
            <Text style={styles.buttonText}>Show More</Text>
          </TouchableOpacity>
        )}
        {displayCount > INITIAL_DISPLAY_COUNT && (
          <TouchableOpacity onPress={handleShowLess} style={styles.button}>
            <Text style={styles.buttonText}>Show Less</Text>
          </TouchableOpacity>
        )}
      </View>

      <WeeklySummaryModal
        showSummaryModal={showSummaryModal}
        weeklySummaryText={weeklySummaryText}
        setWeeklySummaryText={setWeeklySummaryText}
        copySummarySuccess={copySummarySuccess}
        setCopySummarySuccess={setCopySummarySuccess}
        onClose={() => setShowSummaryModal(false)}
      />
    </View>
  );
}