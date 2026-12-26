import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { expect } from 'storybook/test';

const meta = { title: 'Components/Steps', component: 'omi-steps', tags: ['autodocs'] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Default: Story = {
  parameters: { docs: { description: { story: '順序付きリストで手順を表現します。' } } },
  render: () => html`
    <omi-steps>
      <ol><li>デザイントークンを編集します。</li><li>パッケージをビルドします。<omi-code-block language="bash">pnpm build</omi-code-block></li><li>Storybookで確認します。</li></ol>
    </omi-steps>
  `,
  play: async ({ canvasElement }) => {
    const steps = canvasElement.querySelector('omi-steps')!;
    await steps.updateComplete;
    await expect(steps.shadowRoot!.querySelector('slot')!.assignedElements()[0]?.localName).toBe('ol');
    await expect(steps.querySelectorAll('ol > li')).toHaveLength(3);
  },
};
