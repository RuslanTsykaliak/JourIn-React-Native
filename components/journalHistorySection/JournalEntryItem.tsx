import React from 'react';
import { View, Text, TouchableOpacity, Clipboard } from 'react-native';
import { JournalEntryWithTimestamp } from '../../lib/types';
import { styles } from './journalHistory.styles'; // Import styles

interface JournalEntryItemProps {
  item: JournalEntryWithTimestamp;
  copyPastEntryTextSuccess: number | null;
  copyGeneratedPromptSuccess: number | null;
  copyPastEntryTextToClipboard: (entry: JournalEntryWithTimestamp) => void;
  copyGeneratedPromptToClipboard: (entry: JournalEntryWithTimestamp) => void;
}

const JournalEntryItem: React.FC<JournalEntryItemProps> = ({
  item,
  copyPastEntryTextSuccess,
  copyGeneratedPromptSuccess,
  copyPastEntryTextToClipboard,
  copyGeneratedPromptToClipboard,
}) => {
  const defaultTitles = {
    whatWentWell: "What went well today?",
    whatILearned: "What I learned today?",
    whatWouldDoDifferently: "What I would do differently?",
    nextStep: "What’s my next step?",
  };

  const titles = item.customTitles || defaultTitles;

  return (
    <View style={styles.entryContainer}>
      <View style={styles.entryHeader}>
        <Text style={styles.entryDate}>{new Date(item.timestamp).toLocaleString()}</Text>
        <View style={styles.buttonGroup}>
          <TouchableOpacity onPress={() => copyPastEntryTextToClipboard(item)} style={styles.copyButton}>
            <Text style={styles.copyButtonText}>
              {copyPastEntryTextSuccess === item.timestamp ? 'Copied!' : 'Copy Text'}
            </Text>
          </TouchableOpacity>
          {item.generatedPrompt && (
            <TouchableOpacity onPress={() => copyGeneratedPromptToClipboard(item)} style={[styles.copyButton, styles.copyPromptButton]}>
              <Text style={styles.copyButtonText}>
                {copyGeneratedPromptSuccess === item.timestamp ? 'Copied!' : 'Copy Prompt'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      <Text style={styles.entryText}><Text style={styles.entryTitle}>{titles.whatWentWell}:</Text> {item.whatWentWell}</Text>
      <Text style={styles.entryText}><Text style={styles.entryTitle}>{titles.whatILearned}:</Text> {item.whatILearned}</Text>
      <Text style={styles.entryText}><Text style={styles.entryTitle}>{titles.whatWouldDoDifferently}:</Text> {item.whatWouldDoDifferently}</Text>
      <Text style={styles.entryText}><Text style={styles.entryTitle}>{titles.nextStep}:</Text> {item.nextStep}</Text>
    </View>
  );
};

export default JournalEntryItem;