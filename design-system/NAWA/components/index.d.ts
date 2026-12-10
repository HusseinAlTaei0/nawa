import type * as React from 'react';

/** 'en' (default) or 'ar' — 'ar' sets dir="rtl": headlines in Najwa Arabic, text and labels in IBM Plex Sans Arabic. */
type Lang = 'en' | 'ar';
type Ink = 'white' | 'gold' | 'black';

export interface MarkProps { size?: number; color?: Ink; discColor?: Ink; decorative?: boolean }
export declare function Mark(props: MarkProps): React.ReactElement;

/** lang='ar' sets the Arabic name نوى and mirrors the lockup. */
export interface LogoProps { size?: number; color?: Ink; discColor?: Ink; wordmark?: boolean; href?: string; lang?: Lang; className?: string }
export declare function Logo(props: LogoProps): React.ReactElement;

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost'; size?: 'sm' | 'md' | 'lg';
  href?: string; type?: 'button' | 'submit' | 'reset'; disabled?: boolean; arrow?: boolean; lang?: Lang;
  onClick?: (e: React.MouseEvent) => void; className?: string; style?: React.CSSProperties; children?: React.ReactNode;
}
export declare function Button(props: ButtonProps): React.ReactElement;

/** title: wrap one phrase in *asterisks* to set it in gold italic. */
export interface SectionHeaderProps { eyebrow?: string; title: string; lead?: string; size?: 'md' | 'lg'; align?: 'start' | 'center'; as?: string; lang?: Lang; className?: string }
export declare function SectionHeader(props: SectionHeaderProps): React.ReactElement;

export interface CardProps { index?: string; title: string; footer?: React.ReactNode; href?: string; lang?: Lang; className?: string; children?: React.ReactNode }
export declare function Card(props: CardProps): React.ReactElement;

/** variant 'line' (default): figure over a hairline + uppercase label. variant 'proof': large figure, short gold rule, title and source note (portfolio). */
export interface StatProps { value: string; unit?: string; label?: string; title?: string; note?: string; variant?: 'line' | 'proof'; lang?: Lang; className?: string }
export declare function Stat(props: StatProps): React.ReactElement;

export interface TextFieldProps {
  label: string; placeholder?: string; help?: string; error?: string; multiline?: boolean; type?: string; name?: string;
  value?: string; defaultValue?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean; id?: string; lang?: Lang; className?: string;
}
export declare function TextField(props: TextFieldProps): React.ReactElement;

/** Full-bleed page opening in the NAWA universe. */
export interface HeroProps {
  eyebrow?: string; title: string; lead?: string; primary?: { label: string; href: string }; secondary?: { label: string; href: string };
  align?: 'start' | 'center'; height?: number; seed?: number; cosmos?: CosmosProps; scrollCue?: boolean; lang?: Lang; className?: string;
}
export declare function Hero(props: HeroProps): React.ReactElement;

export interface NavbarProps { links?: { label: string; href: string; current?: boolean }[]; cta?: { label: string; href: string }; homeHref?: string; className?: string }
export declare function Navbar(props: NavbarProps): React.ReactElement;

export interface Planet { x: number; y: number; r: number; ring?: boolean; ringAngle?: number; tone?: 'dark' | 'gold' }
export interface Galaxy { x: number; y: number; r: number; angle?: number; tilt?: number; arms?: number }
export interface CosmosProps {
  width?: number; height?: number; seed?: number; stars?: number;
  /** Milky Way band (default on), its angle in degrees and density multiplier. */
  band?: boolean; bandAngle?: number; bandDensity?: number;
  galaxy?: Galaxy; galaxies?: Galaxy[];
  /** The main planet: gets the orbits, the logo hexagon (hex) and the gold moon. */
  planet?: Planet | false; planets?: Planet[];
  orbits?: boolean; hex?: boolean; moon?: boolean; moonAngle?: number;
  flares?: number; shootingStar?: { x: number; y: number; length?: number; angle?: number };
  className?: string;
}
export declare function Cosmos(props: CosmosProps): React.ReactElement;

/** Quieter graphic layers: a hairline hexagon grid with one gold hexagon + disc, concentric orbit rings, or a star-dust dot grid. */
export interface PatternProps { variant?: 'hexgrid' | 'orbits' | 'dust'; width?: number; height?: number; seed?: number; size?: number; focus?: { col: number; row: number }; origin?: { x: number; y: number }; rings?: number; step?: number; className?: string }
export declare function Pattern(props: PatternProps): React.ReactElement;

/** 1080 × 1080 or 1080 × 1350 */
export interface InstagramPostProps {
  variant?: 'statement' | 'stat' | 'quote' | 'tips' | 'case' | 'service'; format?: 'square' | 'portrait';
  eyebrow?: string; headline: string; sub?: string; value?: string; items?: string[]; stats?: { value: string; label: string }[];
  author?: string; cta?: string; page?: string; site?: string; lang?: Lang; seed?: number; hex?: boolean;
}

/** One 1080 × 1350 carousel slide. */
export interface InstagramCarouselProps { kind?: 'cover' | 'point' | 'end'; index?: number; total?: number; title: string; body?: string; number?: number; eyebrow?: string; cta?: string; lang?: Lang; seed?: number }
export declare function InstagramCarousel(props: InstagramCarouselProps): React.ReactElement;

export type IconName = 'services' | 'work' | 'about' | 'clients' | 'tips' | 'ai' | 'baytar' | 'contact';
/** Lucide line icons used by the brand. */
export interface IconProps { name: IconName; size?: number; color?: string; strokeWidth?: number }
export declare function Icon(props: IconProps): React.ReactElement;
/** 1080 × 1920 story-highlight cover. */
export interface HighlightCoverProps { icon: IconName; seed?: number }
export declare function HighlightCover(props: HighlightCoverProps): React.ReactElement;
/** 1640 × 624 */
export interface FacebookCoverProps { eyebrow?: string; headline: string; sub?: string; lang?: Lang; seed?: number }
export declare function FacebookCover(props: FacebookCoverProps): React.ReactElement;
export declare function InstagramPost(props: InstagramPostProps): React.ReactElement;

/** 1080 × 1920 */
export interface InstagramStoryProps { eyebrow?: string; headline: string; sub?: string; cta?: string; lang?: Lang; seed?: number }
export declare function InstagramStory(props: InstagramStoryProps): React.ReactElement;

/** 1584 × 396 */
export interface LinkedInBannerProps { eyebrow?: string; headline: string; sub?: string; lang?: Lang; seed?: number }
export declare function LinkedInBanner(props: LinkedInBannerProps): React.ReactElement;

/** 85 × 55 mm at 12px/mm = 1020 × 660 */
export interface BusinessCardProps { side?: 'front' | 'back'; tagline?: string; goldDisc?: boolean; name?: string; role?: string; contact?: string[]; seed?: number }
export declare function BusinessCard(props: BusinessCardProps): React.ReactElement;

/** A4 at 96dpi = 794 × 1123 */
export interface ProposalCoverProps { title: string; client?: string; date?: string; docNo?: string; eyebrow?: string; footer?: string; lang?: Lang; seed?: number }
export declare function ProposalCover(props: ProposalCoverProps): React.ReactElement;

/** 1920 × 1080 presentation slide. */
export interface SlideProps {
  layout?: 'cover' | 'divider' | 'content' | 'numbers' | 'split' | 'quote' | 'closing';
  title?: string; eyebrow?: string; body?: string; items?: { title: string; text?: string }[]; stats?: { value: string; label: string }[];
  quote?: string; author?: string; number?: string; meta?: string[]; page?: string; deck?: string; lang?: Lang; seed?: number;
}
export declare function Slide(props: SlideProps): React.ReactElement;

type Paper = 'dark' | 'light';
/** A4 letter, 794 × 1123. */
export interface LetterheadProps { paper?: Paper; docRef?: string; to?: string[]; date?: string; subject?: string; body?: string[]; signName?: string; signRole?: string; lang?: Lang }
export declare function Letterhead(props: LetterheadProps): React.ReactElement;
/** A4 invoice, 794 × 1123. */
export interface InvoiceProps { paper?: Paper; number?: string; date?: string; due?: string; client?: string[]; items?: { desc: string; note?: string; qty: number; price: number }[]; paid?: number; currency?: string; terms?: string[]; lang?: Lang }
export declare function Invoice(props: InvoiceProps): React.ReactElement;
/** DL envelope, 880 × 440. */
export interface EnvelopeProps { side?: 'front' | 'back'; to?: string[]; lang?: Lang }
export declare function Envelope(props: EnvelopeProps): React.ReactElement;
/** A4 folder outside spread, 1588 × 1123. */
export interface FolderProps { headline?: string; lang?: Lang }
export declare function Folder(props: FolderProps): React.ReactElement;

export interface EmailSignatureProps { name: string; role?: string; contact?: string[]; tagline?: string; logoSrc?: string }
export declare function EmailSignature(props: EmailSignatureProps): React.ReactElement;

declare global {
  interface Window {
    NAWA: {
      Mark: typeof Mark; Logo: typeof Logo; Button: typeof Button; SectionHeader: typeof SectionHeader;
      Card: typeof Card; Stat: typeof Stat; TextField: typeof TextField; Navbar: typeof Navbar; Hero: typeof Hero; Cosmos: typeof Cosmos; Pattern: typeof Pattern;
      InstagramPost: typeof InstagramPost; InstagramCarousel: typeof InstagramCarousel; InstagramStory: typeof InstagramStory; HighlightCover: typeof HighlightCover; Icon: typeof Icon; FacebookCover: typeof FacebookCover; LinkedInBanner: typeof LinkedInBanner; Slide: typeof Slide; Letterhead: typeof Letterhead; Invoice: typeof Invoice; Envelope: typeof Envelope; Folder: typeof Folder;
      BusinessCard: typeof BusinessCard; ProposalCover: typeof ProposalCover; EmailSignature: typeof EmailSignature;
    };
  }
}


// ---------- v1.1 additions (Legal Tech) ----------

/** Pill label for case and project metadata. One 'accent' (the category) per group; 'draft' marks sample content. */
export interface TagProps { tone?: 'accent' | 'neutral' | 'draft'; lang?: Lang; className?: string; children?: React.ReactNode }
export declare function Tag(props: TagProps): React.ReactElement;
/** A row of up to three tags; the first is the accent unless a tone is given. */
export interface TagsProps { items: (string | { label: string; tone?: 'accent' | 'neutral' | 'draft' })[]; label?: string; lang?: Lang; className?: string }
export declare function Tags(props: TagsProps): React.ReactElement;

/** 01 · bold lead · text, on hairlines. For rules, positions, guardrails. */
export interface NumberedListProps { items: (string | { lead?: string; text: string })[]; start?: number; size?: 'md' | 'sm'; lang?: Lang; className?: string }
export declare function NumberedList(props: NumberedListProps): React.ReactElement;

/** A path of numbered orbits. decides: true draws the gold core: a person decides at this step. */
export interface StepsProps {
  items: { title: string; text?: string; decides?: boolean; current?: boolean }[];
  layout?: 'full' | 'compact'; columns?: number; legend?: boolean; lang?: Lang; className?: string;
}
export declare function Steps(props: StepsProps): React.ReactElement;

/** A screen of delivered work in a quiet window frame. Pass src or children. */
export interface BrowserFrameProps {
  src?: string; alt?: string; url?: string; caption?: string; device?: 'desktop' | 'phone'; ratio?: string;
  lang?: Lang; className?: string; style?: React.CSSProperties; children?: React.ReactNode;
}
export declare function BrowserFrame(props: BrowserFrameProps): React.ReactElement;

/** Labelled case notes: Context · Challenge · Solution, or What happened · What changed. */
export interface CaseBriefProps { items: { label: string; text: string }[]; layout?: 'stack' | 'columns'; lang?: Lang; className?: string }
export declare function CaseBrief(props: CaseBriefProps): React.ReactElement;

/** A person behind the work: hexagon avatar with initials on a gold disc (or a photo), role, name, bio, source note. */
export interface PersonCardProps { name: string; role?: string; initials?: string; photo?: string; note?: string; lang?: Lang; className?: string; children?: React.ReactNode }
export declare function PersonCard(props: PersonCardProps): React.ReactElement;

/** Table of contents for decks, portfolios and long documents. */
export interface ContentsProps { items: { title: string; page?: number | string; href?: string }[]; lang?: Lang; className?: string }
export declare function Contents(props: ContentsProps): React.ReactElement;

/** 'limit': what a system does not do (gold rule). 'legal': the professional line; with no children it uses the standard wording. */
export interface CalloutProps { variant?: 'limit' | 'legal'; label?: string; items?: string[]; lang?: Lang; className?: string; children?: React.ReactNode }
export declare function Callout(props: CalloutProps): React.ReactElement;
