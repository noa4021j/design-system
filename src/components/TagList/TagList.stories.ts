import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta = {
  title: 'Components/Tag list', component: 'omi-tag-list', tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: { docs: { description: { story: 'リンクを含むネイティブのリストを使用します。' } } },
  render: () => html`
    <omi-tag-list><ul>
  <li><a href="#typescript" style="text-decoration:none"><omi-chip>TypeScript</omi-chip></a></li>
  <li><a href="#lit" style="text-decoration:none"><omi-chip>Lit</omi-chip></a></li>
  <li><omi-chip>Web Components</omi-chip></li>
</ul></omi-tag-list>
  `,
};
