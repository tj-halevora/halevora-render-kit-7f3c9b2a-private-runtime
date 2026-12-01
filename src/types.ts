export interface SocialLink {
  id?: string;
  platform: string;
  url: string;
  icon: string;
}

export interface CTACardStyle {
  type: "solid" | "gradient" | "image" | "video";
  size?: "small" | "standard" | "large" | null;
  button_height?: number | null;
  background_color?: string | null;
  text_color?: string | null;
  background_gradient?: { start: string; end: string } | null;
  background_image?: string | null;
  background_video?: string | null;
  background_video_poster_url?: string | null;
  // Brand/logo
  logo_icon?: string | null;
  logo_name?: string | null;
  logo_color?: string | null;
  prefix_text?: string | null;
  brand_asset?: string | null;
  brand_layout?:
    | "wordmark"
    | "icon_text"
    | "vip_icon_text"
    | "content_text"
    | "asset_combo_a"
    | "asset_combo_b"
    | null;
  brand_text_size?: number | null;
  dashboard_glow_effect?: "none" | "soft" | "strong" | null;
  dashboard_bounce_effect?: boolean | null;
  // Video framing (for type === "video")
  background_fit?: "fill" | "fit"; // fill = cover, fit = contain
  background_focus?: "top" | "center" | "bottom";
  countdown_badge?: {
    enabled: boolean;
    label: string;
    message?: string | null;
    duration_seconds: number;
    position?: "above" | "inside_bottom" | "below" | null;
  } | null;
}

export interface CTACard {
  id: string;
  title: string;
  description?: string | null;
  url: string;
  order: number;
  open_in_new_tab?: boolean;
  style: CTACardStyle;
  require_18plus?: boolean;
  ctr_mechanisms?: any; // keep loose for now
}

// Layout + spacing types (match dashboard)
export type LayoutSectionKey =
  | "header"
  | "bio"
  | "social_block"
  | "voice_note"
  | "cta_block"
  | "gallery"
  | "branding";

  export interface CTACardStyle {
    type: "solid" | "gradient" | "image" | "video";
  
    // Button size / layout
    size?: "small" | "standard" | "large" | null;
    button_height?: number | null;
  
    background_color?: string | null;
    background_gradient?: { start: string; end: string } | null;
    background_image?: string | null;
    background_video?: string | null;
    background_video_poster_url?: string | null;
    // Brand/logo
    logo_icon?: string | null;
    logo_name?: string | null;
    logo_color?: string | null;
    prefix_text?: string | null;
    brand_asset?: string | null;
    brand_layout?:
      | "wordmark"
      | "icon_text"
      | "vip_icon_text"
      | "content_text"
      | "asset_combo_a"
      | "asset_combo_b"
      | null;
    brand_text_size?: number | null;
    dashboard_glow_effect?: "none" | "soft" | "strong" | null;
    dashboard_bounce_effect?: boolean | null;
    // Video framing (for type === "video")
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

export type SectionSpacing = "tight" | "normal" | "relaxed";

export interface LandingPageSettings {
  id: string;
  link_id: string;

  // Header media
  avatar_url: string | null;
  header_image_size?: "small" | "medium" | "large";
  header_image_height?: number | null;
   /** Optional short header video clip (MP4/WebM) that can play in the hero area. */
   header_video_url?: string | null;

   /** Poster thumbnail (WebP) for the header video (for instant load/LCP). */
   header_video_poster_url?: string | null;

   
 
   /** Where to focus the header video inside the hero area. */
   header_video_focus?: "top" | "center" | "bottom";

  // Profile content
  display_name: string | null;
  bio: string | null;

  // Theme
  background_color: string;
  background_gradient: { start: string; end: string };
  theme_mode: "light" | "dark";

  // Buttons
  button_style: "gradient" | "outline" | "solid" | "flat";
  button_color: string;

  // Social + CTAs
  social_links: SocialLink[];
  cta_cards: CTACard[];

  // Gallery images (optional; empty/undefined = no gallery)
  gallery_images?: string[];

  // Layout + spacing (optional)
  layout_sections?: LayoutSectionKey[];
  section_spacing?: Partial<Record<LayoutSectionKey, SectionSpacing>> &
    Record<string, string | number | undefined>;

  // Badges / meta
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

  // Layout mode: image hero, avatar only, or video header
  profile_display_mode: "full" | "avatar" | "video" | "video_background";

  // Optional voice note
  voice_note_url: string | null;

  // Auto-redirect behaviour (optional)
  auto_redirect_enabled?: boolean;
  auto_redirect_delay_seconds?: number;
  auto_redirect_cta_id?: string | null;
}

export interface Link {
  id: string;
  title: string | null;
  description: string | null;
  destination_url: string | null;
  domain?: string | null;
  path?: string | null;
  // Used by LandingPageViewer to customize behavior (e.g. Reddit handling)
  link_type?:
    | "whitehat"
    | "greyhat"
    | "blackhat"
    | "whitehat_v2"
    | "whitehat_v3"
    | "whitehat_v4"
    | "greyhat_v2"
    | "greyhat_v3"
    | null;
}
