import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect, fn, userEvent } from 'storybook/test';
import type { Theme } from './ThemeToggle.js';
const meta = {
  title: 'Components/Theme toggle', component: 'omi-theme-toggle', tags: ['autodocs'],
  args: { theme: 'light' as Theme },
  argTypes: { theme: { control: 'select', options: ['light','dark'] } },
} satisfies Meta<{ theme: Theme }>;
export default meta;
type Story = StoryObj<typeof meta.args>;

export const Default: Story = {
  parameters: { docs: { description: { story: 'アプリがテーマ変更イベントを受け取ります。' } } },
  render: (args) => html`
    <omi-theme-toggle theme=${args.theme}></omi-theme-toggle>
  `,
  play: async ({ canvasElement, args }) => {
    const toggle = canvasElement.querySelector('omi-theme-toggle')!;
    await toggle.updateComplete;
    const listener = fn();
    toggle.addEventListener('theme-change', listener);
    try {
      await userEvent.click(toggle.shadowRoot!.querySelector('button')!);
      const next = args.theme === 'dark' ? 'light' : 'dark';
      await toggle.updateComplete;
      await expect(toggle.theme).toBe(next);
      await expect(listener).toHaveBeenCalledWith(expect.objectContaining({ detail: { theme: next } }));
    } finally {
      toggle.removeEventListener('theme-change', listener);
      toggle.theme = args.theme;
      await toggle.updateComplete;
    }
  },
};

export const Dark: Story = { ...Default, args: { theme: 'dark' } };
