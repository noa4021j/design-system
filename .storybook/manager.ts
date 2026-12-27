import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Catalyst',
    brandUrl: 'https://noa4021j.github.io/design-system/',
    brandTarget: '_self',
  }),
});
