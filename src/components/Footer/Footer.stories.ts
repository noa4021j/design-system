import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta = {
  title: 'Components/Footer', component: 'omi-footer', tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: { docs: { description: { story: '任意のサイト名とリンク。' } } },
  render: () => html`
    <omi-footer><span slot="build">build 2026.12</span><span>© 2026 Example</span>
  <a slot="links" href="#github">github</a><a slot="links" href="#rss">rss</a>
</omi-footer>
  `,
};
