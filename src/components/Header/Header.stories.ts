import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta = {
  title: 'Components/Header', component: 'omi-header', tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: { docs: { description: { story: 'ナビゲーションと独立したアクションを組み合わせます。' } } },
  render: () => html`
    <omi-header>
  <span slot="meta">Asia/Tokyo</span>
  <omi-navigation slot="navigation" aria-label="メインナビゲーション"><a href="#home" aria-current="page">~/</a><a href="#about">./about</a><a href="#works">./works</a><a href="#blog">./blog</a></omi-navigation>
  <omi-clock slot="actions" time-zone="Asia/Tokyo" label="JST" datetime="2026-01-01T03:34:56Z"></omi-clock>
  <omi-theme-toggle slot="actions"></omi-theme-toggle>
</omi-header>
  `,
};
