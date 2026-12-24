import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta = {
  title: 'Components/Pagination', component: 'omi-pagination', tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: { docs: { description: { story: 'ページ送りのURLや無効状態は利用側で指定します。' } } },
  render: () => html`
    <div style="display:grid;gap:var(--space-6)">
  <omi-pagination aria-label="記事のページ送り"><a slot="previous" href="#prev">← prev</a><a slot="next" href="#next">next →</a></omi-pagination>
  <omi-pagination aria-label="最初のページ"><span slot="previous" aria-disabled="true">← prev</span><a slot="next" href="#next">next →</a></omi-pagination>
</div>
  `,
};
