import AsyncStorage from '@react-native-async-storage/async-storage';

export interface StreakData {
  currentStreak: number;
  lastPostDate: string | null;
}

const FIRE_UP_DATA_KEY = 'fireUpData';

const getTodayISO = () => {
  return new Date().toISOString().split('T')[0];
};

const calculateDaysDiff = (dateStr1: string, dateStr2: string): number => {
  const date1 = new Date(dateStr1 + 'T00:00:00Z');
  const date2 = new Date(dateStr2 + 'T00:00:00Z');
  const diffTime = date2.getTime() - date1.getTime();
  return diffTime / (1000 * 60 * 60 * 24);
};

export const getStreakData = async (): Promise<StreakData> => {
  const data = await AsyncStorage.getItem(FIRE_UP_DATA_KEY);
  if (!data) {
    return { currentStreak: 0, lastPostDate: null };
  }

  const parsedData: StreakData = JSON.parse(data);

  if (!parsedData.lastPostDate) {
    return parsedData;
  }

  const today = getTodayISO();
  const daysSinceLastPost = calculateDaysDiff(parsedData.lastPostDate, today);

  if (daysSinceLastPost > 1) {
    const resetData: StreakData = {
      currentStreak: 0,
      lastPostDate: parsedData.lastPostDate,
    };
    await AsyncStorage.setItem(FIRE_UP_DATA_KEY, JSON.stringify(resetData));
    return resetData;
  }

  return parsedData;
};

export async function updateStreak(): Promise<void> {
  const today = getTodayISO();
  const data = await getStreakData();

  if (data.lastPostDate === today) {
    return;
  }

  const newStreakData: StreakData = {
    currentStreak: 1,
    lastPostDate: today,
  };

  if (data.lastPostDate && data.currentStreak > 0) {
    const daysSinceLastPost = calculateDaysDiff(data.lastPostDate, today);
    if (daysSinceLastPost === 1) {
      newStreakData.currentStreak = data.currentStreak + 1;
    }
  }

  await AsyncStorage.setItem(FIRE_UP_DATA_KEY, JSON.stringify(newStreakData));
}