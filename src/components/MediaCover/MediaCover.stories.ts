import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { MediaCoverSize } from './MediaCover.js';

const imageUrl = new URL('../Avatar/avatar.fixture.png', import.meta.url).href;

const meta = {
  title: 'Components/Media cover', component: 'omi-media-cover', tags: ['autodocs'],
  args: { size: 'md' as MediaCoverSize, placeholder: 'cover image' },
  argTypes: { size: { control: 'select', options: ['sm','md','lg','detail'] } },
} satisfies Meta<{ size: MediaCoverSize; placeholder: string }>;
export default meta;
type Story = StoryObj<typeof meta.args>;

export const Default: Story = {
  parameters: { docs: { description: { story: '画像がない場合にも利用できるカバー。' } } },
  render: ({ size, placeholder }) => html`
    <omi-media-cover size=${size} placeholder=${placeholder}><span slot="index">01</span><span slot="label">TypeScript · Lit</span></omi-media-cover>
  `,
};
export const Image: Story = {
  parameters: { docs: { description: { story: 'ネイティブ画像をslotで渡します。' } } },
  render: ({ size }) => html`
    <omi-media-cover size=${size}><img src=${imageUrl} alt="カバー画像" /></omi-media-cover>
  `,
};

export const Small: Story = { ...Default, args: { size: 'sm' } };
export const Large: Story = { ...Default, args: { size: 'lg' } };
export const Detail: Story = { ...Default, args: { size: 'detail' } };
