import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import JournalingForm from '../components/journalingForm';

describe('JournalingForm', () => {
  const mockJournalEntries = {
    whatWentWell: '',
    whatILearned: '',
    whatWouldDoDifferently: '',
    nextStep: '',
  };

  const mockCustomTitles = {
    whatWentWell: 'What went well today?',
    whatILearned: 'What did I learn today?',
    whatWouldDoDifferently: 'What would I do differently?',
    nextStep: 'What’s my next step?',
  };

  it('renders all text inputs with correct placeholders', () => {
    const { getByPlaceholderText } = render(
      <JournalingForm
        journalEntries={mockJournalEntries}
        onJournalEntriesChange={jest.fn()}
        customTitles={mockCustomTitles}
        onCustomTitleChange={jest.fn()}
      />
    );

    expect(getByPlaceholderText('Reflect on your achievements and positive experiences...')).toBeTruthy();
    expect(getByPlaceholderText('Jot down new insights, skills, or knowledge gained...')).toBeTruthy();
    expect(getByPlaceholderText('Consider areas for improvement and alternative approaches...')).toBeTruthy();
    expect(getByPlaceholderText('Outline the specific actions you’ll take tomorrow...')).toBeTruthy();
  });

  it('calls onJournalEntriesChange when text input changes', () => {
    const handleJournalEntriesChange = jest.fn();
    const { getByPlaceholderText } = render(
      <JournalingForm
        journalEntries={mockJournalEntries}
        onJournalEntriesChange={handleJournalEntriesChange}
        customTitles={mockCustomTitles}
        onCustomTitleChange={jest.fn()}
      />
    );

    const whatWentWellInput = getByPlaceholderText('Reflect on your achievements and positive experiences...');
    fireEvent.changeText(whatWentWellInput, 'New entry');

    expect(handleJournalEntriesChange).toHaveBeenCalledWith({
      ...mockJournalEntries,
      whatWentWell: 'New entry',
    });
  });
});
