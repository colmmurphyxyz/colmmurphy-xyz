import { defineConfig, globalIgnores} from "eslint/config"
import eslintPluginAstro from "eslint-plugin-astro"
import tseslint from "typescript-eslint";

export default defineConfig([
    globalIgnores([
        "**/*",
        "!src/",
        "!src/**",
    ]),
    ...eslintPluginAstro.configs.recommended,
    ...tseslint.config(
        {
            files: ["src/**/*.{ts,tsx,mts,cts}"],
            extends: [tseslint.configs.recommended],
            rules: {
                "@typescript-eslint/no-unused-vars": [
                    "error",
                    {
                        varsIgnorePattern: "^_$",
                        argsIgnorePattern: "^_$",
                        caughtErrorsIgnorePattern: "^_$",
                        destructuredArrayIgnorePattern: "^_$",
                    },
                ],
            },
        },
    ),
])