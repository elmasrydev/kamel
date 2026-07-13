import 'react-native-gesture-handler/jestSetup';

// Official AsyncStorage mock — the zustand store persists through it.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
