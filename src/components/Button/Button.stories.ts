import { html } from 'lit';
import { expect, fn, userEvent } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { ButtonVariant } from './Button.js';

const meta = { title: 'Components/Button', component: 'omi-button', tags: ['autodocs'], args: { variant: 'primary' as ButtonVariant, onClick: fn() }, argTypes: { variant: { control: 'select', options: ['primary','secondary'] }, onClick: { control: false } } } satisfies Meta<{ variant: ButtonVariant; onClick: () => void }>;
export default meta;
type Story = StoryObj<typeof meta.args>;

export const Default: Story = {
  parameters: { docs: { description: { story: 'ネイティブの操作とリンクを装飾します。' } } },
  render: ({ variant, onClick }) => html`
    <div style="display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-3)">
      <omi-button variant=${variant}><a href="#guide">ガイドを読む</a></omi-button>
      <omi-button variant=${variant}><button type="button" @click=${onClick}>実行</button></omi-button>
      <omi-button variant=${variant}><button disabled type="button">無効</button></omi-button>
    </div>
  `,
  play: async ({ canvasElement, args }) => {
    await userEvent.click(canvasElement.querySelector('omi-button button:not([disabled])')!);
    await expect(args.onClick).toHaveBeenCalled();
    await expect(canvasElement.querySelector('omi-button a')).toHaveAttribute('href', '#guide');
  },
};
export const Secondary: Story = { ...Default, args: { variant: 'secondary' } };
