import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  ...compat.config({
    env: {
      "browser": true,
      "es2021": true
    },
    extends: [
      "plugin:react/recommended",
      "plugin:@next/next/recommended",
      "prettier"
    ],
    overrides: [
    ],
    parserOptions: {
      "ecmaVersion": 2020,
      "sourceType": "module",
      "project": ["tsconfig.json"]
    },
    plugins: [
      "react",
      "prettier",
      "react-hooks"
    ],
    rules: {
      "quotes": ["error", "single"],
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/space-before-function-paren": "off",
      "@typescript-eslint/restrict-template-expressions":"off",
      "@typescript-eslint/no-unused-vars": [
      "error",
        {
          "vars": "all",
          "args": "all",
          "caughtErrors": "all",
          "varsIgnorePattern": "^_",
          "argsIgnorePattern": "^_",
          "caughtErrorsIgnorePattern": "^_"
        }
      ],
      // suppress errors for missing 'import React' in files
      "react/react-in-jsx-scope": "off",
      "max-len":[
        "error",  {
          "code": 120  }
      ],
      "react/self-closing-comp": ["error", {
        "component": true,
        "html": true
      }],
      "no-console": "warn",
      "prettier/prettier": "error",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      'react/prop-types': 'off'
    },
    settings: {
      "react": {
        "version": "detect"
      }
    },
    ignorePatterns: ["**/*.d.ts", ".next", "/**/node_modules/*", "next-env.d.ts"],
  }),
];

export default eslintConfig;
