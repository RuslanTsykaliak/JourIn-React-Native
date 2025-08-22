import { getStreakData, updateStreak } from '../lib/fireUp';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock Date to control time in tests
const MOCK_DATE = new Date('2024-01-15T10:00:00Z');
const MOCK_DATE_PLUS_1_DAY = new Date('2024-01-16T10:00:00Z');
const MOCK_DATE_PLUS_2_DAYS = new Date('2024-01-17T10:00:00Z');

describe('fireUp streak logic', () => {
  beforeEach(async () => {
    await AsyncStorage.clear(); // Clear AsyncStorage before each test
    jest.useFakeTimers(); // Use fake timers to control Date
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers(); // Restore real timers
  });

  it('should return initial streak data if no data exists', async () => {
    const data = await getStreakData();
    expect(data).toEqual({ currentStreak: 0, lastPostDate: null });
  });

  it('should start a new streak if no previous data', async () => {
    jest.setSystemTime(MOCK_DATE);
    await updateStreak();
    const data = await getStreakData();
    expect(data).toEqual({ currentStreak: 1, lastPostDate: '2024-01-15' });
  });

  it('should increment streak if posted on consecutive day', async () => {
    jest.setSystemTime(MOCK_DATE);
    await updateStreak(); // Day 1: 2024-01-15, streak 1

    jest.setSystemTime(MOCK_DATE_PLUS_1_DAY);
    await updateStreak(); // Day 2: 2024-01-16, streak 2

    const data = await getStreakData();
    expect(data).toEqual({ currentStreak: 2, lastPostDate: '2024-01-16' });
  });

  it('should reset streak if more than one day has passed', async () => {
    jest.setSystemTime(MOCK_DATE);
    await updateStreak(); // Day 1: 2024-01-15, streak 1

    jest.setSystemTime(MOCK_DATE_PLUS_2_DAYS);
    await updateStreak(); // Day 3: 2024-01-17, streak 1 (reset)

    const data = await getStreakData();
    expect(data).toEqual({ currentStreak: 1, lastPostDate: '2024-01-17' });
  });

  it('should not increment streak if already posted today', async () => {
    jest.setSystemTime(MOCK_DATE);
    await updateStreak(); // First post on 2024-01-15, streak 1
    await updateStreak(); // Second post on 2024-01-15, should not increment

    const data = await getStreakData();
    expect(data).toEqual({ currentStreak: 1, lastPostDate: '2024-01-15' });
  });

  it('getStreakData should reset streak if last post was more than 1 day ago', async () => {
    await AsyncStorage.setItem('fireUpData', JSON.stringify({ currentStreak: 5, lastPostDate: '2024-01-10' }));
    jest.setSystemTime(MOCK_DATE);

    const data = await getStreakData();
    expect(data).toEqual({ currentStreak: 0, lastPostDate: '2024-01-10' });
  });
});
