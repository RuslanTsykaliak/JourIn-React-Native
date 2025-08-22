import { jest } from '@jest/globals';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));

// Mock react-native-gesture-handler
jest.mock('react-native-gesture-handler', () => ({
  GestureHandlerRootView: 'View',
  // Add other mocks as needed for gesture handler components
}));

// Mock @react-native-clipboard/clipboard
jest.mock('@react-native-clipboard/clipboard', () => ({
  setString: jest.fn(),
  getString: jest.fn(() => Promise.resolve('')),
}));

// Mock alert
global.alert = jest.fn();

// Mock react-native




// Mock console.error to prevent it from polluting test output
// const originalConsoleError = console.error;
// console.error = (...args) => {
//   if (args[0].includes('Warning:')) {
//     return;
//   }
//   originalConsoleError(...args);
// };