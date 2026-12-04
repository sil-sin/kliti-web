import js from '@eslint/js'
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'
import prettierPlugin from 'eslint-plugin-prettier'

const config = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  // Equivalent to "eslint:recommended"
  js.configs.recommended,
  {
    // import, react and react-hooks come from eslint-config-next; registering them again is an error
    plugins: {
      prettier: prettierPlugin
    },

    rules: {
      // 🔹 Import sorting
      'import/order': [
        'error',
        {
          groups: [
            ['builtin', 'external'],
            'internal',
            ['parent', 'sibling', 'index']
          ],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true }
        }
      ],

      // 🔹 React Rules
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // 🔹 Prettier Integration
      'prettier/prettier': 'error'
    }
  },
  {
    // TypeScript checks these itself; the base JS rules misread types and type-only params
    files: ['**/*.{ts,tsx,mts}'],
    rules: { 'no-unused-vars': 'off', 'no-undef': 'off' }
  },
  {
    files: ['services/**/*.js'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { '@typescript-eslint/no-require-imports': 'off' }
  },
  {
    ignores: [
      'node_modules',
      'dist',
      '.next',
      'functions/lib',
      'next-env.d.ts',
      '.remember',
      '.claude'
    ]
  }
]

export default config
