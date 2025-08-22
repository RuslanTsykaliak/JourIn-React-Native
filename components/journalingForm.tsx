import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { CustomTitles, JournalEntries } from '../lib/types';
import EditableTitle from './editableTitle';

interface JournalingFormProps {
  journalEntries: JournalEntries;
  onJournalEntriesChange: (entries: JournalEntries) => void;
  customTitles: CustomTitles;
  onCustomTitleChange: (key: keyof CustomTitles, value: string) => void;
}

export default function JournalingForm({
  journalEntries,
  onJournalEntriesChange,
  customTitles,
  onCustomTitleChange,
}: JournalingFormProps) {
  const handleChange = (name: keyof JournalEntries, value: string) => {
    onJournalEntriesChange({
      ...journalEntries,
      [name]: value,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <EditableTitle
          initialValue={customTitles.whatWentWell}
          onSave={(newValue) => onCustomTitleChange('whatWentWell', newValue)}
          fieldKey="whatWentWell"
        />
        <TextInput
          style={styles.input}
          placeholder="Reflect on your achievements and positive experiences..."
          placeholderTextColor="#6B7280"
          value={journalEntries.whatWentWell}
          onChangeText={(text) => handleChange('whatWentWell', text)}
          multiline
        />
      </View>

      <View style={styles.inputContainer}>
        <EditableTitle
          initialValue={customTitles.whatILearned}
          onSave={(newValue) => onCustomTitleChange('whatILearned', newValue)}
          fieldKey="whatILearned"
        />
        <TextInput
          style={styles.input}
          placeholder="Jot down new insights, skills, or knowledge gained..."
          placeholderTextColor="#6B7280"
          value={journalEntries.whatILearned}
          onChangeText={(text) => handleChange('whatILearned', text)}
          multiline
        />
      </View>

      <View style={styles.inputContainer}>
        <EditableTitle
          initialValue={customTitles.whatWouldDoDifferently}
          onSave={(newValue) => onCustomTitleChange('whatWouldDoDifferently', newValue)}
          fieldKey="whatWouldDoDifferently"
        />
        <TextInput
          style={styles.input}
          placeholder="Consider areas for improvement and alternative approaches..."
          placeholderTextColor="#6B7280"
          value={journalEntries.whatWouldDoDifferently}
          onChangeText={(text) => handleChange('whatWouldDoDifferently', text)}
          multiline
        />
      </View>

      <View style={styles.inputContainer}>
        <EditableTitle
          initialValue={customTitles.nextStep}
          onSave={(newValue) => onCustomTitleChange('nextStep', newValue)}
          fieldKey="nextStep"
        />
        <TextInput
          style={styles.input}
          placeholder="Outline the specific actions you’ll take tomorrow..."
          placeholderTextColor="#6B7280"
          value={journalEntries.nextStep}
          onChangeText={(text) => handleChange('nextStep', text)}
          multiline
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 32,
    width: '100%',
  },
  inputContainer: {
    marginBottom: 24,
  },
  input: {
    marginTop: 8,
    height: 100,
    borderColor: '#4B5563',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    backgroundColor: '#374151',
    color: '#F9FAFB',
    textAlignVertical: 'top',
  },
});
