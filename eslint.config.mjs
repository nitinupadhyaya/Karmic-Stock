import { defineConfig } from "eslint/config";

const eslintConfig = defineConfig([
  {
    rules: {
      "prefer-const": "warn",
    },
  },
  {
    ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
]);

export default eslintConfig;
