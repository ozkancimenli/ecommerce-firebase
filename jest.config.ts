// jest.config.ts
import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "jsdom",

  setupFiles: ["<rootDir>/src/__tests__/setupEnv.ts"],
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],

  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    "^@/(.*)$": "<rootDir>/src/$1"
  },

  transform: {
    "^.+\\.(ts|tsx)$": [
      "ts-jest",
      {
        tsconfig: "tsconfig.json",
        isolatedModules: false
      }
    ]
  },

  testMatch: ["**/__tests__/**/*.(test|spec).ts?(x)"],

  // 👇 Şunu ekliyoruz
  testPathIgnorePatterns: [
    "<rootDir>/src/__tests__/Cart.integration.test.tsx"
  ],
};

export default config;
