import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import EditableTitle from '../components/editableTitle';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
}));

describe('EditableTitle', () => {
  const initialValue = 'Initial Title';
  const fieldKey = 'testField';
  const onSaveMock = jest.fn();

  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  it('renders the initial value as Text', () => {
    const { getByText } = render(
      <EditableTitle
        initialValue={initialValue}
        onSave={onSaveMock}
        fieldKey={fieldKey}
      />
    );
    expect(getByText(initialValue)).toBeTruthy();
  });

  it('switches to TextInput on double tap', async () => {
    const { getByText, getByDisplayValue } = render(
      <EditableTitle
        initialValue={initialValue}
        onSave={onSaveMock}
        fieldKey={fieldKey}
      />
    );

    // Simulate first tap
    fireEvent.press(getByText(initialValue));
    // Simulate second tap within DOUBLE_TAP_DELAY
    fireEvent.press(getByText(initialValue));

    await waitFor(() => {
      expect(getByDisplayValue(initialValue)).toBeTruthy();
    });
  });

  it('saves new value on blur and calls onSave', async () => {
    const newValue = 'New Title';
    const { getByText, getByDisplayValue } = render(
      <EditableTitle
        initialValue={initialValue}
        onSave={onSaveMock}
        fieldKey={fieldKey}
      />
    );

    // Double tap to enter edit mode
    fireEvent.press(getByText(initialValue));
    fireEvent.press(getByText(initialValue));

    let textInput;
    await waitFor(() => {
      textInput = getByDisplayValue(initialValue);
      expect(textInput).toBeTruthy();
    });

    // Change text and blur
    fireEvent.changeText(textInput, newValue);
    fireEvent(textInput, 'blur');

    await waitFor(() => {
      expect(onSaveMock).toHaveBeenCalledTimes(1);
      expect(onSaveMock).toHaveBeenCalledWith(newValue);
      expect(AsyncStorage.setItem).toHaveBeenCalledTimes(1);
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        `editable_title_${fieldKey}`,
        newValue
      );
      expect(getByText(newValue)).toBeTruthy(); // Verify new value is displayed
    });
  });

  it('saves new value on submit editing and calls onSave', async () => {
    const newValue = 'Another Title';
    const { getByText, getByDisplayValue } = render(
      <EditableTitle
        initialValue={initialValue}
        onSave={onSaveMock}
        fieldKey={fieldKey}
      />
    );

    // Double tap to enter edit mode
    fireEvent.press(getByText(initialValue));
    fireEvent.press(getByText(initialValue));

    let textInput;
    await waitFor(() => {
      textInput = getByDisplayValue(initialValue);
      expect(textInput).toBeTruthy();
    });

    // Change text and submit editing
    fireEvent.changeText(textInput, newValue);
    fireEvent(textInput, 'submitEditing');

    await waitFor(() => {
      expect(onSaveMock).toHaveBeenCalledTimes(1);
      expect(onSaveMock).toHaveBeenCalledWith(newValue);
      expect(AsyncStorage.setItem).toHaveBeenCalledTimes(1);
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        `editable_title_${fieldKey}`,
        newValue
      );
      expect(getByText(newValue)).toBeTruthy(); // Verify new value is displayed
    });
  });

  it('loads saved value from AsyncStorage on mount', async () => {
    const savedValue = 'Saved Title from Storage';
    (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(savedValue);

    const { getByText } = render(
      <EditableTitle
        initialValue={initialValue}
        onSave={onSaveMock}
        fieldKey={fieldKey}
      />
    );

    await waitFor(() => {
      expect(AsyncStorage.getItem).toHaveBeenCalledWith(
        `editable_title_${fieldKey}`
      );
      expect(getByText(savedValue)).toBeTruthy();
      expect(() => getByText(initialValue)).toThrow(); // Ensure initial value is not displayed
    });
  });

  it('does not call onSave or setItem if value is unchanged', async () => {
    const { getByText, getByDisplayValue } = render(
      <EditableTitle
        initialValue={initialValue}
        onSave={onSaveMock}
        fieldKey={fieldKey}
      />
    );

    // Double tap to enter edit mode
    fireEvent.press(getByText(initialValue));
    fireEvent.press(getByText(initialValue));

    let textInput;
    await waitFor(() => {
      textInput = getByDisplayValue(initialValue);
      expect(textInput).toBeTruthy();
    });

    // Blur without changing text
    fireEvent(textInput, 'blur');

    await waitFor(() => {
      expect(onSaveMock).not.toHaveBeenCalled();
      expect(AsyncStorage.setItem).not.toHaveBeenCalled();
    });
  });

  it('starts in editing mode if testIsEditing is true', async () => {
    const { getByDisplayValue } = render(
      <EditableTitle
        initialValue={initialValue}
        onSave={onSaveMock}
        fieldKey={fieldKey}
        testIsEditing={true}
      />
    );

    await waitFor(() => {
      expect(getByDisplayValue(initialValue)).toBeTruthy();
    });
  });
});
