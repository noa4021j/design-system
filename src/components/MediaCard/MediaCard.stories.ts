import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
import type { MediaCardVariant } from './MediaCard.js';
const meta = {
  title: 'Components/Media card', component: 'omi-media-card', tags: ['autodocs'],
  args: { variant: 'work' as MediaCardVariant },
  argTypes: { variant: { control: 'select', options: ['work','featured','compact'] } },
} satisfies Meta<{ variant: MediaCardVariant }>;
export default meta;
type Story = StoryObj<typeof meta.args>;

export const Default: Story = {
  parameters: { docs: { description: { story: '作品や記事のメディア付きリンク。' } } },
  render: (args) => html`
    <a href="#project" style="text-decoration:none;display:block">
  <omi-media-card variant=${args.variant}>
    <omi-media-cover slot="cover" size="md" placeholder="cover image"><span slot="index">01</span><span slot="label">TypeScript · Lit</span></omi-media-cover>
    <h2 slot="heading">Design system</h2><p slot="description">UIの共通基盤を設計します。</p>
    <span slot="meta">2026</span><span slot="action">view project →</span>
  </omi-media-card>
</a>
  `,
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('omi-media-card')!;
    await card.updateComplete;
    await expect(card.parentElement).toHaveAttribute('href', '#project');
    const heading = card.shadowRoot!.querySelector<HTMLSlotElement>('slot[name="heading"]')!;
    await expect(heading.assignedElements()[0]).toHaveTextContent('Design system');
    await expect(card.shadowRoot!.querySelector('a,button')).toBeNull();
  },
};

export const Featured: Story = { ...Default, args: { variant: 'featured' } };
export const Compact: Story = { ...Default, args: { variant: 'compact' } };
