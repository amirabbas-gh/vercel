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
    "*~",
    "*.sw[mnpcod]",
    ".tmp",
    "*.tmp",
    "*.tmp.*",
    "UserInterfaceState.xcuserstate",
    "$RECYCLE.BIN/",
    "*.log",
    "log.txt",
    "/.sourcemaps",
    "/.versions",
    "/coverage",
    "/.ionic",
    "/www",
    "/platforms",
    "/plugins",
    "/dist",
    "/tmp",
    "/out-tsc",
    "/bazel-out",
    "/node_modules",
    "npm-debug.log",
    "yarn-error.log",
    ".idea/",
    ".project",
    ".classpath",
    ".c9/",
    "*.launch",
    ".settings/",
    "*.sublime-project",
    "*.sublime-workspace",
    ".vscode/*",
    "!.vscode/settings.json",
    "!.vscode/tasks.json",
    "!.vscode/launch.json",
    "!.vscode/extensions.json",
    ".history/*",
    "/.angular",
    "/.angular/cache",
    ".sass-cache/",
    "/.nx",
    "/.nx/cache",
    "/connect.lock",
    "/libpeerconnection.log",
    "testem.log",
    "/typings",
    ".DS_Store",
    "Thumbs.db",
    ".vercel",
  ]),
  {
    files: ["*.ts"],
    extends: compat.extends(
      "plugin:@angular-eslint/recommended",
      "plugin:@angular-eslint/template/process-inline-templates",
    ),
    languageOptions: {
      globals: {},
      parserOptions: {
        project: ["tsconfig.json"],
        createDefaultProgram: true,
      },
    },
    rules: {
      "@angular-eslint/prefer-standalone": "off",
      "@angular-eslint/component-class-suffix": [
        "error",
        {
          suffixes: ["Page", "Component"],
        },
      ],
      "@angular-eslint/component-selector": [
        "error",
        {
          type: "element",
          prefix: "app",
          style: "kebab-case",
        },
      ],
      "@angular-eslint/directive-selector": [
        "error",
        {
          type: "attribute",
          prefix: "app",
          style: "camelCase",
        },
      ],
    },
  },
  {
    files: ["*.html"],
    extends: compat.extends("plugin:@angular-eslint/template/recommended"),
    languageOptions: {
      globals: {},
      parserOptions: {},
    },
  },
]);
