import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta = {
  title: 'Components/Detail row', component: 'omi-detail-row', tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: { docs: { description: { story: 'ラベルと任意の内容を持つ行。' } } },
  render: () => html`
    <div style="display:grid;gap:var(--space-6)">
  <omi-detail-row variant="stack"><span slot="label">Frontend</span><omi-chip>TypeScript</omi-chip><omi-chip>Lit</omi-chip></omi-detail-row>
  <omi-detail-row variant="inline"><span slot="label">Example University</span><span>Engineering</span><span slot="meta">2020–2024</span></omi-detail-row>
</div>
  `,
};
