import { html } from 'lit';
import { expect, fn, userEvent } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { IconButtonSize } from './IconButton.js';

const meta = {
  title: 'Components/Icon button', component: 'omi-icon-button', tags: ['autodocs'],
  args: { size: 'md' as IconButtonSize, onClick: fn() },
  argTypes: { size: { control: 'select', options: ['sm', 'md', 'lg'] }, onClick: { control: false } },
} satisfies Meta<{ size: IconButtonSize; onClick: () => void }>;
export default meta;
type Story = StoryObj<typeof meta.args>;

export const Default: Story = {
  parameters: { docs: { description: { story: 'リンクやボタンの意味を維持したまま装飾します。' } } },
  render: ({ size, onClick }) => html`
    <div style="display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-3)">
      <omi-icon-button size=${size}><a href="#icon-button-link" aria-label="GitHub"><omi-icon name="github"></omi-icon></a></omi-icon-button>
      <omi-icon-button size=${size}><button type="button" aria-label="操作" @click=${onClick}>+</button></omi-icon-button>
      <omi-icon-button size=${size}><button type="button" disabled aria-label="無効">+</button></omi-icon-button>
    </div>`,
  play: async ({ canvasElement, args }) => {
    await userEvent.click(canvasElement.querySelector<HTMLButtonElement>('omi-icon-button button:not([disabled])')!);
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const Small: Story = { ...Default, args: { size: 'sm' } };
export const Large: Story = { ...Default, args: { size: 'lg' } };
