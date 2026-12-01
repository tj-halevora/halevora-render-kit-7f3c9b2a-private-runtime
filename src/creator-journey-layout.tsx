"use client";

import React from "react";
import { Icon } from "@iconify/react";
import type { CreatorPageStage } from "./creator-page-flow-model";

/** The same photo-card presentation is used by the public page and editor preview.
 * Navigation stays with the host renderer, including its existing tracked links.
 */
export function CreatorJourneyLayout({ settings, pageFooter, nativeLinkSubtitle = false, renderAction, renderSocial, renderExtraSection }: {
  settings: any;
  pageFooter?: React.ReactNode;
  nativeLinkSubtitle?: boolean;
  renderAction: (card: any, className: string, content: React.ReactNode) => React.ReactNode;
  renderSocial: (social: any, className: string, icon: React.ReactNode) => React.ReactNode;
  renderExtraSection?: (key: "voice_note" | "gallery") => React.ReactNode;
}) {
  const stage: CreatorPageStage = settings.__creator_journey_stage;
  const sections = Array.isArray(settings.layout_sections) ? settings.layout_sections : ["header", "bio", "social_block", "voice_note", "cta_block", "gallery"];
  const enabled = (key: string) => sections.includes(key);
  const cards = enabled("cta_block") ? [...(settings.cta_cards || [])].sort((a: any, b: any) => (a.order || 0) - (b.order || 0)) : [];
  const usesVideoCover = ["video", "video_background"].includes(settings.profile_display_mode) ||
    (settings.profile_display_mode === "avatar" && settings.section_spacing?.__profile_video_background);
  const photo = usesVideoCover
    ? settings.header_video_poster_url || settings.avatar_url
    : settings.avatar_url || settings.header_video_poster_url;
  const socials = Array.isArray(settings.social_links) ? settings.social_links : [];
  const instagram = socials.find((social: any) => /instagram/i.test(`${social.platform || ""} ${social.url || ""}`));
  let handle = "";
  try {
    const url = new URL(instagram?.url || "");
    if (/^(www\.)?instagram\.com$/i.test(url.hostname)) {
      const name = url.pathname.split("/").filter(Boolean)[0];
      if (name && /^[\w.]+$/.test(name) && !["p", "reel", "reels", "stories", "explore"].includes(name)) handle = `@${name}`;
    }
  } catch {}
  return <div className="hvj-page" data-creator-layout="reference">
    <style>{`
      .hvj-page{min-height:100svh;display:flex;flex-direction:column;align-items:center;padding:16px 16px calc(32px + env(safe-area-inset-bottom));box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,"Inter","Segoe UI",Roboto,sans-serif;line-height:1.5;background:#0b0b0b;color:#f2f2f2}
      .hvj-photo{position:relative;width:100%;max-width:360px;aspect-ratio:4/5;border-radius:18px;overflow:hidden;background:#161616}
      .hvj-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
      .hvj-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.78) 100%)}
      .hvj-identity{position:absolute;left:0;right:0;bottom:0;padding:0 18px 20px;text-align:center}
      .hvj-name{font-size:24px;font-weight:700;margin:0;display:inline-flex;align-items:center;gap:6px;letter-spacing:-.01em;line-height:1.5;color:#f2f2f2}
      .hvj-handle{font-size:13px;color:rgba(255,255,255,.72);margin:4px 0 0;line-height:1.5}
      .hvj-tag{font-size:13px;color:rgba(255,255,255,.8);margin:8px 0 0;line-height:1.5}
      .hvj-button{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;padding:12px 22px;border-radius:999px;background:#fff;color:#0b0b0b;font-weight:600;font-size:15px;line-height:1.5;text-decoration:none;border:0;cursor:pointer;width:100%;max-width:360px}
      .hvj-button-copy{display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center;font-weight:700}
      .hvj-button-subtitle{font-size:13px;font-weight:400}
      .hvj-button:focus-visible,.hvj-social:focus-visible{outline:2px solid #fff;outline-offset:4px}
      .hvj-socials{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-top:18px}
      .hvj-social{display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:999px;background:#1a1a1a;border:1px solid #2a2a2a;color:#fff;text-decoration:none}
      .hvj-extra{width:100%;max-width:360px;overflow:hidden}.hvj-sub{width:100%;max-width:360px;text-align:center;font-size:13px;line-height:1.5;color:rgba(255,255,255,.72);margin:14px 0 0}
      .hvj-footer{margin-top:26px;display:flex;flex-direction:column;align-items:center;gap:10px;font-size:12px;line-height:1.5;color:rgba(255,255,255,.6);text-align:center}
      .hvj-footer a{color:rgba(255,255,255,.75);text-decoration:none}.hvj-footer p{margin:0}
    `}</style>
    <div className="hvj-photo">
      {photo && <img src={photo} alt={enabled("header") ? settings.display_name || "Creator" : "Creator photo"} loading="eager" decoding="async" style={{ objectPosition: settings.header_video_focus || "center" }} />}
      <div className="hvj-shade" />
      <div className="hvj-identity">
        {enabled("header") && <><h1 className="hvj-name">{settings.display_name}{stage === "join" && settings.verified_badge && <svg aria-label="Verified" role="img" width="18" height="18" viewBox="0 0 24 24"><path fill="#1d9bf0" d="m12 1 2.9 2.1 3.6.2 1.3 3.4 2.8 2.3-.9 3.5.9 3.5-2.8 2.3-1.3 3.4-3.6.2L12 23l-2.9-2.1-3.6-.2-1.3-3.4L1.4 15l.9-3.5-.9-3.5 2.8-2.3 1.3-3.4 3.6-.2Z"/><path fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="m7 12 3 3 7-7"/></svg>}</h1>
        {handle && settings.section_spacing?.__creator_show_handle === true && <p className="hvj-handle">{handle}</p>}</>}
        {stage === "intro" && enabled("bio") && settings.bio && <p className="hvj-tag">{settings.bio}</p>}
      </div>
    </div>
    {stage === "join" && enabled("bio") && settings.__creator_join_description && <p className="hvj-sub">{settings.__creator_join_description}</p>}
    {cards.map((card: any) => <React.Fragment key={card.id}>
      {renderAction(card, "hvj-button", nativeLinkSubtitle
        ? <span className="hvj-button-copy"><span>{card.title}</span><span className="hvj-button-subtitle">to open in your browser</span></span>
        : card.title)}
    </React.Fragment>)}
    {stage === "intro" && enabled("social_block") && socials.length > 0 && <nav className="hvj-socials" aria-label="Socials">{socials.map((social: any, index: number) => {
      const platform = String(social.platform || "").toLowerCase();
      const icon = /instagram/.test(platform) ? "mdi:instagram" : /snapchat/.test(platform) ? "ri:snapchat-fill" : /tiktok/.test(platform) ? "ic:baseline-tiktok" : social.icon || "mdi:link";
      return <React.Fragment key={social.id || index}>{renderSocial(social, "hvj-social", <Icon icon={icon} width={22} height={22} />)}</React.Fragment>;
    })}</nav>}
    {stage === "intro" && enabled("social_block") && settings.show_follower_count && Number(settings.follower_count) > 0 && <p className="hvj-sub" data-creator-section="followers">{Number(settings.follower_count).toLocaleString()} followers</p>}
    {(["voice_note", "gallery"] as const).map(key => {
      const content = enabled(key) && renderExtraSection ? renderExtraSection(key) : null;
      return content ? <div key={key} className="hvj-extra" data-creator-section={key}>{content}</div> : null;
    })}
    {pageFooter}
  </div>;
}
