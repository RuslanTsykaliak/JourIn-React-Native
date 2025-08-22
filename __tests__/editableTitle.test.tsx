import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import EditableTitle from '../components/editableTitle';

describe('EditableTitle', () => {
  it('renders the initial value', () => {
    const { getByText } = render(
      <EditableTitle initialValue="Test Title" onSave={jest.fn()} fieldKey="test" />
    );
    expect(getByText('Test Title')).toBeTruthy();
  });

  it('switches to input on long press and saves on blur', async () => {
    const handleSave = jest.fn();
    const { getByText, findByDisplayValue } = render(
      <EditableTitle initialValue="Old Title" onSave={handleSave} fieldKey="test" />
    );

    act(() => {
      fireEvent.longPress(getByText('Old Title'));
    });

    const input = await findByDisplayValue('Old Title');
    fireEvent.changeText(input, 'New Title');
    fireEvent(input, 'blur');

    expect(handleSave).toHaveBeenCalledWith('test', 'New Title');
    await waitFor(() => expect(getByText('New Title')).toBeTruthy());
  });

  it('does not save if value is unchanged on blur', async () => {
    const handleSave = jest.fn();
    const { getByText, findByDisplayValue } = render(
      <EditableTitle initialValue="Unchanged Title" onSave={handleSave} fieldKey="test" />
    );

    act(() => {
      fireEvent.longPress(getByText('Unchanged Title'));
    });

    const input = await findByDisplayValue('Unchanged Title');
    fireEvent(input, 'blur');

    expect(handleSave).not.toHaveBeenCalled();
    expect(getByText('Unchanged Title')).toBeTruthy();
  });
});
