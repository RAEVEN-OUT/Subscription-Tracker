// .eslintrc.js
import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    // Apply to all JavaScript files
    files: ["**/*.{js,mjs,cjs}"],

    // Plugins
    plugins: { js },

    // Extend recommended ESLint and Node rules
    extends: ["js/recommended"],

    // Language options
    languageOptions: {
      ecmaVersion: 2022,             // Modern JS (ES2022)
      sourceType: "module",           // Support ES Modules
      globals: globals.node           // Node.js global variables
    },

    // Custom rules
    rules: {
      semi: ["error", "always"],      // Require semicolons
      quotes: ["error", "single"],    // Use single quotes
      indent: ["error", 2],           // 2-space indentation
      no_unused_vars: ["warn"],       // Warn about unused variables
      no_console: "off",              // Allow console.log in backend
      eqeqeq: ["error", "always"],    // Require strict equality
    }
  }
]);
