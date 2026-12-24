import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { SectionHeadingVariant } from './SectionHeading.js';
const meta = {
  title: 'Components/Section heading', component: 'omi-section-heading', tags: ['autodocs'],
  args: { number: '01', variant: 'line' as SectionHeadingVariant },
  argTypes: { variant: { control: 'select', options: ['line','simple'] } },
} satisfies Meta<{ number: string; variant: SectionHeadingVariant }>;
export default meta;
type Story = StoryObj<typeof meta.args>;

export const Default: Story = {
  parameters: { docs: { description: { story: '番号、見出し、補助アクション。' } } },
  render: (args) => html`
    <omi-section-heading number=${args.number} variant=${args.variant}><h2>Featured works</h2><a slot="actions" href="#works">./works →</a></omi-section-heading>
  `,
};

export const Simple: Story = { ...Default, args: { variant: 'simple' } };
