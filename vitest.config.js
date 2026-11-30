import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  // Tests need no site secrets; avoid Vite opening 1Password-mounted dotenv files.
  envDir: false,
  test: {
    environment: 'node',
    // Rendered fixture baselines belong with their fixed inputs. Downstream sites
    // may retain older snapshots of personal content in __snapshots__.
    resolveSnapshotPath: (testPath, extension) =>
      path.dirname(testPath) === path.resolve('test/snapshots')
        ? path.resolve('test/fixtures/site-snapshots', `${path.basename(testPath)}${extension}`)
        : path.join(path.dirname(testPath), '__snapshots__', `${path.basename(testPath)}${extension}`),
    include: ['test/**/*.test.js'],
    exclude: ['test/e2e/**', 'test/fixtures/**', 'node_modules/**'],
    testTimeout: 60_000,
    hookTimeout: 120_000,
    globalSetup: ['./test/helpers/global-setup.js'],
  },
});
