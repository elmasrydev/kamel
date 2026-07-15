module.exports = {
  preset: 'jest-expo',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)',
  ],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/src/__tests__/__mocks__/',
    '/src/__tests__/helpers/',
  ],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  moduleNameMapper: {
    // theme.ts imports global.css for the web build; Jest has no CSS
    // transformer, so stub it out rather than exclude every module that
    // reaches the design tokens from being testable.
    '\\.css$': '<rootDir>/src/__tests__/__mocks__/style-mock.js',
  },
  collectCoverageFrom: [
    'src/constants/fonts.ts',
    'src/constants/theme.ts',
    'src/lib/rtl.ts',
    'src/lib/emoji.ts',
    'src/i18n/index.ts',
    'src/hooks/**/*.ts',
    'src/store/**/*.ts',
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov'],
};
