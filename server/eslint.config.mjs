import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      
      semi: "off",
      quotes: "off",
      indent: "off",
      "comma-dangle": "off",
      "comma-spacing": "off",
      "key-spacing": "off",
      "object-curly-spacing": "off",
      "space-before-function-paren": "off",
      "array-bracket-spacing": "off",
      "keyword-spacing": "off",
      "eol-last": "off",
    },
  },
]);

export default eslintConfig;
