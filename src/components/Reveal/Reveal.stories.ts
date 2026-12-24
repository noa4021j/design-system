import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect, waitFor } from 'storybook/test';
const meta = {
  title: 'Components/Reveal', component: 'omi-reveal', tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: { docs: { description: { story: '表示領域に入ると一度だけフェードインします。' } } },
  render: () => html`
    <omi-reveal><omi-card heading="表示される内容"><p>JavaScriptが無効でもHTMLは残ります。</p></omi-card></omi-reveal>
  `,
  play: async ({ canvasElement }) => {
    const reveal = canvasElement.querySelector('omi-reveal')!;
    reveal.scrollIntoView({ block: 'center' });
    await waitFor(() => expect(reveal).not.toHaveAttribute('data-pending'));
    await Promise.allSettled(reveal.getAnimations().map(animation => animation.finished));
  },
};
