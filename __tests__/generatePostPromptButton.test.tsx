import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import GeneratePostPromptButton from '../components/generatePostPromptButton';

describe('GeneratePostPromptButton', () => {
  it('renders the button text', () => {
    const { getByText } = render(
      <GeneratePostPromptButton onGeneratePrompt={jest.fn()} />
    );
    expect(getByText('Generate Post Prompt')).toBeTruthy();
  });

  it('calls onGeneratePrompt when pressed', () => {
    const onGeneratePromptMock = jest.fn();
    const { getByText } = render(
      <GeneratePostPromptButton onGeneratePrompt={onGeneratePromptMock} />
    );

    fireEvent.press(getByText('Generate Post Prompt'));

    expect(onGeneratePromptMock).toHaveBeenCalledTimes(1);
  });
});