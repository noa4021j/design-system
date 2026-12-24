import * as a11yAnnotations from '@storybook/addon-a11y/preview';
import { setProjectAnnotations, type Preview } from '@storybook/web-components-vite';
import { expect } from 'vitest';
import type {} from 'vitest/browser';
import * as previewAnnotations from './preview';

const visualTests: Preview = {
  afterEach: async ({ canvasElement, id, globals }) => {
    await document.fonts.ready;
    const storyName = id.split('--').at(-1) ?? id;
    await expect.element(canvasElement)
      .toMatchScreenshot(`${storyName}-${globals.theme}`);
  },
};

setProjectAnnotations([a11yAnnotations, previewAnnotations, visualTests]);
