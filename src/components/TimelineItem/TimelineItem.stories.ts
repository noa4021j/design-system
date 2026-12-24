import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta = {
  title: 'Components/Timeline item', component: 'omi-timeline-item', tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: { docs: { description: { story: '期間・見出し・説明を持つ項目。' } } },
  render: () => html`
    <omi-timeline><ol><li><omi-timeline-item><h3 slot="heading">Engineer</h3><omi-badge slot="badge">Project</omi-badge><span slot="meta">2026</span><p>UI基盤の構築。</p></omi-timeline-item></li></ol></omi-timeline>
  `,
};
