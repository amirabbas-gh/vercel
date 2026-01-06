import path from "path";
import { fileURLToPath } from "url";
import babelParser from "@babel/eslint-parser";
import ember from "eslint-plugin-ember";
import globals from "globals";
import { defineConfig, globalIgnores } from "@eslint/config-helpers";
import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compatWithRecommended = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
});
const compat = new FlatCompat({
  baseDirectory: __dirname,
});
export default defineConfig([
  globalIgnores([
    "/dist/",
    "/node_modules/",
    "/.env*",
    "/.pnp*",
    "/.eslintcache",
    "/coverage/",
    "/npm-debug.log*",
    "/testem.log",
    "/yarn-error.log",
    "/.node_modules.ember-try/",
    "/npm-shrinkwrap.json.ember-try",
    "/package.json.ember-try",
    "/package-lock.json.ember-try",
    "/yarn.lock.ember-try",
    "/DEBUG/",
    ".env",
    ".env.build",
    ".env.local",
    ".vercel",
    "/blueprints/*/files/",
    "!.*",
    ".*/",
  ]),
  {
    extends: compatWithRecommended.extends(
      "plugin:ember/recommended",
      "plugin:prettier/recommended",
    ),
    plugins: {
      ember: ember,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
      },
      parserOptions: {
        ecmaVersion: "latest",
        requireConfigFile: false,
        babelOptions: {
          plugins: [
            [
              "@babel/plugin-proposal-decorators",
              { decoratorsBeforeExport: true },
            ],
          ],
        },
      },
      sourceType: "module",
      parser: babelParser,
    },
  },
  {
    files: [
      "./.eslintrc.js",
      "./.prettierrc.js",
      "./.stylelintrc.js",
      "./.template-lintrc.js",
      "./ember-cli-build.js",
      "./testem.js",
      "./blueprints/*/index.js",
      "./config/**/*.js",
      "./lib/*/index.js",
      "./server/**/*.js",
    ],
    extends: compat.extends("plugin:n/recommended"),
    languageOptions: {
      globals: {
        browser: false,
        ...globals.node,
      },
      parserOptions: {},
      sourceType: "script",
      parser: babelParser,
    },
  },
  {
    files: ["tests/**/*-test.{js,ts}"],
    extends: compat.extends("plugin:qunit/recommended"),
    languageOptions: {
      globals: {},
      parserOptions: {},
      parser: babelParser,
    },
  },
]);
