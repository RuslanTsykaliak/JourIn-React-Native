import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import JournalHistorySection from '@/components/journalHistorySection';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
  removeItem: jest.fn(() => Promise.resolve()),
}));

describe('Journal History Title Update Functionality', () => {
  const mockJournalEntry = {
    whatWentWell: 'Learned React Native',
    whatILearned: 'State management',
    whatWouldDoDifferently: 'More practice',
    nextStep: 'Build an app',
    timestamp: Date.now(),
    generatedPrompt: 'Generated prompt text',
    customTitles: {
      whatWentWell: 'My Wins',
      whatILearned: 'New Knowledge',
      whatWouldDoDifferently: 'Improvements',
      nextStep: 'Future Actions',
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('displays initial custom title in journal history', async () => {
    (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
      if (key === 'jourin_past_entries') {
        return Promise.resolve(JSON.stringify([mockJournalEntry]));
      }
      if (key.startsWith('editable_title_')) {
        return Promise.resolve(null);
      }
      return Promise.resolve(null);
    });

    const renderResult = render(
      <JournalHistorySection newEntryToHistory={null} />
    );

    await waitFor(() => {
      expect(renderResult.getByText('My Wins:')).toBeTruthy();
    });
  });

  it('displays updated custom title in journal history', async () => {
    // Mock AsyncStorage to return updated data from the start
    (AsyncStorage.getItem as jest.Mock).mockImplementation((key: string) => {
      if (key === 'jourin_past_entries') {
        const updatedMockJournalEntry = {
          ...mockJournalEntry,
          customTitles: {
            ...mockJournalEntry.customTitles,
            whatWentWell: 'My Big Wins',
          },
        };
        return Promise.resolve(JSON.stringify([updatedMockJournalEntry]));
      }
      if (key === 'editable_title_whatWentWell') {
        return Promise.resolve('My Big Wins');
      }
      return Promise.resolve(null);
    });

    const renderResult = render(
      <JournalHistorySection newEntryToHistory={null} />
    );

    // Wait for the updated title to be displayed
    await waitFor(() => {
      expect(renderResult.getByText('My Big Wins:')).toBeTruthy();
    });
  });
});