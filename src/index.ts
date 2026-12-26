import { OmiCallout } from './components/Callout/index.js';
import { OmiBadge } from './components/Badge/index.js';
import { OmiChip } from './components/Chip/index.js';
import { OmiCard } from './components/Card/index.js';
import { OmiCodeBlock } from './components/CodeBlock/index.js';
import { OmiAvatar } from './components/Avatar/index.js';
import { OmiBackground } from './components/Background/index.js';
import { OmiClock } from './components/Clock/index.js';
import { OmiContactPanel } from './components/ContactPanel/index.js';
import { OmiContentRow } from './components/ContentRow/index.js';
import { OmiDetailRow } from './components/DetailRow/index.js';
import { OmiFooter } from './components/Footer/index.js';
import { OmiHeader } from './components/Header/index.js';
import { OmiIcon } from './components/Icon/index.js';
import { OmiIconButton } from './components/IconButton/index.js';
import { OmiMediaCard } from './components/MediaCard/index.js';
import { OmiMediaCover } from './components/MediaCover/index.js';
import { OmiNavigation } from './components/Navigation/index.js';
import { OmiPageHeading } from './components/PageHeading/index.js';
import { OmiPagination } from './components/Pagination/index.js';
import { OmiProfileHeader } from './components/ProfileHeader/index.js';
import { OmiReveal } from './components/Reveal/index.js';
import { OmiSectionHeading } from './components/SectionHeading/index.js';
import { OmiTableOfContents } from './components/TableOfContents/index.js';
import { OmiTagList } from './components/TagList/index.js';
import { OmiThemeToggle } from './components/ThemeToggle/index.js';
import { OmiTimeline } from './components/Timeline/index.js';
import { OmiTimelineItem } from './components/TimelineItem/index.js';
import { OmiSiteTitle } from './components/SiteTitle/index.js';
import { OmiButton } from './components/Button/index.js';
import { OmiCardGrid } from './components/CardGrid/index.js';
import { OmiSteps } from './components/Steps/index.js';
import { OmiTabs } from './components/Tabs/index.js';

export {
  OmiCallout,
  OmiBadge,
  OmiChip,
  OmiCard,
  OmiCodeBlock,
  OmiAvatar,
  OmiBackground,
  OmiClock,
  OmiContactPanel,
  OmiContentRow,
  OmiDetailRow,
  OmiFooter,
  OmiHeader,
  OmiIcon,
  OmiIconButton,
  OmiMediaCard,
  OmiMediaCover,
  OmiNavigation,
  OmiPageHeading,
  OmiPagination,
  OmiProfileHeader,
  OmiReveal,
  OmiSectionHeading,
  OmiTableOfContents,
  OmiTagList,
  OmiThemeToggle,
  OmiTimeline,
  OmiTimelineItem,
  OmiSiteTitle,
  OmiButton,
  OmiCardGrid,
  OmiSteps,
  OmiTabs,
};
export type { CalloutKind } from './components/Callout/index.js';
export type { ChipVariant } from './components/Chip/index.js';
export type { HeadingLevel, CardVariant } from './components/Card/index.js';
export type { AvatarSize } from './components/Avatar/index.js';
export type { BackgroundMode } from './components/Background/index.js';
export type { ContentRowSize } from './components/ContentRow/index.js';
export type { DetailRowVariant } from './components/DetailRow/index.js';
export type { IconName } from './components/Icon/index.js';
export type { IconButtonSize } from './components/IconButton/index.js';
export type { MediaCardVariant } from './components/MediaCard/index.js';
export type { MediaCoverSize } from './components/MediaCover/index.js';
export type { PageHeadingVariant } from './components/PageHeading/index.js';
export type { ProfileHeaderLayout } from './components/ProfileHeader/index.js';
export type { SectionHeadingVariant } from './components/SectionHeading/index.js';
export type { TagListSize } from './components/TagList/index.js';
export type { Theme } from './components/ThemeToggle/index.js';

export type { ButtonVariant } from './components/Button/index.js';

const definitions = {
  'omi-callout': OmiCallout,
  'omi-badge': OmiBadge,
  'omi-chip': OmiChip,
  'omi-card': OmiCard,
  'omi-code-block': OmiCodeBlock,
  'omi-avatar': OmiAvatar,
  'omi-background': OmiBackground,
  'omi-clock': OmiClock,
  'omi-contact-panel': OmiContactPanel,
  'omi-content-row': OmiContentRow,
  'omi-detail-row': OmiDetailRow,
  'omi-footer': OmiFooter,
  'omi-header': OmiHeader,
  'omi-icon': OmiIcon,
  'omi-icon-button': OmiIconButton,
  'omi-media-card': OmiMediaCard,
  'omi-media-cover': OmiMediaCover,
  'omi-navigation': OmiNavigation,
  'omi-page-heading': OmiPageHeading,
  'omi-pagination': OmiPagination,
  'omi-profile-header': OmiProfileHeader,
  'omi-reveal': OmiReveal,
  'omi-section-heading': OmiSectionHeading,
  'omi-table-of-contents': OmiTableOfContents,
  'omi-tag-list': OmiTagList,
  'omi-theme-toggle': OmiThemeToggle,
  'omi-timeline': OmiTimeline,
  'omi-timeline-item': OmiTimelineItem,
  'omi-site-title': OmiSiteTitle,
  'omi-button': OmiButton,
  'omi-card-grid': OmiCardGrid,
  'omi-steps': OmiSteps,
  'omi-tabs': OmiTabs,
} as const;
export type ElementName = keyof typeof definitions;
export const elementNames: readonly ElementName[] = Object.freeze(Object.keys(definitions) as ElementName[]);

/** Register in the current window. An iframe must import the library itself. */
export function defineElements(view: Window | undefined = globalThis.window): boolean {
  if (!view?.customElements) return false;
  if (view.customElements !== globalThis.customElements) {
    throw new TypeError('Import and register the elements inside the target window.');
  }
  for (const name of elementNames) {
    const existing = view.customElements.get(name);
    if (existing && existing !== definitions[name]) throw new Error(`A different definition of ${name} is already registered.`);
    if (!existing) view.customElements.define(name, definitions[name]);
  }
  return true;
}
