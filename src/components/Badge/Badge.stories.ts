import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

type Args = { label: string };
const meta = {
  title: 'Components/Badge', component: 'omi-badge', tags: ['autodocs'],
  args: { label: '設計' },
  argTypes: { label: { control: 'text' } },
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  name: 'Badge',
  parameters: { docs: { description: { story: '日本語のラベルにはSansを使います。' } } },
  render: (args) => html`
    <div style="display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-3)">
      <omi-badge>${args.label}</omi-badge>
      <omi-badge>Engineering</omi-badge>
    </div>
  `,
};
