export default {
  testEnvironment: 'node',
  testMatch: ['**/src/test/**/*.test.js'],
  setupFilesAfterEnv: ['<rootDir>/src/test/setupFileAfterEnv.js'],
  globalSetup: '<rootDir>/src/test/globalSetup.js',
  globalTeardown: '<rootDir>/src/test/globalTeardown.js'
}
