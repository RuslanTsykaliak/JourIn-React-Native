import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import RewardPopup from '../components/rewardPopup';

describe('RewardPopup', () => {
  it('does not render when not visible', () => {
    const { queryByText } = render(
      <RewardPopup streak={7} onClose={jest.fn()} visible={false} />
    );
    expect(queryByText('Streak Milestone Achieved!')).toBeNull();
  });

  it('renders correctly for a 7-day streak', () => {
    const { getByText } = render(
      <RewardPopup streak={7} onClose={jest.fn()} visible={true} />
    );
    expect(getByText('Streak Milestone Achieved!')).toBeTruthy();
    expect(getByText("Congratulations! You've hit a 7-day streak! Keep up the great work!")).toBeTruthy();
    expect(getByText('Awesome!')).toBeTruthy();
  });

  it('renders correctly for a 30-day streak', () => {
    const { getByText } = render(
      <RewardPopup streak={30} onClose={jest.fn()} visible={true} />
    );
    expect(getByText('Streak Milestone Achieved!')).toBeTruthy();
    expect(getByText("Amazing! A 30-day streak! You're building incredible habits!")).toBeTruthy();
  });

  it('calls onClose when Awesome! button is pressed', () => {
    const onCloseMock = jest.fn();
    const { getByText } = render(
      <RewardPopup streak={7} onClose={onCloseMock} visible={true} />
    );

    fireEvent.press(getByText('Awesome!'));
    expect(onCloseMock).toHaveBeenCalledTimes(1);
  });

  it('does not render if streak is not a milestone', () => {
    const { queryByText } = render(
      <RewardPopup streak={5} onClose={jest.fn()} visible={true} />
    );
    expect(queryByText('Streak Milestone Achieved!')).toBeNull();
  });
});
