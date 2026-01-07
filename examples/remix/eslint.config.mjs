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
  globalIgnores(["node_modules", "/build", ".env", ".vercel"]),
  {
    extends: compat.extends(
      "@remix-run/eslint-config",
      "@remix-run/eslint-config/node",
    ),
    languageOptions: {
      globals: {},
      parserOptions: {},
    },
  },
]);
