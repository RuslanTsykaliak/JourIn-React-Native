import React from 'react';
import { render } from '@testing-library/react-native';
import StreakCounter from '@/components/StreakCounter';

describe('StreakCounter', () => {
  it('displays the current streak passed as prop', () => {
    const { getByText } = render(<StreakCounter currentStreak={15} />);
    expect(getByText('JourIn: Journal Your Way to Impact 🔥 15')).toBeTruthy();
  });

  it('displays 0 when current streak is 0', () => {
    const { getByText } = render(<StreakCounter currentStreak={0} />);
    expect(getByText('JourIn: Journal Your Way to Impact 🔥 0')).toBeTruthy();
  });
});