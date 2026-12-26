import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect, waitFor } from 'storybook/test';
const meta = {
  title: 'Components/Table of contents', component: 'omi-table-of-contents', tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: { docs: { description: { story: '同じページの見出しへのリンクと現在位置。' } } },
  render: () => html`
    <div style="display:grid;grid-template-columns:minmax(100px,1fr) 3fr;gap:24px">
  <omi-table-of-contents aria-label="ページ内目次"><a href="#guide-overview">Overview</a><a href="#guide-details">Details</a></omi-table-of-contents>
  <div><section id="guide-overview" style="min-height:220px"><h2>Overview</h2><p>コンテンツの概要。</p></section>
    <section id="guide-details" style="min-height:220px"><h2>Details</h2><p>内容の詳細。</p></section></div>
</div>
  `,
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelectorAll('omi-table-of-contents a[aria-current="location"]')).toHaveLength(1));
  },
};
