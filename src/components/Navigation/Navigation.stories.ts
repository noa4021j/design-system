import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';

const meta = {
  title: 'Components/Navigation', component: 'omi-navigation', tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: { docs: { description: { story: 'ネイティブリンクと現在位置。' } } },
  render: () => html`
    <omi-navigation aria-label="メインナビゲーション">
  <a href="#home" aria-current="page">~/</a><a href="#about">./about</a><a href="#works">./works</a><a href="#blog">./blog</a>
</omi-navigation>
  `,
  play: async ({ canvasElement }) => {
    const nav = canvasElement.querySelector('omi-navigation')!;
    await nav.updateComplete;
    await expect(nav.shadowRoot!.querySelector('nav')).toHaveAttribute('aria-label', 'メインナビゲーション');
    const links = nav.shadowRoot!.querySelector('slot')!.assignedElements();
    await expect(links).toHaveLength(4);
    await expect(links[0]).toHaveAttribute('aria-current', 'page');
    await expect(links[0]).toHaveAttribute('href', '#home');
  },
};
