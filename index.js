const jseslint = require("@eslint/js");
const tseslintPlugin = require("@typescript-eslint/eslint-plugin");
const stylisticPlugin = require("@stylistic/eslint-plugin");

const typeScriptFiles = ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"];

module.exports = [
    {
        ...jseslint.configs.recommended,
        files: typeScriptFiles,
    },
    ...tseslintPlugin.configs["flat/recommended-type-checked"].map((config) => ({
        ...config,
        files: config.files ?? typeScriptFiles,
    })),
    {
        name: "@eway-crm/eslint-config",
        files: typeScriptFiles,
        rules: {
            "no-var": "error",
            "no-extra-boolean-cast": "off",
            "no-case-declarations": "off",
            "no-undef-init": "error",
            "no-irregular-whitespace": "error",
            "eqeqeq": ["error", "always"],
            "@typescript-eslint/no-inferrable-types": "off",
            "@typescript-eslint/restrict-plus-operands": "off",
            "@typescript-eslint/no-unnecessary-type-assertion": "error",
            "@typescript-eslint/restrict-template-expressions": [
                "error",
                {
                    allowNumber: true,
                    allowBoolean: true,
                    allowNullish: true,
                },
            ],
            "@typescript-eslint/no-extra-non-null-assertion": ["error"],
            "@typescript-eslint/no-for-in-array": ["error"],
            "@typescript-eslint/explicit-function-return-type": "off",
            "@typescript-eslint/explicit-module-boundary-types": "off",
            "@typescript-eslint/no-unsafe-return": "error",
            "@typescript-eslint/no-explicit-any": "error",
            "@typescript-eslint/no-non-null-assertion": "off",
            "@typescript-eslint/unbound-method": [
                "error",
                {
                    ignoreStatic: true,
                },
            ],
            "@typescript-eslint/no-unused-vars": "warn",
            "prefer-const": "warn",
            "@typescript-eslint/consistent-type-imports": "warn",
        },
    },
    {
        name: "@eway-crm/eslint-config/formatting",
        files: typeScriptFiles,
        plugins: {
            "@stylistic": stylisticPlugin,
        },
        rules: {
            "@stylistic/member-delimiter-style": "error",
            "@stylistic/semi": ["error"],
            "@stylistic/list-style": [
                "error",
                {
                    overrides: {
                        "()": "off",
                        "[]": "off",
                        "{}": "off",
                        "<>": "off",
                        ObjectExpression: {},
                    },
                },
            ],
            "@stylistic/no-multiple-empty-lines": [
                "error",
                {
                    max: 1,
                    maxEOF: 0,
                    maxBOF: 0,
                },
            ],
            "@stylistic/key-spacing": ["error", { beforeColon: false, afterColon: true, mode: "strict" }],
            "@stylistic/no-multi-spaces": "error",
            "@stylistic/no-trailing-spaces": "error",
            "@stylistic/padding-line-between-statements": ["error", { blankLine: "never", prev: "return", next: "*" }],
        },
    },
];
