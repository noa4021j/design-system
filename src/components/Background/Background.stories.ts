import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta = {
  title: 'Components/Background', component: 'omi-background', tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: { docs: { description: { story: 'デザインシステムの背景装飾。Storybookではプレビュー範囲に限定します。' } } },
  render: () => html`
    <omi-background mode="contained" style="min-height:320px"></omi-background>
  `,
};
