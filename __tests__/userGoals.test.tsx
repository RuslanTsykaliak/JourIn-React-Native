import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import PromptInputSection from '../components/promptInputSection';
import AsyncStorage from '@react-native-async-storage/async-storage';

describe('PromptInputSection user goal', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('should save user goal to AsyncStorage and restore it on reload', async () => {
    const handlePromptGenerated = jest.fn();
    const { rerender, getByPlaceholderText, queryByTestId } = render(<PromptInputSection onPromptGenerated={handlePromptGenerated} />);

    // Wait for hydration to complete (ActivityIndicator to disappear)
    await waitFor(() => expect(queryByTestId('activity-indicator')).toBeNull());

    const goalInput = getByPlaceholderText("Your goal (e.g., 'Find a fullstack position')");
    fireEvent.changeText(goalInput, 'My test goal');

    await waitFor(async () => {
      expect(await AsyncStorage.getItem('jourin_user_goal')).toBe(JSON.stringify('My test goal'));
    });

    // Simulate a reload by rerendering the component
    await act(async () => {
      rerender(<PromptInputSection onPromptGenerated={handlePromptGenerated} />);
    });

    // Wait for hydration to complete after rerender
    await waitFor(() => expect(queryByTestId('activity-indicator')).toBeNull());

    const goalInputAfterReload = getByPlaceholderText("Your goal (e.g., 'Find a fullstack position')");
    expect(goalInputAfterReload.props.value).toBe('My test goal');
  });
});