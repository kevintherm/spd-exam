import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
    {
        files: ["**/*.{js,mjs,cjs}"],
        plugins: {
            js
        },
        extends: ["js/recommended"],
        languageOptions: {
            globals: {
                ...globals.node,
                ...globals.es2021
            }
        },
        rules: {
            'no-unused-vars': ['warn', {
                varsIgnorePattern: '^_',
                argsIgnorePattern: '^_'
            }],
            'semi': ['error', 'always'],
            'no-unexpected-multiline': 'error',
            "object-curly-spacing": ["error", "always"],
            "object-curly-newline": ["error", {
                "multiline": true,
                "minProperties": 3,
                "consistent": true
            }],
            "object-property-newline": ["error", {
                "allowAllPropertiesOnSameLine": false
            }],
        },
    },
]);
