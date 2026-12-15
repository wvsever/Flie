// @ts-check
import eslint from '@eslint/js';
import angular from 'angular-eslint';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/',
      '**/dist/',
      '**/.angular/',
      '**/.wrangler/',
      '**/coverage/',
      '.claude/',
    ],
  },
  {
    files: ['**/*.ts'],
    extends: [eslint.configs.recommended, ...tseslint.configs.strictTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      '@typescript-eslint/explicit-function-return-type': ['error', { allowExpressions: true }],
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
    },
  },
  {
    files: ['frontend/**/*.ts'],
    extends: [...angular.configs.tsRecommended],
    processor: angular.processInlineTemplates,
    rules: {
      // Angular components and providers are decorated classes.
      '@typescript-eslint/no-extraneous-class': ['error', { allowWithDecorator: true }],
      // Angular option tokens such as SwRegistrationOptions are documented as object literals.
      '@typescript-eslint/no-unsafe-class-instance-assignment': 'off',
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: 'flie', style: 'kebab-case' },
      ],
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: 'flie', style: 'camelCase' },
      ],
    },
  },
  {
    files: ['playwright.config.ts', 'playwright.demo.config.ts', 'playwright.live.config.ts'],
    languageOptions: {
      parserOptions: { projectService: false, project: './tests/e2e/tsconfig.json' },
    },
  },
  {
    files: [
      'backend/vitest.config.ts',
      'backend/vitest.workload.config.ts',
      'backend/vitest.node-host.config.ts',
      'backend/vitest.unit.config.ts',
      'backend/vitest.split.ts',
    ],
    languageOptions: {
      parserOptions: { projectService: false, project: './backend/tsconfig.node.json' },
    },
  },
  {
    // The Node.js host (REL2, ADR 0022) needs Node's types beside the Worker's.
    files: ['backend/src/node/**/*.ts', 'backend/test/node/**/*.ts'],
    languageOptions: {
      parserOptions: { projectService: false, project: './backend/tsconfig.node-host.json' },
    },
  },
  {
    files: ['frontend/**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
  },
  {
    files: ['**/*.spec.ts', '**/test/**/*.ts'],
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-unsafe-type-assertion': 'off',
    },
  },
);
