import * as react_jsx_runtime from 'react/jsx-runtime';
import React from 'react';

interface SocialLink {
    id?: string;
    platform: string;
    url: string;
    icon: string;
}
interface CTACard {
    id: string;
    title: string;
    description?: string | null;
    url: string;
    order: number;
    open_in_new_tab?: boolean;
    style: CTACardStyle;
    require_18plus?: boolean;
    ctr_mechanisms?: any;
}
type LayoutSectionKey = "header" | "bio" | "social_block" | "voice_note" | "cta_block" | "gallery" | "branding";
interface CTACardStyle {
    type: "solid" | "gradient" | "image" | "video";
    size?: "small" | "standard" | "large" | null;
    button_height?: number | null;
    background_color?: string | null;
    text_color?: string | null;
    background_gradient?: {
        start: string;
        end: string;
    } | null;
    background_image?: string | null;
    background_video?: string | null;
    background_video_poster_url?: string | null;
    logo_icon?: string | null;
    logo_name?: string | null;
    logo_color?: string | null;
    prefix_text?: string | null;
    brand_asset?: string | null;
    brand_layout?: "wordmark" | "icon_text" | "vip_icon_text" | "content_text" | "asset_combo_a" | "asset_combo_b" | null;
    brand_text_size?: number | null;
    dashboard_glow_effect?: "none" | "soft" | "strong" | null;
    dashboard_bounce_effect?: boolean | null;
    background_fit?: "fill" | "fit";
    background_focus?: "top" | "center" | "bottom";
    countdown_badge?: {
        enabled: boolean;
        label: string;
        message?: string | null;
        duration_seconds: number;
        position?: "above" | "inside_bottom" | "below" | null;
    } | null;
}
interface CTACardStyle {
    type: "solid" | "gradient" | "image" | "video";
    size?: "small" | "standard" | "large" | null;
    button_height?: number | null;
    background_color?: string | null;
    background_gradient?: {
        start: string;
        end: string;
    } | null;
    background_image?: string | null;
    background_video?: string | null;
    background_video_poster_url?: string | null;
    logo_icon?: string | null;
    logo_name?: string | null;
    logo_color?: string | null;
    prefix_text?: string | null;
    brand_asset?: string | null;
    brand_layout?: "wordmark" | "icon_text" | "vip_icon_text" | "content_text" | "asset_combo_a" | "asset_combo_b" | null;
    brand_text_size?: number | null;
    dashboard_glow_effect?: "none" | "soft" | "strong" | null;
    dashboard_bounce_effect?: boolean | null;
    background_fit?: "fill" | "fit";
    background_focus?: "top" | "center" | "bottom";
    countdown_badge?: {
        enabled: boolean;
        label: string;
        message?: string | null;
        duration_seconds: number;
        position?: "above" | "inside_bottom" | "below" | null;
    } | null;
}
type SectionSpacing = "tight" | "normal" | "relaxed";
interface LandingPageSettings {
    id: string;
    link_id: string;
    avatar_url: string | null;
    header_image_size?: "small" | "medium" | "large";
    header_image_height?: number | null;
    /** Optional short header video clip (MP4/WebM) that can play in the hero area. */
    header_video_url?: string | null;
    /** Poster thumbnail (WebP) for the header video (for instant load/LCP). */
    header_video_poster_url?: string | null;
    /** Where to focus the header video inside the hero area. */
    header_video_focus?: "top" | "center" | "bottom";
    display_name: string | null;
    bio: string | null;
    background_color: string;
    background_gradient: {
        start: string;
        end: string;
    };
    theme_mode: "light" | "dark";
    button_style: "gradient" | "outline" | "solid" | "flat";
    button_color: string;
    social_links: SocialLink[];
    cta_cards: CTACard[];
    gallery_images?: string[];
    layout_sections?: LayoutSectionKey[];
    section_spacing?: Partial<Record<LayoutSectionKey, SectionSpacing>> & Record<string, string | number | undefined>;
    verified_badge: boolean;
    verified_badge_style: "chip" | "solid";
    show_active_now?: boolean;
    show_location?: boolean;
    location_text?: string | null;
    show_response_time?: boolean;
    response_time_text?: string | null;
    show_follower_count: boolean;
    follower_count: number;
    show_domain_handle: boolean;
    profile_display_mode: "full" | "avatar" | "video" | "video_background";
    voice_note_url: string | null;
    auto_redirect_enabled?: boolean;
    auto_redirect_delay_seconds?: number;
    auto_redirect_cta_id?: string | null;
}
interface Link {
    id: string;
    title: string | null;
    description: string | null;
    destination_url: string | null;
    domain?: string | null;
    path?: string | null;
    link_type?: "whitehat" | "greyhat" | "blackhat" | "whitehat_v2" | "whitehat_v3" | "whitehat_v4" | "greyhat_v2" | "greyhat_v3" | null;
}

interface LandingPageViewerProps {
    pageFooter?: React.ReactNode;
    link: Link;
    settings: LandingPageSettings;
    onButtonClick?: () => void;
    /** Return true when the host handles navigation without leaving this page. */
    onNavigate?: (url: string) => boolean;
    browserHandoff?: "existing" | "in-app-only" | "none";
    onCtaActivate?: (url: string, proceed: (options?: {
        track?: boolean;
    }) => void) => boolean;
    isPreview?: boolean;
    isFreePlan?: boolean;
    visitorLocationLabel?: string | null;
}
declare function LandingPageViewer({ link, settings, onButtonClick, onNavigate, onCtaActivate, pageFooter, browserHandoff, isPreview, isFreePlan, visitorLocationLabel, }: LandingPageViewerProps): react_jsx_runtime.JSX.Element;

interface ModernAudioPlayerProps {
    src: string;
    theme?: 'light' | 'dark';
}
declare function ModernAudioPlayer({ src, theme }: ModernAudioPlayerProps): react_jsx_runtime.JSX.Element;

interface CTACardWithMechanismsProps {
    card: CTACard;
    onReveal: () => void;
    children?: React.ReactNode;
}
declare function CTACardWithMechanisms({ card, onReveal, children, }: CTACardWithMechanismsProps): react_jsx_runtime.JSX.Element;

interface AgeConfirmationModalProps {
    isOpen: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    /** When set, "I'm 18+" is rendered as a native <a target="_blank"> so in-app browsers may open in system browser */
    confirmHref?: string;
    confirmTargetBlank?: boolean;
    children: React.ReactNode;
}
declare function AgeConfirmationModal({ isOpen, onConfirm, onCancel, confirmHref, confirmTargetBlank, children, }: AgeConfirmationModalProps): react_jsx_runtime.JSX.Element;

/** Every Whitehat variant shares the same verified two-page creator journey. */
declare function creatorUsesTwoPageFlow(linkType: unknown): boolean;
type CreatorPageStage = "intro" | "join";
declare const WHITEHAT_V4_INTRO_BUTTON_LABEL = "Press and hold";
declare function creatorDisplayName(settings: any, link: any): string;
/** Retain repeated campaign parameters, without allowing the query to select a destination. */
declare function appendCreatorJourneySearch(target: string, search: string): string;
declare function creatorJourneySettings(settings: any, link: any, stage: CreatorPageStage, joinHref: string): any;

type TurnstileApi = {
    render: (node: HTMLElement, options: Record<string, unknown>) => string;
    remove: (id: string) => void;
};
declare global {
    interface Window {
        turnstile?: TurnstileApi;
    }
}
type CreatorPageFlowProps = {
    link: any;
    settings: any;
    creatorName?: string;
    stage?: CreatorPageStage;
    isPreview?: boolean;
    joinHref: string;
    privacyHref: string;
    privacyPolicyTemplate?: string | null;
    turnstileSiteKey?: string;
    twoPageEnabled?: boolean;
    verify?: (token: string, target: string) => Promise<void>;
    renderPage: (settings: any, activate: (url: string, proceed: (options?: {
        track?: boolean;
    }) => void) => boolean, footer: React.ReactNode) => React.ReactNode;
};
declare function CreatorPageFlow({ link, settings, creatorName: ownerName, stage, isPreview, joinHref, privacyHref, privacyPolicyTemplate, turnstileSiteKey, twoPageEnabled, verify, renderPage }: CreatorPageFlowProps): react_jsx_runtime.JSX.Element;

/** The same photo-card presentation is used by the public page and editor preview.
 * Navigation stays with the host renderer, including its existing tracked links.
 */
declare function CreatorJourneyLayout({ settings, pageFooter, nativeLinkSubtitle, renderAction, renderSocial, renderExtraSection }: {
    settings: any;
    pageFooter?: React.ReactNode;
    nativeLinkSubtitle?: boolean;
    renderAction: (card: any, className: string, descriptionId?: string) => React.ReactNode;
    renderSocial: (social: any, className: string, icon: React.ReactNode) => React.ReactNode;
    renderExtraSection?: (key: "voice_note" | "gallery") => React.ReactNode;
}): react_jsx_runtime.JSX.Element;

declare function CreatorNativeLink({ href, className, descriptionId, children }: {
    href: string;
    className?: string;
    descriptionId?: string;
    children: React.ReactNode;
}): react_jsx_runtime.JSX.Element;

declare const MAX_CREATOR_PRIVACY_POLICY_LENGTH = 20000;
/** Always resolve the current default at read time; do not copy it to every link. */
declare function defaultCreatorPrivacyTemplate(usesCloudflare?: boolean): string;
declare function creatorPrivacyPolicyText(template: string | null | undefined, creatorName: string, domain?: string, usesCloudflare?: boolean): string;
/** Plain text and safe links only; saved policy text never becomes raw HTML. */
declare function CreatorPrivacyPolicy({ creatorName, domain, usesCloudflare, template }: {
    creatorName: string;
    domain?: string;
    usesCloudflare?: boolean;
    template?: string | null;
}): react_jsx_runtime.JSX.Element;

export { AgeConfirmationModal, type AgeConfirmationModalProps, type CTACard, type CTACardStyle, CTACardWithMechanisms, CreatorJourneyLayout, CreatorNativeLink, CreatorPageFlow, type CreatorPageFlowProps, type CreatorPageStage, CreatorPrivacyPolicy, type LandingPageSettings, LandingPageViewer, type LayoutSectionKey, type Link, MAX_CREATOR_PRIVACY_POLICY_LENGTH, ModernAudioPlayer, type SectionSpacing, type SocialLink, WHITEHAT_V4_INTRO_BUTTON_LABEL, appendCreatorJourneySearch, creatorDisplayName, creatorJourneySettings, creatorPrivacyPolicyText, creatorUsesTwoPageFlow, defaultCreatorPrivacyTemplate };
