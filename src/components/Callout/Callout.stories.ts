import { html, nothing } from 'lit';
import { expect } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { CalloutKind } from './Callout.js';

type Args = { kind: CalloutKind; label?: string };
const meta = {
  title: 'Components/Callout', component: 'omi-callout', tags: ['autodocs'],
  args: { kind: 'note' as CalloutKind, label: undefined as string | undefined },
  argTypes: { kind: { control: 'select', options: ['note', 'tip', 'warn', 'danger'] }, label: { control: 'text' } },
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  name: '属性と本文',
  parameters: { docs: { description: { story: 'Controlsから種類とラベルを変更できます。' } } },
  render: (args) => html`
    <omi-callout kind=${args.kind} label=${args.label ?? nothing}>
      仕組みを理解するための、もう一つの視点。
    </omi-callout>
  `,
  play: async ({ canvasElement, args }) => {
    const callout = canvasElement.querySelector('omi-callout')!;
    await callout.updateComplete;
    await expect(callout.kind).toBe(args.kind);
    await expect(callout.getAttribute('kind')).toBe(args.kind);
    await expect(callout.shadowRoot!.querySelector('slot[name="label"]')?.textContent)
      .toBe(args.label ?? args.kind.toUpperCase());
  },
};

export const Variants: Story = {
  name: '4種類の状態',
  parameters: { docs: { description: { story: '注意と危険は状態を伝える色として使います。' } } },
  render: () => html`
    <div style="display:grid;gap:var(--space-6)">
      <omi-callout kind="note">補足情報。</omi-callout>
      <omi-callout kind="tip">理解を助けるヒント。</omi-callout>
      <omi-callout kind="warn">変更前に影響を確認してください。</omi-callout>
      <omi-callout kind="danger">この操作は元に戻せません。</omi-callout>
    </div>
  `,
};
