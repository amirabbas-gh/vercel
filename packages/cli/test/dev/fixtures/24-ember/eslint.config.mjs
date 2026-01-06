import path from "path";
import { fileURLToPath } from "url";
import ember from "eslint-plugin-ember";
import globals from "globals";
import node from "eslint-plugin-node";
import { defineConfig, globalIgnores } from "@eslint/config-helpers";
import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compatWithRecommended = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
});
export default defineConfig([
  globalIgnores([
    "/dist/",
    "/tmp/",
    "/bower_components/",
    "/node_modules/",
    "/.env*",
    "/.pnp*",
    "/.sass-cache",
    "/connect.lock",
    "/coverage/",
    "/libpeerconnection.log",
    "/npm-debug.log*",
    "/testem.log",
    "/yarn-error.log",
    "/.node_modules.ember-try/",
    "/bower.json.ember-try",
    "/package.json.ember-try",
    ".now",
    ".vercel",
    "/blueprints/*/files/",
    "/vendor/",
    "!.*",
  ]),
  {
    extends: compatWithRecommended.extends("plugin:ember/recommended"),
    plugins: {
      ember: ember,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
      },
      parserOptions: {
        ecmaVersion: 2018,
      },
      sourceType: "module",
    },
  },
  {
    files: [
      ".eslintrc.js",
      ".template-lintrc.js",
      "ember-cli-build.js",
      "testem.js",
      "blueprints/*/index.js",
      "config/**/*.js",
      "lib/*/index.js",
      "server/**/*.js",
    ],
    plugins: {
      node: node,
    },
    languageOptions: {
      globals: {
        browser: false,
        ...globals.node,
      },
      parserOptions: {},
      sourceType: "script",
    },
  },
]);
