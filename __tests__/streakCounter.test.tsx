import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import StreakCounter from '@/components/StreakCounter';
import * as fireUpModule from '../lib/fireUp';

describe('StreakCounter', () => {
  it('displays the current streak', async () => {
    jest.spyOn(fireUpModule, 'getStreakData').mockResolvedValue({ currentStreak: 10, lastPostDate: '2024-01-01' });

    const { getByText } = render(<StreakCounter />);

    await waitFor(() => {
      expect(getByText('JourIn: Journal Your Way to Impact 🔥 10')).toBeTruthy();
    });
  });

  it('displays 0 if no streak data', async () => {
    jest.spyOn(fireUpModule, 'getStreakData').mockResolvedValue({ currentStreak: 0, lastPostDate: null });

    const { getByText } = render(<StreakCounter />);

    await waitFor(() => {
      expect(getByText('JourIn: Journal Your Way to Impact 🔥 0')).toBeTruthy();
    });
  });
});
