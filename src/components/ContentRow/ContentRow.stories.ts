import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { ContentRowSize } from './ContentRow.js';
const meta = {
  title: 'Components/Content row', component: 'omi-content-row', tags: ['autodocs'],
  args: { size: 'md' as ContentRowSize },
  argTypes: { size: { control: 'select', options: ['md','sm'] } },
} satisfies Meta<{ size: ContentRowSize }>;
export default meta;
type Story = StoryObj<typeof meta.args>;

export const Default: Story = {
  parameters: { docs: { description: { story: 'タイトルとメタ情報を持つ一覧行。' } } },
  render: (args) => html`
    <a href="#article" style="text-decoration:none;display:block"><omi-content-row size=${args.size}>
  <span slot="index">01</span><span slot="meta"><time datetime="2026-12-01">2026.12.01</time> · Engineering</span>
  <h2 slot="heading">Web ComponentsによるUI設計</h2><p slot="description">フレームワーク非依存のUIを実装する。</p>
  <omi-tag-list slot="tags" size="sm"><ul><li><omi-chip>TypeScript</omi-chip></li><li><omi-chip>Lit</omi-chip></li></ul></omi-tag-list>
</omi-content-row></a>
  `,
};

export const Compact: Story = { ...Default, args: { size: 'sm' } };
