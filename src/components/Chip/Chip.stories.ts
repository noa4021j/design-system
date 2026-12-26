import { html, nothing } from 'lit';
import { expect, fn } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

type Args = { label: string; href?: string; target: string; rel: string; disabled: boolean };
const meta = {
  title: 'Components/Chip', component: 'omi-chip', tags: ['autodocs'],
  args: { label: 'TypeScript', href: '#chip-result' as string | undefined, target: '', rel: '', disabled: false },
  argTypes: { label: { control: 'text' }, href: { control: 'text' }, target: { control: 'text' }, rel: { control: 'text' }, disabled: { control: 'boolean' } },
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  name: 'リンクと無効状態',
  parameters: { docs: { description: { story: 'hrefがある場合はネイティブのリンクとして動作します。' } } },
  render: (args) => html`
    <omi-chip href=${args.href ?? nothing} target=${args.target} rel=${args.rel} ?disabled=${args.disabled}>
      ${args.label}
    </omi-chip>
    <p id="chip-result">リンクの移動先。</p>
  `,
  play: async ({ canvasElement, args }) => {
    const chip = canvasElement.querySelector('omi-chip')!;
    await chip.updateComplete;
    const base = chip.shadowRoot!.querySelector<HTMLElement>('[part="base"]')!;
    await expect(base.localName).toBe(args.href == null ? 'span' : 'a');
    if (args.disabled) {
      await expect(base).toHaveAttribute('aria-disabled', 'true');
      await expect(base).not.toHaveAttribute('href');
      const onClick = fn();
      chip.addEventListener('click', onClick);
      try {
        chip.click();
        base.click();
        await expect(onClick).not.toHaveBeenCalled();
      } finally {
        chip.removeEventListener('click', onClick);
      }
    } else if (args.href != null) {
      await expect(base).toHaveAttribute('href', args.href);
    }
  },
};

export const Tag: Story = { ...Default, name: 'リンクを持たないタグ', args: { href: undefined } };

export const Disabled: Story = { ...Default, name: '無効なリンク', args: { disabled: true } };

export const Variants: Story = {
  parameters: { docs: { description: { story: 'タグの見た目を用途に応じて切り替えます。' } } },
  render: () => html`
    <div style="display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-3)"><omi-chip>Default</omi-chip><omi-chip variant="subtle">Subtle</omi-chip><omi-chip variant="pill">Pill · 3</omi-chip></div>
  `,
};
