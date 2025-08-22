import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import PromptTemplateEditor from '../components/promptTemplateEditor';
import { defaultPromptTemplate } from '../lib/promptTemplate';

describe('PromptTemplateEditor', () => {
  const mockInitialTemplate = 'Initial template content';
  const mockOnSave = jest.fn();
  const mockOnClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly when visible', () => {
    const { getByText, getByDisplayValue } = render(
      <PromptTemplateEditor
        initialTemplate={mockInitialTemplate}
        onSave={mockOnSave}
        onClose={mockOnClose}
        visible={true}
      />
    );

    expect(getByText('Customize Prompt Template')).toBeTruthy();
    expect(getByDisplayValue(mockInitialTemplate)).toBeTruthy();
    expect(getByText('Reset to Default')).toBeTruthy();
    expect(getByText('Cancel')).toBeTruthy();
    expect(getByText('Save Template')).toBeTruthy();
  });

  it('does not render when not visible', () => {
    const { queryByText } = render(
      <PromptTemplateEditor
        initialTemplate={mockInitialTemplate}
        onSave={mockOnSave}
        onClose={mockOnClose}
        visible={false}
      />
    );

    expect(queryByText('Customize Prompt Template')).toBeNull();
  });

  it('updates template on text input change', () => {
    const { getByDisplayValue } = render(
      <PromptTemplateEditor
        initialTemplate={mockInitialTemplate}
        onSave={mockOnSave}
        onClose={mockOnClose}
        visible={true}
      />
    );

    const input = getByDisplayValue(mockInitialTemplate);
    fireEvent.changeText(input, 'New template content');
    expect(input.props.value).toBe('New template content');
  });

  it('calls onSave and onClose when Save Template button is pressed', () => {
    const { getByText, getByDisplayValue } = render(
      <PromptTemplateEditor
        initialTemplate={mockInitialTemplate}
        onSave={mockOnSave}
        onClose={mockOnClose}
        visible={true}
      />
    );

    const input = getByDisplayValue(mockInitialTemplate);
    fireEvent.changeText(input, 'Template to save');
    fireEvent.press(getByText('Save Template'));

    expect(mockOnSave).toHaveBeenCalledWith('Template to save');
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('resets template to default when Reset to Default button is pressed', () => {
    const { getByText, getByDisplayValue } = render(
      <PromptTemplateEditor
        initialTemplate={mockInitialTemplate}
        onSave={mockOnSave}
        onClose={mockOnClose}
        visible={true}
      />
    );

    const input = getByDisplayValue(mockInitialTemplate);
    fireEvent.changeText(input, 'Modified template');
    fireEvent.press(getByText('Reset to Default'));

    expect(input.props.value).toBe(defaultPromptTemplate);
  });

  it('calls onClose when Cancel button is pressed', () => {
    const { getByText } = render(
      <PromptTemplateEditor
        initialTemplate={mockInitialTemplate}
        onSave={mockOnSave}
        onClose={mockOnClose}
        visible={true}
      />
    );

    fireEvent.press(getByText('Cancel'));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
});
