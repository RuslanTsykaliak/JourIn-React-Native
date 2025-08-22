import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import JournalHistorySection from '../components/journalHistorySection';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { JournalEntryWithTimestamp } from '../lib/types';
import Clipboard from '@react-native-clipboard/clipboard';

// Mock Clipboard
jest.mock('react-native/Libraries/Components/Clipboard/Clipboard');

describe('JournalHistorySection (Weekly Summary Functionality)', () => {
  const mockEntries: JournalEntryWithTimestamp[] = [
    {
      whatWentWell: 'Entry 1 - Well',
      whatILearned: 'Entry 1 - Learned',
      whatWouldDoDifferently: 'Entry 1 - Differently',
      nextStep: 'Entry 1 - Next',
      timestamp: new Date('2024-03-10T10:00:00Z').getTime(), // Sunday
    },
    {
      whatWentWell: 'Entry 2 - Well',
      whatILearned: 'Entry 2 - Learned',
      whatWouldDoDifferently: 'Entry 2 - Differently',
      nextStep: 'Entry 2 - Next',
      timestamp: new Date('2024-03-12T10:00:00Z').getTime(), // Tuesday
    },
    {
      whatWentWell: 'Entry 3 - Well',
      whatILearned: 'Entry 3 - Learned',
      whatWouldDoDifferently: 'Entry 3 - Differently',
      nextStep: 'Entry 3 - Next',
      timestamp: new Date('2024-03-16T10:00:00Z').getTime(), // Saturday
    },
    {
      whatWentWell: 'Entry 4 - Well',
      whatILearned: 'Entry 4 - Learned',
      whatWouldDoDifferently: 'Entry 4 - Differently',
      nextStep: 'Entry 4 - Next',
      timestamp: new Date('2024-03-17T10:00:00Z').getTime(), // Next Sunday
    },
  ];

  beforeEach(async () => {
    await AsyncStorage.clear();
    await AsyncStorage.setItem('jourin_past_entries', JSON.stringify(mockEntries));
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2024-03-13T10:00:00Z')); // Set current date to Wednesday in the week of entries
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('generates weekly summary for the current week', async () => {
    const { getByText, getByPlaceholderText } = render(<JournalHistorySection newEntryToHistory={null} />);

    fireEvent.press(getByText('Generate Weekly Summary'));

    await waitFor(() => {
      expect(getByText('Weekly Summary')).toBeTruthy(); // Modal title
      expect(getByPlaceholderText('No journal entries found for this week.')).toBeTruthy(); // Placeholder for TextInput
    });

    const expectedSummaryPart1 = `--- Journal Entry (3/10/2024) ---
What went well today: Entry 1 - Well
What I learned today: Entry 1 - Learned
What I would do differently: Entry 1 - Differently
My next step: Entry 1 - Next`;

    const expectedSummaryPart2 = `--- Journal Entry (3/12/2024) ---
What went well today: Entry 2 - Well
What I learned today: Entry 2 - Learned
What I would do differently: Entry 2 - Differently
My next step: Entry 2 - Next`;

    const expectedSummaryPart3 = `--- Journal Entry (3/16/2024) ---
What went well today: Entry 3 - Well
What I learned today: Entry 3 - Learned
What I would do differently: Entry 3 - Differently
My next step: Entry 3 - Next`;

    const summaryTextInput = getByPlaceholderText('No journal entries found for this week.');
    expect(summaryTextInput.props.value).toContain(expectedSummaryPart1);
    expect(summaryTextInput.props.value).toContain(expectedSummaryPart2);
    expect(summaryTextInput.props.value).toContain(expectedSummaryPart3);
  });

  it('navigates to previous and next weeks', async () => {
    const { getByText } = render(<JournalHistorySection newEntryToHistory={null} />);

    // Initial week should be around 3/10/2024 - 3/16/2024
    expect(getByText('3/10/2024 - 3/16/2024')).toBeTruthy();

    fireEvent.press(getByText('Previous'));
    expect(getByText('3/3/2024 - 3/9/2024')).toBeTruthy();

    fireEvent.press(getByText('Next'));
    expect(getByText('3/10/2024 - 3/16/2024')).toBeTruthy();
  });

  it('copies weekly summary to clipboard', async () => {
    const setStringSpy = jest.spyOn(Clipboard, 'setString');
    const { getByText, getByPlaceholderText } = render(<JournalHistorySection newEntryToHistory={null} />);

    fireEvent.press(getByText('Generate Weekly Summary'));

    await waitFor(() => {
      expect(getByText('Weekly Summary')).toBeTruthy();
    });

    fireEvent.press(getByText('Copy to Clipboard'));

    expect(setStringSpy).toHaveBeenCalledWith(expect.stringContaining('Entry 1 - Well'));
    expect(getByText('Copied!')).toBeTruthy();

    jest.advanceTimersByTime(2000);
    expect(getByText('Copied!')).toBeFalsy();

    setStringSpy.mockRestore();
  });

  it('closes the weekly summary modal', async () => {
    const { getByText, queryByText } = render(<JournalHistorySection newEntryToHistory={null} />);

    fireEvent.press(getByText('Generate Weekly Summary'));

    await waitFor(() => {
      expect(getByText('Weekly Summary')).toBeTruthy();
    });

    fireEvent.press(getByText('Close'));

    await waitFor(() => {
      expect(queryByText('Weekly Summary')).toBeNull();
    });
  });
});
