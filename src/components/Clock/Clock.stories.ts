import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';
const meta = {
  title: 'Components/Clock', component: 'omi-clock', tags: ['autodocs'],
  args: { timeZone: 'Asia/Tokyo', label: 'JST', datetime: '2026-01-01T03:34:56Z' },
} satisfies Meta<{ timeZone: string; label: string; datetime: string }>;
export default meta;
type Story = StoryObj<typeof meta.args>;

export const Default: Story = {
  parameters: { docs: { description: { story: 'タイムゾーンと時刻を指定できます。' } } },
  render: (args) => html`
    <omi-clock time-zone=${args.timeZone} label=${args.label} datetime=${args.datetime}></omi-clock>
  `,
  play: async ({ canvasElement, args }) => {
    const clock = canvasElement.querySelector('omi-clock')!;
    await clock.updateComplete;
    if (args.timeZone === 'Asia/Tokyo' && args.datetime === '2026-01-01T03:34:56Z') {
      await expect(clock.shadowRoot!.querySelector('time')?.textContent).toBe('12:34:56' + (args.label ? ' ' + args.label : ''));
    }
  },
};
