import { registerHooks } from 'node:module';
import { defineConfig, globalIgnores } from 'eslint/config';

// typescript-eslint doesn't support TypeScript 7 yet, so give ESLint the TypeScript 6 API.
// Once it does, remove this hook and the `@typescript/typescript6` package.
registerHooks({
  resolve: (specifier, context, nextResolve) =>
    nextResolve(specifier === 'typescript' ? '@typescript/typescript6' : specifier, context),
});

// Imported after the hook is registered, because they load `typescript` straight away.
const { default: nextVitals } = await import('eslint-config-next/core-web-vitals');
const { default: nextTs } = await import('eslint-config-next/typescript');

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);

export default eslintConfig;
