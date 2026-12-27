import { html } from 'lit';
import { addons } from 'storybook/preview-api';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import type { Preview } from '@storybook/web-components-vite';
import { defineElements } from '../src/index.js';
import '../src/tokens.css';
// Storybook-only fonts. Consumers choose their own loader.
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/noto-sans-jp/400.css';
import '@fontsource/noto-sans-jp/500.css';
import '@fontsource/noto-sans-jp/600.css';
import '@fontsource/noto-sans-jp/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/600.css';

defineElements();

/** Standalone MDX and the preview document share the selected theme. */
function applyTheme(globals: Record<string, unknown>): 'light' | 'dark' {
  const theme = globals.theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.body.style.backgroundColor = 'var(--bg)';
  return theme;
}

const preview: Preview = {
  globalTypes: {
    theme: {
      description: '表示テーマ',
      toolbar: {
        title: 'テーマ',
        icon: 'circlehollow',
        items: [{ value: 'light', title: 'Light' }, { value: 'dark', title: 'Dark' }],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  // Standalone MDX pages do not run story decorators.
  beforeAll: () => {
    const channel = addons.getChannel();
    const onGlobals = ({ globals }: { globals: Record<string, unknown> }) => applyTheme(globals);
    applyTheme({ theme: 'light' });
    channel.on(SET_GLOBALS, onGlobals);
    channel.on(GLOBALS_UPDATED, onGlobals);
    return () => {
      channel.off(SET_GLOBALS, onGlobals);
      channel.off(GLOBALS_UPDATED, onGlobals);
    };
  },
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    options: { storySort: { order: ['Documents', ['Overview', 'Principles', 'Guidance', 'Tokens'], 'Foundations', ['Color', 'Typography', 'Spacing'], 'Components', 'Patterns'] } },
    docs: { source: { type: 'dynamic', language: 'html', excludeDecorators: true } },
    a11y: { test: 'todo' },
  },
  decorators: [(Story, context) => {
    const theme = applyTheme(context.globals);
    return html`<div data-omi-scope data-theme=${theme} style="background:var(--bg);color:var(--body-c);font-family:var(--font-sans);line-height:var(--leading-ui)">${Story()}</div>`;
  }],
};

export default preview;
