import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta = {
  title: 'Components/Contact panel', component: 'omi-contact-panel', tags: ['autodocs'],
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  parameters: { docs: { description: { story: '見出し・本文・アクションを組み合わせるパネル。' } } },
  render: () => html`
    <omi-contact-panel>
  <span slot="eyebrow">// contact</span><h2 slot="heading">Let's work together.</h2>
  <p>お問い合わせや技術の話など、お気軽にご連絡ください。</p>
  <omi-icon-button slot="actions"><a href="#github" aria-label="GitHub"><omi-icon name="github"></omi-icon></a></omi-icon-button>
  <omi-icon-button slot="actions"><a href="#linkedin" aria-label="LinkedIn"><omi-icon name="linkedin"></omi-icon></a></omi-icon-button>
</omi-contact-panel>
  `,
};
