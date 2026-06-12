const nextJest = require("next/jest");

const createJestConfig = nextJest({
  // Path to the Next.js app so that next/jest can load next.config.js and .env
  dir: "./",
});

/** @type {import('jest').Config} */
const customJestConfig = {
  testEnvironment: "node",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  testMatch: ["**/__tests__/**/*.test.js"],
};

module.exports = createJestConfig(customJestConfig);
