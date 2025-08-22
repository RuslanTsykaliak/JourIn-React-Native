import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import JournalHistorySection from '../components/journalHistorySection';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { JournalEntryWithTimestamp } from '../lib/types';
import Clipboard from '@react-native-clipboard/clipboard';

// Mock Clipboard
jest.mock('react-native/Libraries/Components/Clipboard/Clipboard');

describe('JournalHistorySection (Core Functionality)', () => {
  const mockEntries: JournalEntryWithTimestamp[] = [
    {
      whatWentWell: 'Entry 1 - Well',
      whatILearned: 'Entry 1 - Learned',
      whatWouldDoDifferently: 'Entry 1 - Differently',
      nextStep: 'Entry 1 - Next',
      timestamp: 1678886400000, // March 15, 2023 00:00:00 GMT
      customTitles: {
        whatWentWell: 'Well 1',
        whatILearned: 'Learned 1',
        whatWouldDoDifferently: 'Diff 1',
        nextStep: 'Next 1',
      },
    },
    {
      whatWentWell: 'Entry 2 - Well',
      whatILearned: 'Entry 2 - Learned',
      whatWouldDoDifferently: 'Entry 2 - Differently',
      nextStep: 'Entry 2 - Next',
      timestamp: 1678972800000, // March 16, 2023 00:00:00 GMT
      customTitles: {
        whatWentWell: 'Well 2',
        whatILearned: 'Learned 2',
        whatWouldDoDifferently: 'Diff 2',
        nextStep: 'Next 2',
      },
    },
    {
      whatWentWell: 'Entry 3 - Well',
      whatILearned: 'Entry 3 - Learned',
      whatWouldDoDifferently: 'Entry 3 - Differently',
      nextStep: 'Entry 3 - Next',
      timestamp: 1679059200000, // March 17, 2023 00:00:00 GMT
    },
    {
      whatWentWell: 'Entry 4 - Well',
      whatILearned: 'Entry 4 - Learned',
      whatWouldDoDifferently: 'Entry 4 - Differently',
      nextStep: 'Entry 4 - Next',
      timestamp: 1679145600000, // March 18, 2023 00:00:00 GMT
    },
    {
      whatWentWell: 'Entry 5 - Well',
      whatILearned: 'Entry 5 - Learned',
      whatWouldDoDifferently: 'Entry 5 - Differently',
      nextStep: 'Entry 5 - Next',
      timestamp: 1679232000000, // March 19, 2023 00:00:00 GMT
    },
    {
      whatWentWell: 'Entry 6 - Well',
      whatILearned: 'Entry 6 - Learned',
      whatWouldDoDifferently: 'Entry 6 - Differently',
      nextStep: 'Entry 6 - Next',
      timestamp: 1679318400000, // March 20, 2023 00:00:00 GMT
    },
  ];

  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('loads past entries from AsyncStorage on mount', async () => {
    await AsyncStorage.setItem('jourin_past_entries', JSON.stringify(mockEntries));
    const { getByText } = render(<JournalHistorySection newEntryToHistory={null} />);

    await waitFor(() => {
      expect(getByText('Entry 1 - Well')).toBeTruthy();
      expect(getByText('Entry 2 - Well')).toBeTruthy();
    });
  });

  it('adds a new entry to history and saves to AsyncStorage', async () => {
    const newEntry: JournalEntryWithTimestamp = {
      whatWentWell: 'New Entry - Well',
      whatILearned: 'New Entry - Learned',
      whatWouldDoDifferently: 'New Entry - Differently',
      nextStep: 'New Entry - Next',
      timestamp: Date.now(),
    };

    const { getByText } = render(<JournalHistorySection newEntryToHistory={newEntry} />);

    await waitFor(() => {
      expect(getByText('New Entry - Well')).toBeTruthy();
    });

    const savedEntries = await AsyncStorage.getItem('jourin_past_entries');
    expect(JSON.parse(savedEntries!)[0].whatWentWell).toBe('New Entry - Well');
  });

  it('displays initial number of entries and shows more/less', async () => {
    await AsyncStorage.setItem('jourin_past_entries', JSON.stringify(mockEntries));
    const { getByText, queryByText } = render(<JournalHistorySection newEntryToHistory={null} />);

    await waitFor(() => {
      expect(getByText('Entry 5 - Well')).toBeTruthy(); // Initial 5 entries
      expect(queryByText('Entry 6 - Well')).toBeNull(); // 6th entry not visible initially
    });

    fireEvent.press(getByText('Show More'));

    await waitFor(() => {
      expect(getByText('Entry 6 - Well')).toBeTruthy(); // 6th entry now visible
    });

    fireEvent.press(getByText('Show Less'));

    await waitFor(() => {
      expect(queryByText('Entry 6 - Well')).toBeNull(); // 6th entry hidden again
    });
  });

  it('copies individual entry text to clipboard', async () => {
    const setStringSpy = jest.spyOn(Clipboard, 'setString');
    await AsyncStorage.setItem('jourin_past_entries', JSON.stringify(mockEntries));
    const { getAllByText } = render(<JournalHistorySection newEntryToHistory={null} />);

    await waitFor(() => {
      expect(getAllByText('Copy Text')[0]).toBeTruthy();
    });

    fireEvent.press(getAllByText('Copy Text')[0]);

    const expectedText = `
--- Journal Entry (${new Date(mockEntries[0].timestamp).toLocaleString()}) ---
Well 1:
Entry 1 - Well

Learned 1:
Entry 1 - Learned

Diff 1:
Entry 1 - Differently

Next 1:
Entry 1 - Next
`;

    expect(setStringSpy).toHaveBeenCalledWith(expectedText);
    expect(getAllByText('Copied!')[0]).toBeTruthy();

    jest.advanceTimersByTime(2000);
    expect(getAllByText('Copied!')[0]).toBeFalsy();

    setStringSpy.mockRestore();
  });
});
