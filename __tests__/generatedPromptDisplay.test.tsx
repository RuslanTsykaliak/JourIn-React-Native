import React from 'react';
import { render, fireEvent, queryByText, act } from '@testing-library/react-native';
import GeneratedPromptDisplay from '../components/generatedPromptDisplay';
import Clipboard from '@react-native-clipboard/clipboard';

// Mock Clipboard
jest.mock('react-native/Libraries/Components/Clipboard/Clipboard');

describe('GeneratedPromptDisplay', () => {
  const mockPrompt = 'This is a generated prompt.';

  it('renders the prompt and title', () => {
    const { getByText } = render(<GeneratedPromptDisplay prompt={mockPrompt} />);
    expect(getByText('Generated Prompt:')).toBeTruthy();
    expect(getByText(mockPrompt)).toBeTruthy();
  });

  it('toggles visibility when Hide/Show button is pressed', () => {
    const { getByText, queryByText } = render(<GeneratedPromptDisplay prompt={mockPrompt} />);

    expect(getByText(mockPrompt)).toBeTruthy(); // Initially visible

    fireEvent.press(getByText('Hide'));
    expect(queryByText(mockPrompt)).toBeNull(); // Hidden

    fireEvent.press(getByText('Show'));
    expect(getByText(mockPrompt)).toBeTruthy(); // Shown again
  });

  it('copies prompt to clipboard and shows success message', () => {
    jest.useFakeTimers();
    const setStringSpy = jest.spyOn(Clipboard, 'setString');

    const { getByText, queryByText } = render(<GeneratedPromptDisplay prompt={mockPrompt} />);

    fireEvent.press(getByText('Copy Prompt'));

    expect(setStringSpy).toHaveBeenCalledWith(mockPrompt);
    expect(getByText('Copied!')).toBeTruthy();

    act(() => {
      jest.advanceTimersByTime(2000);
    });
    expect(queryByText('Copied!')).toBeNull(); // Message disappears after 2 seconds

    setStringSpy.mockRestore();
    jest.useRealTimers();
  });
});


