import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { IconName } from './Icon.js';

const meta = {
  title: 'Components/Icon', component: 'omi-icon', tags: ['autodocs'],
  args: { name: 'github' as IconName },
  argTypes: { name: { control: 'select', options: ['github', 'x', 'linkedin', 'rss', 'speakerdeck', 'star', 'rocket', 'open-book', 'setting', 'approve-check'] } },
} satisfies Meta<{ name: IconName }>;
export default meta;
type Story = StoryObj<typeof meta.args>;

export const Default: Story = {
  parameters: { docs: { description: { story: '装飾用のブランドアイコン。' } } },
  render: ({ name }) => html`
    <div style="display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-3)"><omi-icon name=${name}></omi-icon><omi-icon name="x"></omi-icon>
      <omi-icon name="linkedin"></omi-icon><omi-icon name="rss"></omi-icon><omi-icon name="speakerdeck"></omi-icon></div>
  `,
};

export const General: Story = {
  parameters: { docs: { description: { story: '本や設定など、操作や状態を補助するアイコン。' } } },
  render: () => html`
    <div style="display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-3)"><omi-icon name="star"></omi-icon><omi-icon name="rocket"></omi-icon><omi-icon name="open-book"></omi-icon><omi-icon name="setting"></omi-icon><omi-icon name="approve-check"></omi-icon></div>
  `,
};
