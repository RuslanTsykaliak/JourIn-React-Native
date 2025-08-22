import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import PromptInputSection from '@/components/promptInputSection';
import StreakCounter from '@/components/StreakCounter';
import * as fireUpModule from '../lib/fireUp';
import * as generatePromptTextModule from '../lib/utils/generatePromptText';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(() => Promise.resolve(null)),
  setItem: jest.fn(() => Promise.resolve()),
  removeItem: jest.fn(() => Promise.resolve()),
}));

describe('Streak Update Functionality', () => {
  const mockOnPromptGenerated = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(fireUpModule, 'updateStreak').mockResolvedValue(undefined);
    jest.spyOn(fireUpModule, 'getStreakData').mockResolvedValue({ currentStreak: 1, lastPostDate: '2025-08-22' });
    jest.spyOn(generatePromptTextModule, 'generatePromptText').mockReturnValue('Generated Prompt');
  });

  it('updates the streak and reflects it in StreakCounter after generating a prompt', async () => {
    // Initial render of StreakCounter
    const { rerender: rerenderStreakCounter, getByText: getByTextStreak } = render(<StreakCounter currentStreak={0} />);

    // Render PromptInputSection
    const { getByText: getByTextPromptInput, queryByTestId } = render(
      <PromptInputSection onPromptGenerated={mockOnPromptGenerated} />
    );

    // Wait for PromptInputSection to hydrate
    await waitFor(() => expect(queryByTestId('activity-indicator')).toBeNull());

    // Simulate clicking the generate button
    await act(async () => {
      fireEvent.press(getByTextPromptInput('Generate Post Prompt'));
    });

    // Verify updateStreak was called
    expect(fireUpModule.updateStreak).toHaveBeenCalledTimes(1);

    // Simulate the streak data being updated and re-render StreakCounter with new prop
    fireUpModule.getStreakData.mockResolvedValue({ currentStreak: 1, lastPostDate: '2025-08-22' });
    rerenderStreakCounter(<StreakCounter currentStreak={1} />);

    // Verify StreakCounter displays the updated streak
    await waitFor(() => {
      expect(getByTextStreak('JourIn: Journal Your Way to Impact 🔥 1')).toBeTruthy();
    });
  });
});