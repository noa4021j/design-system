import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { ProfileHeaderLayout } from './ProfileHeader.js';
const imageUrl = new URL('../Avatar/avatar.fixture.png', import.meta.url).href;
const meta = {
  title: 'Components/Profile header', component: 'omi-profile-header', tags: ['autodocs'],
  args: { layout: 'center' as ProfileHeaderLayout },
  argTypes: { layout: { control: 'select', options: ['center','split'] } },
} satisfies Meta<{ layout: ProfileHeaderLayout }>;
export default meta;
type Story = StoryObj<typeof meta.args>;

export const Default: Story = {
  parameters: { docs: { description: { story: 'トップと詳細プロフィールの表示を切り替えます。' } } },
  render: (args) => html`
    <omi-profile-header layout=${args.layout}>
  <omi-avatar slot="avatar" size=${args.layout === 'split' ? 'lg' : 'md'}><img src=${imageUrl} alt="プロフィール画像"/></omi-avatar>
  <h1 slot="heading">Example Engineer</h1><p slot="subtitle">Software Engineer</p>
  <p slot="description">使いやすい仕組みとUIライブラリを設計しています。</p>
  <div slot="actions" style="display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-3)"><omi-icon-button><a href="#github" aria-label="GitHub"><omi-icon name="github"></omi-icon></a></omi-icon-button></div>
</omi-profile-header>
  `,
};

export const Split: Story = { ...Default, args: { layout: 'split' } };
