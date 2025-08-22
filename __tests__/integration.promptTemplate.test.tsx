import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import PromptInputSection from '../components/promptInputSection';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { defaultPromptTemplate } from '../lib/promptTemplate';

describe('PromptTemplateEditor Integration', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('opens and closes the PromptTemplateEditor modal', async () => {
    const mockOnPromptGenerated = jest.fn();
    const { getByText, queryByText } = render(
      <PromptInputSection onPromptGenerated={mockOnPromptGenerated} />
    );

    // Open the editor
    fireEvent.press(getByText('Customize Prompt'));
    await waitFor(() => {
      expect(getByText('Customize Prompt Template')).toBeTruthy();
    });

    // Close the editor
    fireEvent.press(getByText('Cancel'));
    await waitFor(() => {
      expect(queryByText('Customize Prompt Template')).toBeNull();
    });
  });

  it('saves a new template and loads it on subsequent renders', async () => {
    const mockOnPromptGenerated = jest.fn();
    const { getByText, getByDisplayValue, rerender } = render(
      <PromptInputSection onPromptGenerated={mockOnPromptGenerated} />
    );

    // Open editor and save a new template
    fireEvent.press(getByText('Customize Prompt'));
    const templateInput = getByDisplayValue(defaultPromptTemplate);
    fireEvent.changeText(templateInput, 'My new custom template');
    fireEvent.press(getByText('Save Template'));
    jest.advanceTimersByTime(500); // Debounce time

    // Re-render the component to simulate a fresh load
    rerender(<PromptInputSection onPromptGenerated={mockOnPromptGenerated} />);

    // Open editor again and check if the new template is loaded
    fireEvent.press(getByText('Customize Prompt'));
    await waitFor(() => {
      expect(getByDisplayValue('My new custom template')).toBeTruthy();
    });
  });

  it('resets template to default and saves it', async () => {
    const mockOnPromptGenerated = jest.fn();
    const { getByText, getByDisplayValue, rerender } = render(
      <PromptInputSection onPromptGenerated={mockOnPromptGenerated} />
    );

    // Open editor and save a new template
    fireEvent.press(getByText('Customize Prompt'));
    const templateInput = getByDisplayValue(defaultPromptTemplate);
    fireEvent.changeText(templateInput, 'Temporary custom template');
    fireEvent.press(getByText('Save Template'));
    jest.advanceTimersByTime(500); // Debounce time

    // Re-render to ensure it's loaded
    rerender(<PromptInputSection onPromptGenerated={mockOnPromptGenerated} />);

    // Open editor and reset to default
    fireEvent.press(getByText('Customize Prompt'));
    fireEvent.press(getByText('Reset to Default'));
    fireEvent.press(getByText('Save Template'));
    jest.advanceTimersByTime(500); // Debounce time

    // Re-render and check if default template is loaded
    rerender(<PromptInputSection onPromptGenerated={mockOnPromptGenerated} />);
    fireEvent.press(getByText('Customize Prompt'));
    await waitFor(() => {
      expect(getByDisplayValue(defaultPromptTemplate)).toBeTruthy();
    });
  });
});
