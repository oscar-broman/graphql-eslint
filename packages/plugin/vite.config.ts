import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    resolveSnapshotPath(testPath) {
      if (testPath.endsWith('/index.test.ts')) {
        return testPath.replace('/index.test.ts', '/snapshot.md');
      }

      return testPath.replace('__tests__/', '__tests__/__snapshots__/').replace(/\.ts$/, '.md');
    },
    setupFiles: ['./serializer.ts'],
  },
  resolve: {
    // graphql 17 brands schemas with a per-module Symbol, so duplicate copies
    // break instanceof/isSchema. Keep one instance.
    dedupe: ['graphql'],
  },
  plugins: [tsconfigPaths()],
});
