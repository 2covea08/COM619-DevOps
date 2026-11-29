import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  testEnvironment: "node",

  testTimeout: 30000,

  moduleNameMapper: {
      "^@/(.*)$": "<rootDir>/$1",
  },

  testMatch: [
      "**/tests/**/*.test.ts",
  ],

  setupFilesAfterEnv: ["<rootDir>/tests/setup.ts"],
};

export default createJestConfig(customJestConfig);