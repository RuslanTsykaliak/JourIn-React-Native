// ERROR  Invariant Violation: TurboModuleRegistry.getEnforcing(...): 'RNCClipboard' could not be found. Verify that a module by this name is registered in the native binary., js engine: hermes
// import Clipboard from '@react-native-clipboard/clipboard';

// import Pasteboard from 'react-native-pasteboard';

// export const setString = (text: string) => {
//   Pasteboard.setString(text);
// };

// export const getString = async (): Promise<string> => {
//   return await Pasteboard.getString();
// };

import * as Clipboard from 'expo-clipboard';

export const setString = (text: string) => {
  Clipboard.setString(text);
};

export const getString = async (): Promise<string> => {
  return await Clipboard.getStringAsync();
};