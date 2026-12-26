import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta = { title: 'Components/Site title', component: 'omi-site-title', tags: ['autodocs'], args: { cursor: false } } satisfies Meta<{ cursor: boolean }>;
export default meta;
type Story = StoryObj<{ cursor: boolean }>;

export const Default: Story = {
  parameters: { docs: { description: { story: '遷移先を持つネイティブリンクとサイト名。' } } },
  render: ({ cursor }) => html`
    <a href="#home" style="text-decoration:none"><omi-site-title ?cursor=${cursor}><span slot="prefix">~/omi</span>knowledge-base</omi-site-title></a>
  `,
};
export const Cursor: Story = { ...Default, args: { cursor: true } };
