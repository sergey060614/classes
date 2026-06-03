module.exports = {
  testMatch: ["<rootDir>/__tests__/**/*.test.(js|jsx)"],

  transform: {
    "^.+\\.js$": ["babel-jest", { presets: ["@babel/preset-env"] }]
  }
};
