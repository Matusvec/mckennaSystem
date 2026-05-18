// @ts-check
import nextConfig from 'eslint-config-next'
import nextTypescriptConfig from 'eslint-config-next/typescript'

/** @type {import('eslint').Linter.Config[]} */
const eslintConfig = [
  ...nextConfig,
  ...nextTypescriptConfig,
  {
    rules: {
      // Allow unused vars prefixed with _ (common TS pattern)
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    },
  },
]

export default eslintConfig
