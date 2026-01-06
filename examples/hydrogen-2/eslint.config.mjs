import path from "path";
import { fileURLToPath } from "url";
import { defineConfig, globalIgnores } from "@eslint/config-helpers";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});
export default defineConfig([
  globalIgnores([
    "node_modules",
    "/.cache",
    "/build",
    "/dist",
    "/public/build",
    "/.mf",
    ".env",
    ".shopify",
    ".vercel",
    "build",
    "bin",
    "*.d.ts",
    "dist",
  ]),
  {
    extends: compat.extends(
      "@remix-run/eslint-config",
      "plugin:hydrogen/recommended",
      "plugin:hydrogen/typescript",
    ),
    languageOptions: {
      globals: {},
      parserOptions: {},
    },
    rules: {
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/naming-convention": "off",
      "hydrogen/prefer-image-component": "off",
      "no-useless-escape": "off",
      "@typescript-eslint/no-non-null-asserted-optional-chain": "off",
      "no-case-declarations": "off",
    },
  },
]);
