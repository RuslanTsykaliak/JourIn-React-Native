import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import PromptInputSection from '../components/promptInputSection';
import AsyncStorage from '@react-native-async-storage/async-storage';

describe('PromptInputSection Integration', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('loads and saves journal entries correctly', async () => {
    const mockOnPromptGenerated = jest.fn();
    const initialEntries = {
      whatWentWell: 'Initial well',
      whatILearned: 'Initial learned',
      whatWouldDoDifferently: 'Initial differently',
      nextStep: 'Initial next',
    };
    await AsyncStorage.setItem('jourin_current_draft', JSON.stringify(initialEntries));

    const { getByDisplayValue, getByPlaceholderText } = render(
      <PromptInputSection onPromptGenerated={mockOnPromptGenerated} />
    );

    await waitFor(() => {
      expect(getByDisplayValue('Initial well')).toBeTruthy();
    });

    fireEvent.changeText(getByDisplayValue('Initial well'), 'Updated well');
    jest.advanceTimersByTime(500); // Debounce time

    const savedDraft = await AsyncStorage.getItem('jourin_current_draft');
    expect(JSON.parse(savedDraft!).whatWentWell).toBe('Updated well');
  });

  it('loads and saves user goal correctly', async () => {
    const mockOnPromptGenerated = jest.fn();
    await AsyncStorage.setItem('jourin_user_goal', JSON.stringify('Initial Goal'));

    const { getByDisplayValue } = render(
      <PromptInputSection onPromptGenerated={mockOnPromptGenerated} />
    );

    await waitFor(() => {
      expect(getByDisplayValue('Initial Goal')).toBeTruthy();
    });

    fireEvent.changeText(getByDisplayValue('Initial Goal'), 'Updated Goal');
    jest.advanceTimersByTime(500); // Debounce time

    const savedGoal = await AsyncStorage.getItem('jourin_user_goal');
    expect(JSON.parse(savedGoal!)).toBe('Updated Goal');
  });

  it('loads and saves custom titles correctly', async () => {
    const mockOnPromptGenerated = jest.fn();
    const initialTitles = {
      whatWentWell: 'Custom Well',
      whatILearned: 'Custom Learned',
      whatWouldDoDifferently: 'Custom Differently',
      nextStep: 'Custom Next',
    };
    await AsyncStorage.setItem('jourin_custom_titles', JSON.stringify(initialTitles));

    const { getByText, getByDisplayValue } = render(
      <PromptInputSection onPromptGenerated={mockOnPromptGenerated} />
    );

    await waitFor(() => {
      expect(getByText('Custom Well')).toBeTruthy();
    });

    // Simulate editing a custom title
    fireEvent(getByText('Custom Well'), 'longPress');
    const input = getByDisplayValue('Custom Well');
    fireEvent.changeText(input, 'New Custom Well');
    fireEvent(input, 'blur');
    jest.advanceTimersByTime(500); // Debounce time

    const savedTitles = await AsyncStorage.getItem('jourin_custom_titles');
    expect(JSON.parse(savedTitles!).whatWentWell).toBe('New Custom Well');
  });

  it('loads and saves prompt template correctly', async () => {
    const mockOnPromptGenerated = jest.fn();
    const initialTemplate = 'Initial template content';
    await AsyncStorage.setItem('jourin_prompt_template', initialTemplate);

    const { getByText, getByDisplayValue } = render(
      <PromptInputSection onPromptGenerated={mockOnPromptGenerated} />
    );

    await waitFor(() => {
      expect(getByText('Customize Prompt')).toBeTruthy();
    });

    fireEvent.press(getByText('Customize Prompt'));
    const templateInput = getByDisplayValue('Initial template content');
    fireEvent.changeText(templateInput, 'Updated template content');
    fireEvent.press(getByText('Save Template'));
    jest.advanceTimersByTime(500); // Debounce time

    const savedTemplate = await AsyncStorage.getItem('jourin_prompt_template');
    expect(savedTemplate).toBe('Updated template content');
  });
});
