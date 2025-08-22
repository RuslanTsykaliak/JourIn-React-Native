import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import PromptInputSection from '../components/promptInputSection';
import AsyncStorage from '@react-native-async-storage/async-storage';

describe('PromptInputSection save draft', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('should save journal entries to AsyncStorage and restore them on reload', async () => {
    const handlePromptGenerated = jest.fn();
    const { rerender, getByPlaceholderText, queryByTestId } = render(<PromptInputSection onPromptGenerated={handlePromptGenerated} />);

    // Wait for hydration to complete (ActivityIndicator to disappear)
    await waitFor(() => expect(queryByTestId('activity-indicator')).toBeNull());

    const whatWentWellTextarea = getByPlaceholderText('Reflect on your achievements and positive experiences...');
    fireEvent.changeText(whatWentWellTextarea, 'I had a great day!');

    await waitFor(async () => {
      const savedDraft = await AsyncStorage.getItem('jourin_current_draft');
      expect(savedDraft).not.toBeNull();
      const parsedDraft = JSON.parse(savedDraft as string);
      expect(parsedDraft.whatWentWell).toBe('I had a great day!');
    });

    // Simulate a reload by rerendering the component
    await act(async () => {
      rerender(<PromptInputSection onPromptGenerated={handlePromptGenerated} />);
    });

    // Wait for hydration to complete after rerender
    await waitFor(() => expect(queryByTestId('activity-indicator')).toBeNull());

    const whatWentWellTextareaAfterReload = getByPlaceholderText('Reflect on your achievements and positive experiences...');
    expect(whatWentWellTextareaAfterReload.props.value).toBe('I had a great day!');
  });
});