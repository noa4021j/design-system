import { html } from 'lit';
import { expect, waitFor } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { HeadingLevel } from './Card.js';

type Args = { heading: string; headingLevel: HeadingLevel };
const meta = {
  title: 'Components/Card', component: 'omi-card', tags: ['autodocs'],
  args: { heading: '仕組みをつくる、知識をつなぐ。', headingLevel: 2 as HeadingLevel },
  argTypes: { heading: { control: 'text' }, headingLevel: { control: 'select', options: [1, 2, 3, 4, 5, 6] } },
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  name: '本文とフッター',
  parameters: { docs: { description: { story: '見出しレベルと内容をControlsから変更できます。' } } },
  render: (args) => html`
    <omi-card heading=${args.heading} .headingLevel=${args.headingLevel}>
      <p>日々の実装から、プロダクトを支える設計まで。</p>
      <div slot="footer" style="display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-3)"><omi-badge>Engineering</omi-badge><omi-chip>設計</omi-chip></div>
    </omi-card>
  `,
  play: async ({ canvasElement, args }) => {
    const card = canvasElement.querySelector('omi-card')!;
    await card.updateComplete;
    await expect(card.shadowRoot!.querySelector('[part="heading"]')?.localName).toBe(`h${args.headingLevel}`);
    await waitFor(() => expect(card.shadowRoot!.querySelector('[part="footer"]')).not.toHaveAttribute('hidden'));
  },
};

export const NamedHeading: Story = {
  name: '名前付きslotの見出し',
  parameters: { docs: { description: { story: '見出しの文字も利用側が所有するslotとして渡せます。' } } },
  render: (args) => html`
    <omi-card .headingLevel=${args.headingLevel}>
      <span slot="heading">${args.heading}</span>
      <p>この本文と見出しは、利用側が管理します。</p>
    </omi-card>
  `,
  play: async ({ canvasElement, args }) => {
    const card = canvasElement.querySelector('omi-card')!;
    await card.updateComplete;
    const slot = card.shadowRoot!.querySelector<HTMLSlotElement>('slot[name="heading"]')!;
    await expect(slot.assignedElements()[0]?.textContent).toBe(args.heading);
    await waitFor(() => expect(card.shadowRoot!.querySelector('[part="heading"]')).not.toHaveAttribute('hidden'));
  },
};

export const Variants: Story = {
  parameters: { docs: { description: { story: '枠の有無や罫線を用途に応じて切り替えます。' } } },
  render: () => html`
    <div style="display:grid;gap:var(--space-6)">
      <omi-card variant="plain" heading="Expertise"><span slot="eyebrow">engineering</span><p>得意分野の説明。</p></omi-card>
      <omi-card variant="ruled" heading="Value"><span slot="marker" aria-hidden="true">01</span><span slot="eyebrow">pragmatism</span><p>大切にしていること。</p></omi-card>
      <a href="#guide" style="text-decoration:none"><omi-card variant="link" heading="ガイドを読む"><p>ネイティブリンクでカードを囲みます。</p></omi-card></a>
    </div>
  `,
};
