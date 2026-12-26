import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { PageHeadingVariant } from './PageHeading.js';
const meta = {
  title: 'Components/Page heading', component: 'omi-page-heading', tags: ['autodocs'],
  args: { variant: 'page' as PageHeadingVariant },
  argTypes: { variant: { control: 'select', options: ['page','article'] } },
} satisfies Meta<{ variant: PageHeadingVariant }>;
export default meta;
type Story = StoryObj<typeof meta.args>;

export const Default: Story = {
  parameters: { docs: { description: { story: 'ページ見出しと記事ヘッダーの表示。' } } },
  render: (args) => html`
    <omi-page-heading variant=${args.variant}>
  <p slot="eyebrow">// blog</p><p slot="meta"><time datetime="2026-12-01">2026.12.01</time> · Engineering</p>
  <h1 slot="heading">Design System</h1>
  <omi-tag-list slot="tags"><ul><li><omi-chip>Lit</omi-chip></li></ul></omi-tag-list>
  <a slot="actions" href="#tags">./tags →</a>
</omi-page-heading>
  `,
};

export const Article: Story = { ...Default, args: { variant: 'article' } };
