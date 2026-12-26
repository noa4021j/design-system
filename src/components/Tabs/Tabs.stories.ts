import { html } from 'lit';
import { expect, fn, userEvent, waitFor } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const meta = { title: 'Components/Tabs', component: 'omi-tabs', tags: ['autodocs'] } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Default: Story = {
  parameters: { docs: { description: { story: 'クリック・矢印キー・Home/Endでパネルを切り替えます。' } } },
  render: () => html`
    <omi-tabs aria-label="パッケージマネージャー">
      <button slot="tab" type="button">pnpm</button><button slot="tab" type="button" disabled>yarn</button><button slot="tab" type="button">npm</button>
      <section slot="panel"><omi-code-block language="bash">pnpm install</omi-code-block></section>
      <section slot="panel"><omi-code-block language="bash">yarn install</omi-code-block></section>
      <section slot="panel"><omi-code-block language="bash">npm install</omi-code-block></section>
    </omi-tabs>
  `,
  play: async ({ canvasElement }) => {
    const tabs = canvasElement.querySelector('omi-tabs')!;
    await tabs.updateComplete;
    const buttons = tabs.querySelectorAll<HTMLButtonElement>('button[slot="tab"]');
    const panels = tabs.querySelectorAll<HTMLElement>('[slot="panel"]');
    await waitFor(() => expect(buttons[0]).toHaveAttribute('aria-selected', 'true'));
    await expect(buttons[0]).toHaveAttribute('aria-controls', panels[0].id);
    await expect(panels[2].hidden).toBe(true);
    const listener = fn();
    tabs.addEventListener('tab-change', listener);
    try {
      await userEvent.click(buttons[2]);
      await expect(tabs.selectedIndex).toBe(2);
      await expect(panels[2].hidden).toBe(false);
      await expect(listener).toHaveBeenCalledWith(expect.objectContaining({ detail: { selectedIndex: 2 } }));
      await userEvent.keyboard('{ArrowLeft}');
      await expect(buttons[0]).toHaveFocus();
      await expect(panels[0].hidden).toBe(false);
      await expect(buttons[1]).toBeDisabled();
    } finally {
      tabs.removeEventListener('tab-change', listener);
      tabs.selectedIndex = 0;
      await tabs.updateComplete;
      buttons[0].blur();
    }
  },
};
