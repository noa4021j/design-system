import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta = {
  title: 'Components/Timeline', component: 'omi-timeline', tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: { docs: { description: { story: 'ネイティブのリストで経歴を表現します。' } } },
  render: () => html`
    <omi-timeline><ol>
  <li><omi-timeline-item><h3 slot="heading">Platform Engineer</h3><time slot="meta">2025–</time><p>開発基盤の設計と運用。</p></omi-timeline-item></li>
  <li><omi-timeline-item><h3 slot="heading">Software Engineer</h3><time slot="meta">2020–2025</time><p>アプリケーションの設計と実装。</p></omi-timeline-item></li>
</ol></omi-timeline>
  `,
};
