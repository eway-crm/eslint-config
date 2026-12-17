![eWay-CRM Logo](https://www.eway-crm.com/wp-content/themes/eway/img/email/logo_grey.png)
# eWay-CRM ESLint Rules for TypeScript

Requires ESLint 10, the flat config format and Node.js `^20.19.0`, `^22.13.0` or `>=24`. For ESLint 9, use version `2.x`. For ESLint 8 / `.eslintrc.json`, use version `1.x`.

## Installation

```
npm i --save-dev eslint@10 @eway-crm/eslint-config
```

## Configuration

Create `eslint.config.js` in your project root:

```js
const ewayConfig = require('@eway-crm/eslint-config');

module.exports = [
    ...ewayConfig,
    {
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: __dirname,
            },
        },
    },
    {
        ignores: ['dist/**', 'build/**', 'coverage/**'],
    },
];
```

If your project is ESM (`"type": "module"` in `package.json`), name the file `eslint.config.mjs` and use imports instead:

```js
import { fileURLToPath } from 'node:url';
import ewayConfig from '@eway-crm/eslint-config';

export default [
    ...ewayConfig,
    {
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: fileURLToPath(new URL('.', import.meta.url)),
            },
        },
    },
    {
        ignores: ['dist/**', 'build/**', 'coverage/**'],
    },
];
```

`parserOptions.projectService` is required — the config enables type-aware rules, which need TypeScript program information. Every `.ts`/`.tsx` file you lint must be covered by a `tsconfig.json`, otherwise ESLint reports a parsing error for it.

Rules apply to `.ts`, `.tsx`, `.mts` and `.cts` only. Plain `.js` files are left untouched by this config.

Flat config has no `.eslintignore`. Everything you want skipped must be listed in an `ignores` entry.

## Opting out of formatting rules

The config ships two blocks: `@eway-crm/eslint-config` (correctness) and `@eway-crm/eslint-config/formatting` (spacing, semicolons, line breaks). If you format with Prettier, drop the second one:

```js
const ewayConfig = require('@eway-crm/eslint-config');

module.exports = [
    ...ewayConfig.filter((config) => config.name !== '@eway-crm/eslint-config/formatting'),
    {
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: __dirname,
            },
        },
    },
    {
        ignores: ['dist/**', 'build/**', 'coverage/**'],
    },
];
```

In `eslint.config.mjs`, apply the same `filter` to the imported `ewayConfig`.

## Usage

```
npx eslint src
npx eslint src --fix
```
