import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { AvatarSize } from './Avatar.js';

const imageUrl = new URL('./avatar.fixture.png', import.meta.url).href;

const meta = {
  title: 'Components/Avatar', component: 'omi-avatar', tags: ['autodocs'],
  args: { size: 'md' as AvatarSize },
  argTypes: { size: { control: 'select', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<{ size: AvatarSize }>;
export default meta;
type Story = StoryObj<typeof meta.args>;

export const Default: Story = {
  parameters: { docs: { description: { story: 'サイズの違いと画像の切り抜き。' } } },
  render: ({ size }) => html`
    <omi-avatar size=${size}><img src=${imageUrl} alt="プロフィール画像" /></omi-avatar>
  `,
};

export const Small: Story = { ...Default, args: { size: 'sm' } };
export const Large: Story = { ...Default, args: { size: 'lg' } };
