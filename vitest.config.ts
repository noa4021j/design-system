import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig, type TestProjectInlineConfiguration } from 'vitest/config';

const configDir = fileURLToPath(new URL('./.storybook', import.meta.url));

// Storybook's UI uses a single project per config directory. CLI tests run both themes.
const themes = process.env.VITEST_STORYBOOK === 'true' ? ['light'] : ['light', 'dark'];

export default defineConfig({
  // Match the package build: Chromium and Node must not receive raw Lit decorators.
  esbuild: { target: 'es2022' },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['src/index.test.ts'],
        },
      },
      ...themes.map<TestProjectInlineConfiguration>(theme => ({
        extends: true,
        plugins: [storybookTest({ configDir, initialGlobals: { theme } })],
        test: {
          name: `storybook-${theme}`,
          setupFiles: ['./.storybook/vitest.setup.ts'],
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: 'chromium' }],
            // The screenshot matcher writes reference and diff images locally.
            api: { host: '127.0.0.1', allowWrite: true, allowExec: false },
            expect: {
              toMatchScreenshot: {
                resolveScreenshotPath: ({ root, testFileDirectory, arg, browserName, platform, ext }) =>
                  resolve(root, testFileDirectory, '__screenshots__', `${arg}-${browserName}-${platform}${ext}`),
              },
            },
          },
        },
      })),
    ],
  },
});
