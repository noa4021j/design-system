import { html } from 'lit';
import { expect } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

type Args = { filename: string; language: string; source: string };
const meta = {
  title: 'Components/Code block', component: 'omi-code-block', tags: ['autodocs'],
  args: { filename: 'design-system.ts', language: 'ts', source: "const name = 'omi';\nconst theme = 'sage-green';" },
  argTypes: { filename: { control: 'text' }, language: { control: 'text' }, source: { control: 'text' } },
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  name: 'Code block',
  parameters: { docs: { description: { story: '文字列はそのままコードとして表示されます。' } } },
  render: (args) => html`
    <omi-code-block filename=${args.filename} language=${args.language}>${args.source}</omi-code-block>
  `,
  play: async ({ canvasElement, args }) => {
    const code = canvasElement.querySelector('omi-code-block')!;
    await code.updateComplete;
    await expect(code.shadowRoot!.querySelector('slot[name="header"]')?.textContent).toBe(args.filename || args.language);
    await expect(code.shadowRoot!.querySelector('code')?.getAttribute('data-language')).toBe(args.language || null);
    await expect(code.textContent?.trim()).toBe(args.source.trim());
    await expect(code.querySelector('script')).toBeNull();
  },
};

export const LiteralSource: Story = {
  ...Default,
  name: 'HTMLを含むコード',
  args: { filename: 'example.html', language: 'html', source: '<script>literal source</script>' },
};

export const Prerendered: Story = {
  parameters: { docs: { description: { story: 'Markdownのハイライト済みpreをネイティブHTMLのまま利用します。' } } },
  render: () => html`
    <omi-code-block language="ts"><pre slot="source" tabindex="0"><code><span style="color:var(--code-keyword)">const</span> value = 1;</code></pre></omi-code-block>
  `,
  play: async ({ canvasElement }) => {
    const block = canvasElement.querySelector('omi-code-block')!;
    await block.updateComplete;
    const slot = block.shadowRoot!.querySelector<HTMLSlotElement>('slot[name="source"]')!;
    await expect(slot.assignedElements()[0]?.localName).toBe('pre');
    await expect(slot.assignedElements()[0]?.textContent).toBe('const value = 1;');
  },
};
