import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta = { title: 'Components/Card grid', component: 'omi-card-grid', tags: ['autodocs'] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Default: Story = {
  parameters: { docs: { description: { story: '表示幅に合わせてカードを並べます。' } } },
  render: () => html`
    <omi-card-grid>
      <omi-card heading="知識体系"><p>学習領域を整理します。</p></omi-card>
      <omi-card heading="資格"><p>試験対策をまとめます。</p></omi-card>
    </omi-card-grid>
  `,
};
