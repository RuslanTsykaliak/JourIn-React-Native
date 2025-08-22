import React, { useState, useEffect, useCallback } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import JournalingForm from './journalingForm';
import GeneratePostPromptButton from './generatePostPromptButton';
import PromptTemplateEditor from './promptTemplateEditor';
import { JournalEntries, CustomTitles } from '../lib/types';
import { debounce } from '../lib/utils/debounce';
import { generatePromptText } from '../lib/utils/generatePromptText';
import { defaultPromptTemplate } from '../lib/promptTemplate'; // Added import
import { updateStreak } from '../lib/fireUp';

const DEFAULT_CUSTOM_TITLES: CustomTitles = {
  whatWentWell: 'What went well today?',
  whatILearned: 'What did I learn today?',
  whatWouldDoDifferently: 'What would I do differently?',
  nextStep: 'What’s my next step?',
};

interface PromptInputSectionProps {
  onPromptGenerated: (prompt: string, entry: JournalEntries, customTitles: CustomTitles) => void;
}

export default function PromptInputSection({ onPromptGenerated }: PromptInputSectionProps) {
  const [journalEntries, setJournalEntries] = useState<JournalEntries>({
    whatWentWell: '',
    whatILearned: '',
    whatWouldDoDifferently: '',
    nextStep: '',
  });

  const [userGoal, setUserGoal] = useState<string>('');
  const [customTitles, setCustomTitles] = useState<CustomTitles>(DEFAULT_CUSTOM_TITLES);
  const [promptTemplate, setPromptTemplate] = useState<string>(defaultPromptTemplate); // Changed initial value
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedDraft = await AsyncStorage.getItem('jourin_current_draft');
        if (savedDraft) setJournalEntries(JSON.parse(savedDraft));

        const savedGoal = await AsyncStorage.getItem('jourin_user_goal');
        if (savedGoal) setUserGoal(JSON.parse(savedGoal));

        const savedCustomTitles = await AsyncStorage.getItem('jourin_custom_titles');
        if (savedCustomTitles) setCustomTitles(JSON.parse(savedCustomTitles));

        const savedTemplate = await AsyncStorage.getItem('jourin_prompt_template');
        if (savedTemplate) setPromptTemplate(savedTemplate);
        else setPromptTemplate(defaultPromptTemplate); // Added fallback

      } catch (e) {
        console.error("Failed to load data from AsyncStorage", e);
      } finally {
        setHasHydrated(true);
      }
    };

    loadData();
  }, []);

  const debouncedSave = useCallback(
    debounce(async (key: string, data: any) => {
      try {
        await AsyncStorage.setItem(key, JSON.stringify(data));
      } catch (e) {
        console.error(`Failed to save ${key} to AsyncStorage`, e);
      }
    }, 500),
    []
  );

  const handleJournalEntriesChange = (entries: JournalEntries) => {
    setJournalEntries(entries);
    debouncedSave('jourin_current_draft', entries);
  };

  const handleGoalInputChange = (text: string) => {
    setUserGoal(text);
    debouncedSave('jourin_user_goal', text);
  };

  const handleCustomTitleChange = (key: keyof CustomTitles, value: string) => {
    const newTitles = { ...customTitles, [key]: value };
    setCustomTitles(newTitles);
    debouncedSave('jourin_custom_titles', newTitles);
  };

  const handleSaveTemplate = async (newTemplate: string) => {
    setPromptTemplate(newTemplate);
    try {
      await AsyncStorage.setItem('jourin_prompt_template', newTemplate);
    } catch (e) {
      console.error("Failed to save template to AsyncStorage", e);
    }
    setIsEditorOpen(false);
  };

  const handleGenerateClick = async () => {
    setIsLoading(true);
    try {
      const combinedEntries = { ...journalEntries, userGoal }; // Combine journalEntries and userGoal
      const prompt = generatePromptText(combinedEntries, customTitles, promptTemplate); // Pass combinedEntries

      const newEntry: JournalEntryWithTimestamp = {
        ...combinedEntries,
        customTitles: customTitles, // Ensure customTitles are saved
        generatedPrompt: prompt, // Add the generated prompt
        timestamp: Date.now(), // Add current timestamp
      };
      onPromptGenerated(prompt, newEntry, customTitles); // Pass the newEntry

      await updateStreak(); // Update the streak after generating the prompt

      setJournalEntries({
        whatWentWell: '',
        whatILearned: '',
        whatWouldDoDifferently: '',
        nextStep: '',
      });
      setUserGoal(''); // Clear userGoal
      await AsyncStorage.removeItem('jourin_current_draft'); // Await removeItem
      await AsyncStorage.removeItem('jourin_user_goal'); // Remove userGoal from storage
    } catch (error) {
      console.error(error);
      alert('Failed to generate post. ' + (error instanceof Error ? error.message : 'An unknown error occurred.'));
    } finally {
      setIsLoading(false);
    }
  };

  if (!hasHydrated) {
    return <ActivityIndicator size="large" color="#F9FAFB" testID="activity-indicator" />;
  }

  return (
    <View style={styles.container}>
      <JournalingForm
        journalEntries={journalEntries}
        onJournalEntriesChange={handleJournalEntriesChange}
        customTitles={customTitles}
        onCustomTitleChange={handleCustomTitleChange}
      />

      <View style={styles.goalContainer}>
        <TextInput
          style={styles.input}
          placeholder="Your goal (e.g., 'Find a fullstack position')"
          placeholderTextColor="#6B7280"
          value={userGoal}
          onChangeText={handleGoalInputChange}
        />
      </View>

      <View style={styles.buttonContainer}>
        {isLoading ? (
          <ActivityIndicator size="large" color="#F9FAFB" />
        ) : (
          <GeneratePostPromptButton
            onGeneratePrompt={handleGenerateClick}
          />
        )}
        <TouchableOpacity onPress={() => setIsEditorOpen(true)}>
          <Text style={styles.customizeButton}>Customize Prompt</Text>
        </TouchableOpacity>
      </View>

      <PromptTemplateEditor
        initialTemplate={promptTemplate}
        onSave={handleSaveTemplate}
        onClose={() => setIsEditorOpen(false)}
        visible={isEditorOpen}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 16,
  },
  goalContainer: {
    marginTop: 24,
  },
  input: {
    borderColor: '#4B5563',
    borderWidth: 1,
    borderRadius: 6,
    padding: 12,
    backgroundColor: '#374151',
    color: '#F9FAFB',
  },
  buttonContainer: {
    marginTop: 24,
    alignItems: 'center',
  },
  customizeButton: {
    marginTop: 8,
    color: '#60A5FA',
    textDecorationLine: 'underline',
  },
});