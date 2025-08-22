import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import GeneratePostPromptButton from '../components/generatePostPromptButton';
import * as generatePromptTextModule from '../lib/utils/generatePromptText';

describe('GeneratePostPromptButton', () => {
  const mockJournalEntries = {
    whatWentWell: 'Test entry',
    whatILearned: '',
    whatWouldDoDifferently: '',
    nextStep: '',
  };

  it('renders the button text', () => {
    const { getByText } = render(
      <GeneratePostPromptButton
        journalEntries={mockJournalEntries}
        onGeneratePrompt={jest.fn()}
      />
    );
    expect(getByText('Generate Post Prompt')).toBeTruthy();
  });

  it('calls onGeneratePrompt with generated text when pressed', () => {
    const onGeneratePromptMock = jest.fn();
    const generatePromptTextSpy = jest.spyOn(generatePromptTextModule, 'generatePromptText');
    generatePromptTextSpy.mockReturnValue('Generated Prompt Text');

    const { getByText } = render(
      <GeneratePostPromptButton
        journalEntries={mockJournalEntries}
        onGeneratePrompt={onGeneratePromptMock}
      />
    );

    fireEvent.press(getByText('Generate Post Prompt'));

    expect(generatePromptTextSpy).toHaveBeenCalledWith(mockJournalEntries);
    expect(onGeneratePromptMock).toHaveBeenCalledWith('Generated Prompt Text');

    generatePromptTextSpy.mockRestore();
  });

  it('shows an alert if generatePromptText throws an error', () => {
    const onGeneratePromptMock = jest.fn();
    const generatePromptTextSpy = jest.spyOn(generatePromptTextModule, 'generatePromptText');
    generatePromptTextSpy.mockImplementation(() => {
      throw new Error('Test error');
    });
    const alertSpy = jest.spyOn(require('react-native').Alert, 'alert').mockImplementation(() => { });

    const { getByText } = render(
      <GeneratePostPromptButton
        journalEntries={mockJournalEntries}
        onGeneratePrompt={onGeneratePromptMock}
      />
    );

    fireEvent.press(getByText('Generate Post Prompt'));

    expect(alertSpy).toHaveBeenCalledWith('Test error');
    expect(onGeneratePromptMock).not.toHaveBeenCalled();

    generatePromptTextSpy.mockRestore();
    alertSpy.mockRestore();
  });
});
