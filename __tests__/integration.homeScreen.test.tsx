import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import HomeScreen from '../app/(tabs)/index';
import * as generatePromptTextModule from '../lib/utils/generatePromptText';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock generatePromptText to return a predictable value
jest.mock('../lib/utils/generatePromptText', () => ({
  generatePromptText: jest.fn(() => 'This is a test generated prompt.'),
}));

describe('HomeScreen Integration', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    jest.clearAllMocks();
  });

  it('displays a generated prompt after clicking the button', async () => {
    const { findByPlaceholderText, findByText } = render(<HomeScreen />);

    // Wait for the input to appear, allowing for any asynchronous rendering or hydration
    const whatWentWellInput = await findByPlaceholderText('What went well today?');
    expect(whatWentWellInput).toBeTruthy();

    // Fill in some journal entries
    await act(async () => {
      fireEvent.changeText(whatWentWellInput, 'Today went great!');
      fireEvent.changeText(
        await findByPlaceholderText('What did I learn today?'),
        'I learned a lot.'
      );
      jest.runAllTimers(); // Advance timers for debounced saves
      await Promise.resolve(); // Flush any microtasks
    });

    // Click the generate prompt button
    await act(async () => {
      fireEvent.press(await findByText('Generate Post Prompt'));
      jest.runAllTimers(); // Advance timers for any async operations triggered by button click
      await Promise.resolve(); // Flush any microtasks
    });

    // Wait for the generated prompt to appear
    const generatedPrompt = await findByText('This is a test generated prompt.');
    expect(generatedPrompt).toBeTruthy();
  });
});
