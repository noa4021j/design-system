import type { StorybookConfig } from '@storybook/web-components-vite';

const config: StorybookConfig = {
  framework: '@storybook/web-components-vite',
  stories: ['../src/docs/**/*.mdx', '../src/components/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  core: { disableTelemetry: true },
  viteFinal: config => ({
    ...config,
    build: { ...config.build, license: { fileName: 'THIRD-PARTY-LICENSES.md' } },
  }),
};

export default config;
