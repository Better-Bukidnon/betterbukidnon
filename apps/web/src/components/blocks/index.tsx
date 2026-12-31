import type { MDXComponents } from 'mdx/types'
import { SiteLink } from '@/components/ui/site-link'
import type { BlockName } from '@/lib/documents'
import { BulletList, Box, ListItem, NumberedList, OfficeInfo, Phone, Prose } from './box'
import { Card, Cards, Stat, Stats } from './cards'
import { CharterNote, LinkButton } from './notes'
import { Columns, Section, SectionHeading } from './section'
import {
  ButtonLink,
  Faq,
  Hours,
  InfoGrid,
  InfoMain,
  InfoSide,
  ListBox,
  ListNote,
  Notice,
  ProcessCard,
  ProcessCards,
  RouteGrid,
  SideCard,
  SideLink,
} from './certificate'
import {
  Checklist,
  Contact,
  ContactCard,
  KeyFact,
  KeyFacts,
  PageSection,
  RelatedLinks,
  SidebarLayout,
  Step,
  Steps,
  Topic,
  TopicLink,
  TopicNav,
  Topics,
  ContactButton,
  Fineprint,
  Lead,
  Note,
  SideNotes,
  TopicFact,
  TopicFacts,
} from './guide'
import { Danger, ProcessTable, StepBadge, Table, TableCell, TableHeading, TableNote } from './table'
import {
  CardGrid,
  ContactBox,
  FieldGroup,
  FieldGroups,
  IconItem,
  IconList,
  InfoCard,
  RequirementCard,
  Tile,
  Tiles,
} from './cards-grid'

/**
 * The blocks a document (`content/**\/*.mdx`) may use, plus the Markdown elements they
 * restyle. The content tests check documents against `blockNames`.
 */
const blocks = {
  CardGrid,
  ContactBox,
  FieldGroup,
  FieldGroups,
  IconItem,
  IconList,
  InfoCard,
  ProcessTable,
  RequirementCard,
  StepBadge,
  Tile,
  Tiles,
  ContactButton,
  Fineprint,
  Lead,
  Note,
  SideNotes,
  TopicFact,
  TopicFacts,
  ButtonLink,
  Faq,
  Hours,
  InfoGrid,
  InfoMain,
  InfoSide,
  ListBox,
  ListNote,
  Notice,
  ProcessCard,
  ProcessCards,
  RouteGrid,
  SectionHeading,
  SideCard,
  SideLink,
  Checklist,
  Contact,
  ContactCard,
  KeyFact,
  KeyFacts,
  PageSection,
  RelatedLinks,
  SidebarLayout,
  Step,
  Steps,
  Topic,
  TopicLink,
  TopicNav,
  Topics,
  Box,
  Card,
  Cards,
  CharterNote,
  Columns,
  Danger,
  LinkButton,
  OfficeInfo,
  Phone,
  Prose,
  Section,
  Stat,
  Stats,
  TableNote,
} satisfies Record<BlockName, unknown>

export const documentComponents: MDXComponents = {
  ...blocks,
  a: ({ href = '', children }) => (
    <SiteLink href={href} className="underline">
      {children}
    </SiteLink>
  ),
  ul: BulletList,
  ol: NumberedList,
  li: ListItem,
  table: Table,
  th: TableHeading,
  td: TableCell,
}
