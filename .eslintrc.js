module.exports = {
  root: true,
  extends: ["eslint:recommended"],
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint"],
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: "module",
  },
  env: {
    node: true,
    es6: true,
  },
  rules: {
    // 根据用户偏好保留分号
    semi: ["error", "always"],
  },
  ignorePatterns: [
    "node_modules",
    ".next",
    ".turbo",
    "dist",
    "build",
    "coverage",
  ],
};
