"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AgeConfirmationModal: () => AgeConfirmationModal,
  CTACardWithMechanisms: () => CTACardWithMechanisms,
  CreatorJourneyLayout: () => CreatorJourneyLayout,
  CreatorNativeLink: () => CreatorNativeLink,
  CreatorPageFlow: () => CreatorPageFlow,
  CreatorPrivacyPolicy: () => CreatorPrivacyPolicy,
  LandingPageViewer: () => LandingPageViewer,
  MAX_CREATOR_PRIVACY_POLICY_LENGTH: () => MAX_CREATOR_PRIVACY_POLICY_LENGTH,
  ModernAudioPlayer: () => ModernAudioPlayer,
  WHITEHAT_V4_INTRO_BUTTON_LABEL: () => WHITEHAT_V4_INTRO_BUTTON_LABEL,
  appendCreatorJourneySearch: () => appendCreatorJourneySearch,
  creatorDisplayName: () => creatorDisplayName,
  creatorJourneySettings: () => creatorJourneySettings,
  creatorPrivacyPolicyText: () => creatorPrivacyPolicyText,
  creatorUsesTwoPageFlow: () => creatorUsesTwoPageFlow,
  defaultCreatorPrivacyTemplate: () => defaultCreatorPrivacyTemplate
});
module.exports = __toCommonJS(index_exports);

// src/creator-page-flow-model.ts
function creatorUsesTwoPageFlow(linkType) {
  return linkType === "whitehat" || linkType === "whitehat_v2" || linkType === "whitehat_v3" || linkType === "whitehat_v4";
}
var WHITEHAT_V4_INTRO_BUTTON_LABEL = "Press and hold";
function creatorDisplayName(settings, link) {
  for (const value of [settings == null ? void 0 : settings.display_name, link == null ? void 0 : link.creator_name, link == null ? void 0 : link.title, link == null ? void 0 : link.domain]) {
    if (typeof value === "string" && value.trim()) return value.trim().slice(0, 160);
  }
  return "Creator";
}
function appendCreatorJourneySearch(target, search) {
  const url = new URL(target, "https://creator.invalid");
  const existingKeys = new Set(url.searchParams.keys());
  new URLSearchParams(search).forEach((value, key) => {
    if (!existingKeys.has(key)) url.searchParams.append(key, value);
  });
  return target.startsWith("/") ? `${url.pathname}${url.search}${url.hash}` : url.toString();
}
function creatorJourneySettings(settings, link, stage, joinHref) {
  var _a;
  const source = settings != null ? settings : {};
  const spacing = source.section_spacing || {};
  const text = (key, fallback2, max, allowEmpty = false) => {
    const value = spacing[key];
    if (typeof value !== "string") return fallback2;
    const clean = value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
    return clean || (allowEmpty ? "" : fallback2);
  };
  const introText = text("__creator_intro_button_text", (link == null ? void 0 : link.link_type) === "whitehat_v4" ? WHITEHAT_V4_INTRO_BUTTON_LABEL : "more of me", 80);
  const joinText = text("__creator_join_button_text", "chat with me", 80);
  const individualJoinLabels = (link == null ? void 0 : link.link_type) === "whitehat_v3" && spacing.__creator_join_use_individual_labels === true;
  const joinLabel = (title) => {
    if (!individualJoinLabels || typeof title !== "string") return joinText;
    return title.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 80) || joinText;
  };
  const joinDescription = text("__creator_join_description", "More of my content. Tap below to chat with me.", 240, true);
  const cards = Array.isArray(source.cta_cards) ? source.cta_cards : [];
  const fallback = { id: "default", title: "Chat with me", url: (link == null ? void 0 : link.destination_url) || "", order: 0, style: { type: "solid", background_color: "#ffffff", text_color: "#08080a" } };
  const introCard = { ...fallback, id: ((_a = cards[0]) == null ? void 0 : _a.id) || "default", title: introText, url: joinHref };
  return {
    background_color: "#08080a",
    background_gradient: { start: "#08080a", end: "#08080a" },
    theme_mode: "dark",
    button_style: "solid",
    button_color: "#ffffff",
    profile_display_mode: "full",
    social_links: [],
    verified_badge: false,
    verified_badge_style: "solid",
    show_follower_count: false,
    show_domain_handle: false,
    ...source,
    display_name: creatorDisplayName(source, link),
    __creator_journey_stage: stage,
    __creator_join_description: joinDescription,
    // The visitor explicitly chooses each step; a stored timer cannot skip the age gate.
    auto_redirect_enabled: false,
    layout_sections: Array.isArray(source.layout_sections) ? [...source.layout_sections] : ["header", "bio", "social_block", "voice_note", "cta_block", "gallery"],
    cta_cards: stage === "intro" ? [introCard] : (cards.length ? cards : [fallback]).map((card) => ({ ...card, require_18plus: false })),
    ...stage === "join" ? {
      // Only the presentation changes; every saved tracked capability survives.
      cta_cards: (cards.length ? cards : [fallback]).map((card) => ({
        ...card,
        title: cards.length ? joinLabel(card.title) : joinText,
        description: null,
        style: { ...fallback.style },
        ctr_mechanisms: null,
        require_18plus: false
      }))
    } : {}
  };
}

// src/creator-journey-layout.tsx
var import_react = __toESM(require("react"));
var import_react2 = require("@iconify/react");
var import_jsx_runtime = require("react/jsx-runtime");
function CreatorJourneyLayout({ settings, pageFooter, nativeLinkSubtitle = false, renderAction, renderSocial, renderExtraSection }) {
  var _a, _b;
  const stage = settings.__creator_journey_stage;
  const actionDescriptionId = import_react.default.useId();
  const sections = Array.isArray(settings.layout_sections) ? settings.layout_sections : ["header", "bio", "social_block", "voice_note", "cta_block", "gallery"];
  const enabled = (key) => sections.includes(key);
  const cards = enabled("cta_block") ? [...settings.cta_cards || []].sort((a, b) => (a.order || 0) - (b.order || 0)) : [];
  const usesVideoCover = ["video", "video_background"].includes(settings.profile_display_mode) || settings.profile_display_mode === "avatar" && ((_a = settings.section_spacing) == null ? void 0 : _a.__profile_video_background);
  const photo = usesVideoCover ? settings.header_video_poster_url || settings.avatar_url : settings.avatar_url || settings.header_video_poster_url;
  const socials = Array.isArray(settings.social_links) ? settings.social_links : [];
  const instagram = socials.find((social) => /instagram/i.test(`${social.platform || ""} ${social.url || ""}`));
  let handle = "";
  try {
    const url = new URL((instagram == null ? void 0 : instagram.url) || "");
    if (/^(www\.)?instagram\.com$/i.test(url.hostname)) {
      const name = url.pathname.split("/").filter(Boolean)[0];
      if (name && /^[\w.]+$/.test(name) && !["p", "reel", "reels", "stories", "explore"].includes(name)) handle = `@${name}`;
    }
  } catch {
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hvj-page", "data-creator-layout": "reference", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
      .hvj-page{min-height:100svh;display:flex;flex-direction:column;align-items:center;padding:16px 16px calc(32px + env(safe-area-inset-bottom));box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,"Inter","Segoe UI",Roboto,sans-serif;line-height:1.5;background:#0b0b0b;color:#f2f2f2}
      .hvj-photo{position:relative;width:100%;max-width:360px;aspect-ratio:4/5;border-radius:18px;overflow:hidden;background:#161616}
      .hvj-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
      .hvj-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.78) 100%)}
      .hvj-identity{position:absolute;left:0;right:0;bottom:0;padding:0 18px 20px;text-align:center}
      .hvj-name{font-size:24px;font-weight:700;margin:0;display:inline-flex;align-items:center;gap:6px;letter-spacing:-.01em;line-height:1.5;color:#f2f2f2}
      .hvj-handle{font-size:13px;color:rgba(255,255,255,.72);margin:4px 0 0;line-height:1.5}
      .hvj-tag{font-size:13px;color:rgba(255,255,255,.8);margin:8px 0 0;line-height:1.5}
      .hvj-button{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;padding:12px 22px;border-radius:999px;background:#fff;color:#0b0b0b;font-weight:600;font-size:15px;line-height:1.5;text-decoration:none;border:0;cursor:pointer;width:100%;max-width:360px}
      .hvj-button-subtitle{margin:6px 0 0;text-align:center;font-size:13px;color:rgba(255,255,255,.72)}
      .hvj-button:focus-visible,.hvj-social:focus-visible{outline:2px solid #fff;outline-offset:4px}
      .hvj-socials{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-top:18px}
      .hvj-social{display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:999px;background:#1a1a1a;border:1px solid #2a2a2a;color:#fff;text-decoration:none}
      .hvj-extra{width:100%;max-width:360px;overflow:hidden}.hvj-sub{width:100%;max-width:360px;text-align:center;font-size:13px;line-height:1.5;color:rgba(255,255,255,.72);margin:14px 0 0}
      .hvj-footer{margin-top:26px;display:flex;flex-direction:column;align-items:center;gap:10px;font-size:12px;line-height:1.5;color:rgba(255,255,255,.6);text-align:center}
      .hvj-footer a{color:rgba(255,255,255,.75);text-decoration:none}.hvj-footer p{margin:0}
    ` }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hvj-photo", children: [
      photo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: photo, alt: enabled("header") ? settings.display_name || "Creator" : "Creator photo", loading: "eager", decoding: "async", style: { objectPosition: settings.header_video_focus || "center" } }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hvj-shade" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "hvj-identity", children: [
        enabled("header") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { className: "hvj-name", children: [
            settings.display_name,
            stage === "join" && settings.verified_badge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { "aria-label": "Verified", role: "img", width: "18", height: "18", viewBox: "0 0 24 24", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { fill: "#1d9bf0", d: "m12 1 2.9 2.1 3.6.2 1.3 3.4 2.8 2.3-.9 3.5.9 3.5-2.8 2.3-1.3 3.4-3.6.2L12 23l-2.9-2.1-3.6-.2-1.3-3.4L1.4 15l.9-3.5-.9-3.5 2.8-2.3 1.3-3.4 3.6-.2Z" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { fill: "none", stroke: "#fff", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", d: "m7 12 3 3 7-7" })
            ] })
          ] }),
          handle && ((_b = settings.section_spacing) == null ? void 0 : _b.__creator_show_handle) === true && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "hvj-handle", children: handle })
        ] }),
        stage === "intro" && enabled("bio") && settings.bio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "hvj-tag", children: settings.bio })
      ] })
    ] }),
    stage === "join" && enabled("bio") && settings.__creator_join_description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "hvj-sub", children: settings.__creator_join_description }),
    cards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.default.Fragment, { children: renderAction(card, "hvj-button", nativeLinkSubtitle ? actionDescriptionId : void 0) }, card.id)),
    nativeLinkSubtitle && cards.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "hvj-button-subtitle", id: actionDescriptionId, children: "to open in your browser" }),
    stage === "intro" && enabled("social_block") && socials.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "hvj-socials", "aria-label": "Socials", children: socials.map((social, index) => {
      const platform = String(social.platform || "").toLowerCase();
      const icon = /instagram/.test(platform) ? "mdi:instagram" : /snapchat/.test(platform) ? "ri:snapchat-fill" : /tiktok/.test(platform) ? "ic:baseline-tiktok" : social.icon || "mdi:link";
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.default.Fragment, { children: renderSocial(social, "hvj-social", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react2.Icon, { icon, width: 22, height: 22 })) }, social.id || index);
    }) }),
    stage === "intro" && enabled("social_block") && settings.show_follower_count && Number(settings.follower_count) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "hvj-sub", "data-creator-section": "followers", children: [
      Number(settings.follower_count).toLocaleString(),
      " followers"
    ] }),
    ["voice_note", "gallery"].map((key) => {
      const content = enabled(key) && renderExtraSection ? renderExtraSection(key) : null;
      return content ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hvj-extra", "data-creator-section": key, children: content }, key) : null;
    }),
    pageFooter
  ] });
}

// src/creator-native-link.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function CreatorNativeLink({ href, className, descriptionId, children }) {
  const preventActivation = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    "a",
    {
      href,
      className,
      "data-creator-native-link": "",
      "aria-describedby": descriptionId,
      onClick: preventActivation,
      onAuxClick: preventActivation,
      style: { WebkitTouchCallout: "default" },
      children
    }
  );
}

// src/landing-page-viewer.tsx
var import_react23 = __toESM(require("react"));
var import_react24 = require("@heroui/react");
var import_react25 = require("@heroui/react");
var import_react26 = require("@heroui/react");
var import_react27 = require("@heroui/react");
var import_react28 = require("@iconify/react");
var import_framer_motion10 = require("framer-motion");

// src/modern-audio-player.tsx
var import_react3 = require("react");
var import_react4 = require("@iconify/react");
var import_framer_motion = require("framer-motion");
var import_wavesurfer = __toESM(require("wavesurfer.js"));
var import_jsx_runtime3 = require("react/jsx-runtime");
function ModernAudioPlayer({ src, theme = "dark" }) {
  const [isPlaying, setIsPlaying] = (0, import_react3.useState)(false);
  const [isLoading, setIsLoading] = (0, import_react3.useState)(true);
  const [duration, setDuration] = (0, import_react3.useState)(0);
  const [currentTime, setCurrentTime] = (0, import_react3.useState)(0);
  const waveformRef = (0, import_react3.useRef)(null);
  const wavesurferRef = (0, import_react3.useRef)(null);
  const isDestroyedRef = (0, import_react3.useRef)(false);
  const isLightMode = theme === "light";
  const brandAccent = "#5EC8D6";
  (0, import_react3.useEffect)(() => {
    if (!waveformRef.current) return;
    isDestroyedRef.current = false;
    const wavesurfer = import_wavesurfer.default.create({
      container: waveformRef.current,
      waveColor: isLightMode ? "rgba(94, 200, 214, 0.18)" : "rgba(94, 200, 214, 0.28)",
      progressColor: brandAccent,
      cursorColor: "transparent",
      barWidth: 2,
      barGap: 2,
      barRadius: 2,
      height: 32,
      normalize: true,
      backend: "WebAudio"
    });
    wavesurferRef.current = wavesurfer;
    wavesurfer.load(src);
    wavesurfer.on("ready", () => {
      if (!isDestroyedRef.current) {
        setIsLoading(false);
        setDuration(wavesurfer.getDuration());
      }
    });
    wavesurfer.on("audioprocess", () => {
      if (!isDestroyedRef.current) {
        setCurrentTime(wavesurfer.getCurrentTime());
      }
    });
    wavesurfer.on("finish", () => {
      if (!isDestroyedRef.current) {
        setIsPlaying(false);
      }
    });
    wavesurfer.on("error", () => {
      if (!isDestroyedRef.current) {
        setIsLoading(false);
      }
    });
    return () => {
      isDestroyedRef.current = true;
      if (wavesurfer) {
        wavesurfer.unAll();
        setTimeout(() => {
          try {
            wavesurfer.destroy();
          } catch (e) {
          }
        }, 0);
      }
    };
  }, [src, isLightMode]);
  const togglePlay = () => {
    if (!wavesurferRef.current) return;
    if (isPlaying) {
      wavesurferRef.current.pause();
    } else {
      wavesurferRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };
  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "div",
    {
      className: "flex items-center gap-3 p-3 rounded-2xl backdrop-blur-sm",
      style: {
        backgroundColor: isLightMode ? "#f1f5f9" : "rgba(255, 255, 255, 0.05)"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          import_framer_motion.motion.button,
          {
            whileTap: { scale: 0.95 },
            onClick: togglePlay,
            disabled: isLoading,
            className: "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
            style: {
              backgroundColor: brandAccent,
              boxShadow: "0 10px 24px rgba(94, 200, 214, 0.22)"
            },
            children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              import_react4.Icon,
              {
                icon: isPlaying ? "solar:pause-bold" : "solar:play-bold",
                width: 20,
                className: "text-white",
                style: { marginLeft: isPlaying ? 0 : 2 }
              }
            )
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex-1 flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "div",
            {
              ref: waveformRef,
              className: "flex-1 cursor-pointer",
              style: { minHeight: "32px" }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "span",
            {
              className: "text-xs font-medium tabular-nums min-w-[35px]",
              style: { color: isLightMode ? "#64748b" : "#94a3b8" },
              children: formatTime(isPlaying ? currentTime : duration)
            }
          )
        ] })
      ]
    }
  );
}

// src/ctr-mechanisms/cta-card-with-mechanisms.tsx
var import_react20 = require("react");
var import_react21 = require("@heroui/react");
var import_react22 = require("@iconify/react");

// src/ctr-mechanisms/click-to-reveal.tsx
var import_react5 = require("react");
var import_react6 = require("@heroui/react");
var import_react7 = require("@heroui/react");
var import_framer_motion2 = require("framer-motion");
var import_react8 = require("@iconify/react");
var import_jsx_runtime4 = require("react/jsx-runtime");
function ClickToReveal({
  clicksRequired,
  buttonText,
  onReveal,
  children
}) {
  const [clickCount, setClickCount] = (0, import_react5.useState)(0);
  const [isRevealed, setIsRevealed] = (0, import_react5.useState)(false);
  const handleClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount >= clicksRequired) {
      setIsRevealed(true);
      onReveal();
    }
  };
  const progress = clickCount / clicksRequired * 100;
  if (isRevealed) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "relative overflow-hidden rounded-xl", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "absolute inset-0 bg-black/10 z-[5] flex flex-col items-center justify-center px-4 py-4 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      import_framer_motion2.motion.div,
      {
        animate: clickCount > 0 ? { scale: [1, 1.1, 1] } : {},
        transition: { duration: 0.3 },
        className: "text-center space-y-2",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            import_react8.Icon,
            {
              icon: "solar:click-bold-duotone",
              width: 40,
              className: "text-white mx-auto drop-shadow-lg"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "text-white font-semibold text-base drop-shadow-md", children: buttonText }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "text-white/80 text-xs drop-shadow-sm", children: [
              clicksRequired - clickCount,
              " more ",
              clicksRequired - clickCount === 1 ? "tap" : "taps",
              " to unlock"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
            import_react6.Button,
            {
              size: "md",
              onPress: handleClick,
              className: "font-bold shadow-lg bg-[#5EC8D6] hover:bg-[#4FB6C4] text-[#08080A]",
              children: [
                "Tap to Unlock (",
                clickCount,
                "/",
                clicksRequired,
                ")"
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            import_react7.Progress,
            {
              value: progress,
              className: "max-w-[200px]",
              color: "primary",
              classNames: {
                indicator: "bg-[#5EC8D6]"
              },
              size: "sm"
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "opacity-30 pointer-events-none", children })
  ] });
}

// src/ctr-mechanisms/countdown-reveal.tsx
var import_react9 = require("react");
var import_framer_motion3 = require("framer-motion");
var import_react10 = require("@iconify/react");
var import_jsx_runtime5 = require("react/jsx-runtime");
function CountdownReveal({
  durationSeconds,
  message,
  onReveal,
  children
}) {
  const [secondsLeft, setSecondsLeft] = (0, import_react9.useState)(durationSeconds);
  const [isRevealed, setIsRevealed] = (0, import_react9.useState)(false);
  (0, import_react9.useEffect)(() => {
    if (secondsLeft <= 0) {
      setIsRevealed(true);
      onReveal();
      return;
    }
    const timer = setTimeout(() => {
      setSecondsLeft(secondsLeft - 1);
    }, 1e3);
    return () => clearTimeout(timer);
  }, [secondsLeft]);
  if (isRevealed) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_jsx_runtime5.Fragment, { children });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "relative overflow-hidden rounded-xl", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "absolute inset-0  bg-black/10 z-[5] flex flex-col items-center justify-center px-4 py-3 rounded-xl", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      import_framer_motion3.motion.div,
      {
        animate: { scale: [1, 1.05, 1] },
        transition: { duration: 1, repeat: Infinity },
        className: "text-center space-y-1.5",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            import_react10.Icon,
            {
              icon: "solar:clock-circle-bold-duotone",
              width: 36,
              className: "text-white mx-auto drop-shadow-lg"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "space-y-0.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-white font-semibold text-sm drop-shadow-md", children: message }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              import_framer_motion3.motion.div,
              {
                initial: { scale: 1.2, opacity: 0 },
                animate: { scale: 1, opacity: 1 },
                className: "text-3xl font-bold text-white drop-shadow-lg",
                children: secondsLeft
              },
              secondsLeft
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "text-white/80 text-xs drop-shadow-sm", children: "seconds remaining..." })
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "opacity-30 pointer-events-none", children })
  ] });
}

// src/ctr-mechanisms/scarcity-badge.tsx
var import_react11 = require("@heroui/react");
var import_react12 = require("@iconify/react");
var import_framer_motion4 = require("framer-motion");
var import_jsx_runtime6 = require("react/jsx-runtime");
function ScarcityBadge({
  type,
  count,
  total,
  message
}) {
  const isSlots = type === "slots";
  const getDisplayMessage = () => {
    if (message) {
      return message.replace("{current}", String(count)).replace("{total}", String(total || 0));
    }
    return isSlots ? `Only ${count}/${total} left!` : `${count} watching now`;
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_jsx_runtime6.Fragment, { children: isSlots ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    import_framer_motion4.motion.div,
    {
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 },
      className: "absolute top-2 left-2 z-[10]",
      children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        import_react11.Chip,
        {
          size: "sm",
          variant: "flat",
          classNames: {
            base: "bg-black/70 text-white border border-white/15 shadow-[0_8px_22px_rgba(0,0,0,0.35)] backdrop-blur-md",
            content: "font-semibold"
          },
          startContent: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_react12.Icon, { icon: "solar:fire-bold", width: 14 }),
          children: getDisplayMessage()
        }
      )
    }
  ) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    import_framer_motion4.motion.div,
    {
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 },
      className: "absolute top-2 right-2 z-[10]",
      children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        import_react11.Chip,
        {
          variant: "flat",
          size: "sm",
          classNames: {
            base: "bg-black/70 text-white border border-white/15 shadow-[0_8px_22px_rgba(0,0,0,0.35)] backdrop-blur-md",
            content: "font-semibold"
          },
          startContent: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "flex items-center", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            import_framer_motion4.motion.span,
            {
              animate: { opacity: [1, 0.3, 1] },
              transition: { duration: 2, repeat: Infinity },
              className: "inline-block w-2 h-2 rounded-full bg-white mr-1"
            }
          ) }),
          children: getDisplayMessage()
        }
      )
    }
  ) });
}

// src/ctr-mechanisms/blur-overlay.tsx
var import_react13 = require("react");
var import_react14 = require("@heroui/react");
var import_framer_motion5 = require("framer-motion");
var import_react15 = require("@iconify/react");
var import_jsx_runtime7 = require("react/jsx-runtime");
function BlurOverlay({
  blurAmount,
  teaserText,
  onReveal,
  children
}) {
  const [isRevealed, setIsRevealed] = (0, import_react13.useState)(false);
  const handleReveal = () => {
    setIsRevealed(true);
    onReveal();
  };
  if (isRevealed) {
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_jsx_runtime7.Fragment, { children });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "relative overflow-hidden rounded-xl", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      "div",
      {
        style: { filter: `blur(${blurAmount}px)` },
        className: "pointer-events-none select-none",
        "aria-hidden": "true",
        children
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      "div",
      {
        className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-[5] flex flex-col items-center justify-center px-4 py-3 rounded-xl cursor-default",
        onClick: (e) => e.stopPropagation(),
        onPointerDown: (e) => e.stopPropagation(),
        onPointerUp: (e) => e.stopPropagation(),
        onTouchStart: (e) => e.stopPropagation(),
        onTouchEnd: (e) => e.stopPropagation(),
        children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          import_framer_motion5.motion.div,
          {
            initial: { y: 20, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            className: "text-center space-y-1.5",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                import_react15.Icon,
                {
                  icon: "solar:eye-bold-duotone",
                  width: 36,
                  className: "text-white mx-auto drop-shadow-lg"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-0.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "text-white font-semibold text-sm drop-shadow-md", children: teaserText }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "text-white/80 text-xs drop-shadow-sm", children: "Click below to reveal" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                import_react14.Button,
                {
                  size: "sm",
                  onPress: handleReveal,
                  className: "font-bold shadow-lg bg-[#5EC8D6] hover:bg-[#4FB6C4] text-[#08080A]",
                  startContent: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_react15.Icon, { icon: "solar:eye-linear", width: 16 }),
                  children: "Reveal Now"
                }
              )
            ]
          }
        )
      }
    )
  ] });
}

// src/ctr-mechanisms/progress-bar-reveal.tsx
var import_react16 = require("react");
var import_react17 = require("@heroui/react");
var import_framer_motion6 = require("framer-motion");
var import_react18 = require("@iconify/react");
var import_jsx_runtime8 = require("react/jsx-runtime");
function ProgressBarReveal({
  durationSeconds,
  message,
  onReveal,
  children
}) {
  const [progress, setProgress] = (0, import_react16.useState)(0);
  const [isRevealed, setIsRevealed] = (0, import_react16.useState)(false);
  (0, import_react16.useEffect)(() => {
    const interval = 50;
    const totalSteps = durationSeconds * 1e3 / interval;
    const incrementPerStep = 100 / totalSteps;
    let currentProgress = 0;
    const timer = setInterval(() => {
      currentProgress += incrementPerStep;
      if (currentProgress >= 100) {
        setProgress(100);
        clearInterval(timer);
        setTimeout(() => {
          setIsRevealed(true);
          onReveal();
        }, 300);
      } else {
        setProgress(currentProgress);
      }
    }, interval);
    return () => clearInterval(timer);
  }, [durationSeconds]);
  if (isRevealed) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_jsx_runtime8.Fragment, { children });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "relative overflow-hidden rounded-xl", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "absolute rounded-xl inset-0 backdrop-blur-sm bg-black/40 z-[5] flex items-center justify-center px-3 py-3", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(import_framer_motion6.motion.div, { className: "text-center space-y-1 w-full max-w-[210px] mx-auto", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        import_react18.Icon,
        {
          icon: "solar:hourglass-bold-duotone",
          width: 32,
          className: "text-white mx-auto drop-shadow-lg"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "space-y-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "text-white font-semibold text-sm drop-shadow-md", children: message }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          import_react17.Progress,
          {
            value: progress,
            className: "w-[150px] mx-auto",
            color: "primary",
            classNames: {
              indicator: "bg-[#5EC8D6]"
            },
            size: "sm"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "text-white/80 text-[11px] drop-shadow-sm", children: [
          Math.round(progress),
          "% loaded..."
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "opacity-30 pointer-events-none", children })
  ] });
}

// src/ctr-mechanisms/confetti-effect.tsx
var import_react19 = require("react");
var import_framer_motion7 = require("framer-motion");
var import_jsx_runtime9 = require("react/jsx-runtime");
function ConfettiEffect({ trigger, duration = 3e3 }) {
  const [particles, setParticles] = (0, import_react19.useState)([]);
  (0, import_react19.useEffect)(() => {
    if (!trigger) return;
    const colors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8", "#F7DC6F"];
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setParticles(newParticles);
    const timer = setTimeout(() => {
      setParticles([]);
    }, duration);
    return () => clearTimeout(timer);
  }, [trigger, duration]);
  if (particles.length === 0) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "fixed inset-0 pointer-events-none z-50 overflow-hidden", children: particles.map((particle) => /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    import_framer_motion7.motion.div,
    {
      initial: {
        top: -20,
        left: `${particle.x}%`,
        opacity: 1,
        scale: 1
      },
      animate: {
        top: "110%",
        opacity: 0,
        scale: 0,
        rotate: Math.random() * 720 - 360
      },
      transition: {
        duration: 2 + Math.random() * 2,
        ease: "easeOut"
      },
      className: "absolute w-3 h-3 rounded-full",
      style: { backgroundColor: particle.color }
    },
    particle.id
  )) });
}

// src/ctr-mechanisms/cta-card-with-mechanisms.tsx
var import_framer_motion8 = require("framer-motion");
var import_jsx_runtime10 = require("react/jsx-runtime");
function CTACardWithMechanisms({
  card,
  onReveal,
  children
}) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
  const [isRevealed, setIsRevealed] = (0, import_react20.useState)(false);
  const [showConfetti, setShowConfetti] = (0, import_react20.useState)(false);
  const mechanisms = card.ctr_mechanisms;
  const handleReveal = () => {
    var _a2;
    if ((_a2 = mechanisms == null ? void 0 : mechanisms.visual_effects) == null ? void 0 : _a2.confetti_on_reveal) {
      setShowConfetti(true);
    }
    setIsRevealed(true);
    onReveal();
  };
  let content = children;
  if (((_a = mechanisms == null ? void 0 : mechanisms.visual_effects) == null ? void 0 : _a.pulse_animation) || ((_b = mechanisms == null ? void 0 : mechanisms.visual_effects) == null ? void 0 : _b.glow_effect)) {
    const className = `
      ${mechanisms.visual_effects.pulse_animation ? "animate-pulse" : ""}
      ${mechanisms.visual_effects.glow_effect ? "shadow-lg shadow-[rgba(94,200,214,0.38)]" : ""}
    `.trim();
    content = /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      import_framer_motion8.motion.div,
      {
        animate: mechanisms.visual_effects.pulse_animation ? { scale: [1, 1.02, 1] } : {},
        transition: { duration: 2, repeat: Infinity },
        className,
        children: content
      }
    );
  }
  if (((_c = mechanisms == null ? void 0 : mechanisms.click_to_reveal) == null ? void 0 : _c.enabled) && !isRevealed) {
    content = /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      ClickToReveal,
      {
        clicksRequired: mechanisms.click_to_reveal.clicks_required,
        buttonText: mechanisms.click_to_reveal.button_text,
        onReveal: handleReveal,
        children: content
      }
    );
  } else if (((_d = mechanisms == null ? void 0 : mechanisms.progress_bar) == null ? void 0 : _d.enabled) && !isRevealed) {
    content = /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      ProgressBarReveal,
      {
        durationSeconds: mechanisms.progress_bar.duration_seconds,
        message: mechanisms.progress_bar.message,
        onReveal: handleReveal,
        children: content
      }
    );
  } else if (((_e = mechanisms == null ? void 0 : mechanisms.countdown_timer) == null ? void 0 : _e.enabled) && !isRevealed) {
    content = /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      CountdownReveal,
      {
        durationSeconds: mechanisms.countdown_timer.duration_seconds,
        message: mechanisms.countdown_timer.message,
        onReveal: handleReveal,
        children: content
      }
    );
  } else if (((_f = mechanisms == null ? void 0 : mechanisms.blur_preview) == null ? void 0 : _f.enabled) && !isRevealed) {
    content = /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      BlurOverlay,
      {
        blurAmount: mechanisms.blur_preview.blur_amount,
        teaserText: mechanisms.blur_preview.teaser_text,
        onReveal: handleReveal,
        children: content
      }
    );
  }
  const blockingActive = !isRevealed && (((_g = mechanisms == null ? void 0 : mechanisms.click_to_reveal) == null ? void 0 : _g.enabled) || ((_h = mechanisms == null ? void 0 : mechanisms.progress_bar) == null ? void 0 : _h.enabled) || ((_i = mechanisms == null ? void 0 : mechanisms.countdown_timer) == null ? void 0 : _i.enabled) || ((_j = mechanisms == null ? void 0 : mechanisms.blur_preview) == null ? void 0 : _j.enabled));
  const showBadges = !blockingActive;
  const hasMultipleBadges = showBadges && [
    (_k = mechanisms == null ? void 0 : mechanisms.limited_slots) == null ? void 0 : _k.enabled,
    (_l = mechanisms == null ? void 0 : mechanisms.live_viewers) == null ? void 0 : _l.enabled,
    (_m = mechanisms == null ? void 0 : mechanisms.exclusive_badge) == null ? void 0 : _m.enabled
  ].filter(Boolean).length > 1;
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "relative overflow-hidden rounded-2xl", children: [
    showBadges && ((_n = mechanisms == null ? void 0 : mechanisms.limited_slots) == null ? void 0 : _n.enabled) && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      ScarcityBadge,
      {
        type: "slots",
        count: mechanisms.limited_slots.current,
        total: mechanisms.limited_slots.total,
        message: mechanisms.limited_slots.message
      }
    ),
    showBadges && ((_o = mechanisms == null ? void 0 : mechanisms.live_viewers) == null ? void 0 : _o.enabled) && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      ScarcityBadge,
      {
        type: "viewers",
        count: mechanisms.live_viewers.count
      }
    ),
    showBadges && ((_p = mechanisms == null ? void 0 : mechanisms.exclusive_badge) == null ? void 0 : _p.enabled) && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      import_framer_motion8.motion.div,
      {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
        className: `absolute z-[10] ${hasMultipleBadges ? "bottom-3 left-3" : "top-3 left-3"}`,
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          import_react21.Chip,
          {
            color: "default",
            size: "sm",
            variant: "flat",
            classNames: {
              base: "border border-white/10 bg-black/70 px-1.5 text-white shadow-[0_8px_22px_rgba(0,0,0,0.35)] backdrop-blur-md",
              content: "text-[12px] font-semibold text-white"
            },
            startContent: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              import_react22.Icon,
              {
                icon: "solar:crown-bold",
                width: 14,
                className: "text-white"
              }
            ),
            children: mechanisms.exclusive_badge.text
          }
        )
      }
    ),
    content,
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ConfettiEffect, { trigger: showConfetti })
  ] });
}

// src/ctr-mechanisms/age-confirmation-modal.tsx
var import_framer_motion9 = require("framer-motion");
var import_components = require("shadcn-glass-ui/components");
var import_jsx_runtime11 = require("react/jsx-runtime");
function AgeConfirmationModal({
  isOpen,
  onConfirm,
  onCancel,
  confirmHref,
  confirmTargetBlank = false,
  children
}) {
  const roundedClipStyle = {
    borderRadius: "1rem",
    overflow: "hidden",
    isolation: "isolate",
    transform: "translateZ(0)",
    WebkitTransform: "translateZ(0)"
  };
  const confirmButtonClass = "inline-flex h-9 min-w-[88px] items-center justify-center rounded-xl bg-[#5EC8D6] px-4 text-sm font-extrabold text-[#08080A] shadow-[0_10px_24px_rgba(94,200,214,0.28)] ring-1 ring-white/25 transition hover:bg-[#4FB6C4] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EC8D6]/60";
  const glassVars = {
    "--btn-primary-bg": "linear-gradient(135deg, rgba(255,255,255,0.22), rgba(94,200,214,0.9) 46%, rgba(79,182,196,0.72))",
    "--btn-primary-hover-bg": "linear-gradient(135deg, rgba(255,255,255,0.3), rgba(94,200,214,0.98) 46%, rgba(135,221,229,0.78))",
    "--btn-primary-text": "#0A0A0C",
    "--btn-primary-shadow": "inset 0 1px 0 rgba(255,255,255,0.46), inset 0 -1px 0 rgba(16,80,88,0.22), 0 10px 24px rgba(94,200,214,0.24)",
    "--btn-primary-glow": "0 0 28px rgba(94,200,214,0.28)",
    "--btn-secondary-bg": "linear-gradient(135deg, rgba(233,226,208,0.14), rgba(233,226,208,0.06) 48%, rgba(16,16,20,0.54))",
    "--btn-secondary-hover-bg": "linear-gradient(135deg, rgba(233,226,208,0.2), rgba(233,226,208,0.1) 48%, rgba(16,16,20,0.6))",
    "--btn-secondary-text": "#E9E2D0",
    "--btn-secondary-border": "rgba(255,255,255,0)",
    "--btn-secondary-glow": "0 0 22px rgba(255,255,255,0.12)",
    "--focus-glow": "0 0 0 2px rgba(255,255,255,0.32)"
  };
  const handleCancel = () => {
    onCancel();
  };
  const handleConfirm = () => {
    onConfirm();
    if (confirmHref && !confirmTargetBlank) {
      window.location.href = confirmHref;
    }
  };
  if (!isOpen) {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_jsx_runtime11.Fragment, { children });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "relative overflow-hidden rounded-2xl", style: roundedClipStyle, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "pointer-events-none opacity-20", children }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "div",
      {
        className: "absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black/75 z-[5] flex flex-col items-center justify-center px-4 py-3 rounded-2xl",
        style: roundedClipStyle,
        children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
          import_framer_motion9.motion.div,
          {
            initial: { y: 10, opacity: 0 },
            animate: { y: 0, opacity: 1 },
            className: "flex flex-col items-center text-center",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "text-center text-sm font-semibold text-white drop-shadow-md", children: "Adult Content (18+)" }) }),
              /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "mt-2 flex justify-center gap-2.5", style: glassVars, children: [
                confirmHref ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                  "a",
                  {
                    href: confirmHref,
                    target: confirmTargetBlank ? "_blank" : void 0,
                    rel: confirmTargetBlank ? "noopener noreferrer" : void 0,
                    onClick: confirmTargetBlank ? onConfirm : handleConfirm,
                    className: confirmButtonClass,
                    children: "I'm 18+"
                  }
                ) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                  "button",
                  {
                    type: "button",
                    className: confirmButtonClass,
                    onClick: handleConfirm,
                    children: "I'm 18+"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
                  import_components.ButtonGlass,
                  {
                    className: "h-9 min-w-[72px] border-0 px-4 text-sm font-bold",
                    onClick: handleCancel,
                    size: "sm",
                    variant: "secondary",
                    children: "Exit"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}

// src/landing-page-viewer.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
var CONTENT_VERTICAL_OFFSET_KEY = "__content_vertical_offset";
var MIN_CONTENT_VERTICAL_OFFSET = 0;
var MAX_CONTENT_VERTICAL_OFFSET = 320;
function getContentVerticalOffset(sectionSpacing) {
  const raw = sectionSpacing == null ? void 0 : sectionSpacing[CONTENT_VERTICAL_OFFSET_KEY];
  const value = typeof raw === "number" ? raw : typeof raw === "string" ? Number(raw) : 0;
  if (!Number.isFinite(value)) return 0;
  return Math.min(
    MAX_CONTENT_VERTICAL_OFFSET,
    Math.max(MIN_CONTENT_VERTICAL_OFFSET, Math.round(value))
  );
}
function CTAUrgencyBadge({
  label,
  message,
  durationSeconds,
  className = ""
}) {
  const safeDuration = Math.max(1, Math.floor(durationSeconds || 0));
  const [remaining, setRemaining] = (0, import_react23.useState)(safeDuration);
  (0, import_react23.useEffect)(() => {
    setRemaining(safeDuration);
    const startedAt = Date.now();
    const interval = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1e3);
      setRemaining(Math.max(0, safeDuration - elapsed));
    }, 1e3);
    return () => window.clearInterval(interval);
  }, [safeDuration]);
  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor(remaining % 3600 / 60);
  const seconds = remaining % 60;
  const time = `${hours > 0 ? `${hours}h ` : ""}${minutes}m ${String(seconds).padStart(2, "0")}s`;
  const fallbackText = `${label || "FREE"} ends in ${time}`;
  const text = message && message.trim().length > 0 ? message.replace(/\{time\}/gi, time).replace(/\{label\}/gi, label || "FREE") : fallbackText;
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    "div",
    {
      className: `mt-2 inline-flex max-w-full items-center px-1 py-0.5 text-sm font-extrabold leading-none ${className}`,
      children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        "span",
        {
          className: "truncate text-[#5EC8D6]",
          style: {
            textShadow: "0 1px 2px rgba(0,0,0,0.95), 0 0 10px rgba(94,200,214,0.55)"
          },
          children: text
        }
      )
    }
  );
}
function isRedditFlow() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return params.has("r");
}
function isTwitterFlow() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return params.has("x");
}
function isAbsoluteOrSchemeUrl(url) {
  return /^[a-z][a-z0-9+.-]*:/i.test(url);
}
function toAbsoluteUrl(url) {
  if (typeof window === "undefined" || isAbsoluteOrSchemeUrl(url)) return url;
  return `${window.location.origin}${url.startsWith("/") ? "" : "/"}${url}`;
}
function toSafariHandoffUrl(url) {
  const absoluteUrl = toAbsoluteUrl(url);
  return absoluteUrl.startsWith("https://") ? `x-safari-${absoluteUrl}` : absoluteUrl;
}
function wrapUrlForNavigation(url, isPreview, allowExternalEscape = true) {
  const normalizedUrl = String(url || "").trim();
  if (!normalizedUrl) return "";
  let safeUrl = /^go\//i.test(normalizedUrl) ? `/${normalizedUrl}` : normalizedUrl;
  if (typeof window !== "undefined" && /^\/(?:go|join)\//.test(safeUrl)) {
    safeUrl = appendCreatorJourneySearch(safeUrl, window.location.search);
  }
  if (!isPreview && allowExternalEscape && isRedditFlow()) {
    return `/reddit-escape?target=${encodeURIComponent(safeUrl)}`;
  }
  if (!isPreview && allowExternalEscape && isTwitterFlow()) {
    return toSafariHandoffUrl(safeUrl);
  }
  return safeUrl;
}
var VISITOR_ID_KEY = "halevora_visitor_id";
var SESSION_ID_KEY = "halevora_session_id";
function createAnalyticsId(prefix) {
  const id = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}_${id}`;
}
function getAnalyticsIdentity() {
  if (typeof window === "undefined") {
    return { visitor_id: "", session_id: "" };
  }
  let visitorId = window.localStorage.getItem(VISITOR_ID_KEY);
  if (!visitorId) {
    visitorId = createAnalyticsId("vis");
    window.localStorage.setItem(VISITOR_ID_KEY, visitorId);
  }
  let sessionId = window.sessionStorage.getItem(SESSION_ID_KEY);
  if (!sessionId) {
    sessionId = createAnalyticsId("ses");
    window.sessionStorage.setItem(SESSION_ID_KEY, sessionId);
  }
  return { visitor_id: visitorId, session_id: sessionId };
}
function trackClick(linkId, isPreview) {
  if (!linkId || isPreview || typeof window === "undefined") return;
  fetch("/api/analytics/track", {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      link_id: linkId,
      event_type: "click",
      ...getAnalyticsIdentity()
    })
  }).catch(() => {
  });
}
function LandingPageViewer({
  link,
  settings,
  onButtonClick,
  onNavigate,
  onCtaActivate,
  pageFooter,
  browserHandoff = "existing",
  isPreview = false,
  isFreePlan = false,
  visitorLocationLabel = null
}) {
  var _a, _b, _c;
  const [showingAgeConfirmationFor, setShowingAgeConfirmationFor] = (0, import_react23.useState)(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = (0, import_react23.useState)(0);
  const [lightboxUrl, setLightboxUrl] = (0, import_react23.useState)(null);
  const galleryTouchStartX = (0, import_react23.useRef)(null);
  const viewerRootRef = (0, import_react23.useRef)(null);
  const journeyStage = settings.__creator_journey_stage;
  const isV4Intro = link.link_type === "whitehat_v4" && journeyStage === "intro";
  const protectPublicContent = !isPreview;
  const contentProtectionStyle = protectPublicContent ? {
    paddingTop: "env(safe-area-inset-top)",
    userSelect: "none",
    WebkitUserSelect: "none",
    WebkitTouchCallout: "none",
    WebkitUserDrag: "none"
  } : { paddingTop: "env(safe-area-inset-top)" };
  const preventContentSave = (event) => {
    if (!protectPublicContent) return;
    event.preventDefault();
    event.stopPropagation();
  };
  const [enableMotionVideo, setEnableMotionVideo] = (0, import_react23.useState)(false);
  const [heroVideoReady, setHeroVideoReady] = (0, import_react23.useState)(false);
  const [avatarVideoReady, setAvatarVideoReady] = (0, import_react23.useState)(false);
  const heroVideoRef = (0, import_react23.useRef)(null);
  const avatarVideoRef = (0, import_react23.useRef)(null);
  const heroPoster = settings.header_video_poster_url || settings.avatar_url || void 0;
  const mode = settings.profile_display_mode === "avatar" && ((_a = settings.section_spacing) == null ? void 0 : _a.__profile_video_background) ? "video_background" : settings.profile_display_mode || "full";
  const isFullMode = mode === "full";
  const isVideoMode = mode === "video";
  const isVideoBackgroundMode = mode === "video_background";
  const usesMotionVideo = isVideoMode || isVideoBackgroundMode;
  const hideVideoBackgroundAvatar = isVideoBackgroundMode && !!((_b = settings.section_spacing) == null ? void 0 : _b.__profile_video_background_hide_avatar);
  const showAvatarMedia = mode === "avatar" || isVideoBackgroundMode && !hideVideoBackgroundAvatar;
  const usesAvatarProfile = mode === "avatar" || isVideoBackgroundMode;
  (0, import_react23.useEffect)(() => {
    if (!heroPoster) return;
    const l = document.createElement("link");
    l.rel = "preload";
    l.as = "image";
    l.href = heroPoster;
    l.fetchPriority = "high";
    document.head.appendChild(l);
    return () => {
      try {
        document.head.removeChild(l);
      } catch {
      }
    };
  }, [heroPoster]);
  (0, import_react23.useEffect)(() => {
    if (isPreview) {
      setEnableMotionVideo(false);
      return;
    }
    if (!usesMotionVideo || !settings.header_video_url) {
      setEnableMotionVideo(false);
      return;
    }
    if (enableMotionVideo) return;
    const connection = navigator.connection;
    if (connection == null ? void 0 : connection.saveData) return;
    setEnableMotionVideo(true);
  }, [
    enableMotionVideo,
    isPreview,
    settings.header_video_url,
    usesMotionVideo
  ]);
  (0, import_react23.useEffect)(() => {
    if (!enableMotionVideo) return;
    setHeroVideoReady(false);
    setAvatarVideoReady(false);
  }, [enableMotionVideo]);
  (0, import_react23.useEffect)(() => {
    if (!enableMotionVideo) return;
    const tryPlay = async () => {
      var _a2, _b2;
      try {
        await ((_a2 = heroVideoRef.current) == null ? void 0 : _a2.play());
      } catch {
      }
      try {
        await ((_b2 = avatarVideoRef.current) == null ? void 0 : _b2.play());
      } catch {
      }
    };
    tryPlay();
  }, [enableMotionVideo]);
  const isLightMode = settings.theme_mode === "light";
  const themeColors = {
    background: isLightMode ? "#FFFFFF" : "#000000",
    textPrimary: isLightMode ? "#18181b" : "#ffffff",
    textSecondary: isLightMode ? "#64748b" : "#94a3b8",
    cardBg: isLightMode ? "#f8fafc" : "#111111",
    border: isLightMode ? "#e2e8f0" : "#27272a"
  };
  const brandAccent = "#5EC8D6";
  (0, import_react23.useEffect)(() => {
    if (!protectPublicContent) return;
    const root = viewerRootRef.current;
    if (!root) return;
    const prevent = (event) => {
      if (event.type === "contextmenu" && isV4Intro && event.target instanceof Element && event.target.closest("a[data-creator-native-link]")) return;
      event.preventDefault();
      event.stopPropagation();
    };
    root.addEventListener("contextmenu", prevent, { capture: true });
    root.addEventListener("dragstart", prevent, { capture: true });
    root.addEventListener("drop", prevent, { capture: true });
    root.addEventListener("selectstart", prevent, { capture: true });
    return () => {
      root.removeEventListener("contextmenu", prevent, { capture: true });
      root.removeEventListener("dragstart", prevent, { capture: true });
      root.removeEventListener("drop", prevent, { capture: true });
      root.removeEventListener("selectstart", prevent, { capture: true });
    };
  }, [protectPublicContent, isV4Intro]);
  const getSocialIconColor = (social) => {
    const value = `${social.platform || ""} ${social.icon || ""}`.toLowerCase();
    if (value.includes("snapchat")) return "#FFFC00";
    if (value.includes("tiktok")) return "#FE2C55";
    if (value.includes("instagram")) return "#E4405F";
    if (value.includes("youtube")) return "#FF0000";
    if (value.includes("twitter") || value.includes("x.com")) return "#111111";
    if (value.includes("facebook")) return "#1877F2";
    if (value.includes("telegram")) return "#26A5E4";
    if (value.includes("discord")) return "#5865F2";
    if (value.includes("reddit")) return "#FF4500";
    if (value.includes("whatsapp")) return "#25D366";
    if (value.includes("of-local")) return "#00AFF0";
    return "#111111";
  };
  const isMonochromeSocialIcon = (social) => {
    const value = `${social.platform || ""} ${social.icon || ""}`.toLowerCase();
    return value.includes("twitter") || value.includes("x.com");
  };
  const isSnapchatSocialIcon = (social) => {
    const value = `${social.platform || ""} ${social.icon || ""}`.toLowerCase();
    return value.includes("snapchat");
  };
  const getButtonVariant = () => {
    switch (settings.button_style) {
      case "gradient":
        return "solid";
      case "outline":
        return "bordered";
      case "solid":
        return "solid";
      default:
        return "flat";
    }
  };
  const getButtonClass = () => {
    if (settings.button_style === "gradient") {
      return `bg-gradient-to-r from-${settings.button_color}-400 to-${settings.button_color}-600`;
    }
    return "";
  };
  const isInAppBrowser = () => {
    if (typeof window === "undefined") return false;
    const ua = navigator.userAgent || "";
    return ua.includes("Instagram") || ua.includes("FBAN") || ua.includes("FBAV") || /Twitter|TwitterAndroid|Twitter for iPhone|Twitter-iPhone/i.test(ua);
  };
  const isInstagramInAppBrowser = () => {
    if (typeof window === "undefined") return false;
    const ua = navigator.userAgent || "";
    return ua.includes("Instagram") || ua.includes("IABMV");
  };
  const isTwitterInAppBrowser = () => {
    if (typeof window === "undefined") return false;
    const ua = navigator.userAgent || "";
    return /Twitter|TwitterAndroid|Twitter for iPhone|Twitter-iPhone/i.test(ua);
  };
  const isMobileBrowser = () => {
    if (typeof window === "undefined") return false;
    const ua = navigator.userAgent || "";
    return /Mobi|iPhone|iPad|iPod|Android/i.test(ua);
  };
  const normalizedLinkType = (link.link_type || "").toLowerCase();
  const isWhitehatLink = creatorUsesTwoPageFlow(normalizedLinkType);
  const alreadyInChrome = typeof navigator !== "undefined" && /\bCriOS\//i.test(navigator.userAgent) && !isInAppBrowser() && !isInstagramInAppBrowser();
  const shouldEscapeInAppBrowser = browserHandoff !== "none" && (browserHandoff !== "in-app-only" || isInAppBrowser() || isInstagramInAppBrowser()) && !isPreview && !alreadyInChrome && (isWhitehatLink || isInAppBrowser()) && (isWhitehatLink || link.enable_deeplink !== false) && (!isWhitehatLink || isMobileBrowser());
  const buildDeepLinkUrl = (absoluteUrl) => {
    if (typeof window === "undefined") return null;
    const ua = navigator.userAgent || "";
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const isAndroid = /Android/i.test(ua);
    if (isIOS) {
      if (!absoluteUrl.startsWith("https://")) return null;
      return `x-safari-${absoluteUrl}`;
    }
    if (isAndroid) {
      try {
        const parsed = new URL(absoluteUrl);
        const scheme = parsed.protocol.replace(":", "") || "https";
        const path = `${parsed.pathname}${parsed.search}${parsed.hash}`;
        return `intent://${parsed.host}${path}#Intent;scheme=${scheme};package=com.android.chrome;end`;
      } catch {
        return null;
      }
    }
    return null;
  };
  const buildChromeNavigateUrl = (absoluteUrl) => {
    try {
      const parsed = new URL(absoluteUrl);
      return `googlechrome://navigate?url=${encodeURIComponent(
        `${parsed.protocol}//${parsed.host}${parsed.pathname}${parsed.search}${parsed.hash}`
      )}`;
    } catch {
      return null;
    }
  };
  const openInNewTabBestEffort = (absoluteUrl) => {
    try {
      const popup = window.open(absoluteUrl, "_blank", "noopener,noreferrer");
      if (popup) return;
    } catch {
    }
    try {
      const a = document.createElement("a");
      a.href = absoluteUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch {
    }
  };
  const attemptAppBrowserHandoff = (absoluteUrl) => {
    const ua = navigator.userAgent || "";
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const isAndroid = /Android/i.test(ua);
    if (isInstagramInAppBrowser()) {
      window.location.href = `instagram://extbrowser/?url=${encodeURIComponent(absoluteUrl)}`;
      return true;
    }
    if (isIOS) {
      const safariScheme = buildDeepLinkUrl(absoluteUrl);
      if (!safariScheme) return false;
      if (isTwitterInAppBrowser()) {
        window.location.href = safariScheme;
        return true;
      }
      openInNewTabBestEffort(absoluteUrl);
      openInNewTabBestEffort(safariScheme);
      window.location.href = safariScheme;
      window.setTimeout(() => {
        window.location.href = absoluteUrl;
      }, 1400);
      return true;
    }
    if (isAndroid) {
      const intentUrl = buildDeepLinkUrl(absoluteUrl);
      if (intentUrl) {
        openInNewTabBestEffort(absoluteUrl);
        openInNewTabBestEffort(intentUrl);
        window.location.href = intentUrl;
        window.setTimeout(() => {
          window.location.href = absoluteUrl;
        }, 1400);
        return true;
      }
      const chromeNavigateUrl = buildChromeNavigateUrl(absoluteUrl);
      if (chromeNavigateUrl) {
        openInNewTabBestEffort(absoluteUrl);
        openInNewTabBestEffort(chromeNavigateUrl);
        window.location.href = chromeNavigateUrl;
        window.setTimeout(() => {
          window.location.href = absoluteUrl;
        }, 1400);
        return true;
      }
    }
    return false;
  };
  const navigateToUrl = (url, opts) => {
    if (!url) return;
    const finalUrl = wrapUrlForNavigation(url, isPreview, browserHandoff === "existing" || shouldEscapeInAppBrowser) || url;
    if (!finalUrl) return;
    const absoluteUrl = toAbsoluteUrl(finalUrl);
    const fromUserGesture = (opts == null ? void 0 : opts.fromUserGesture) === true;
    if (isTwitterFlow() && finalUrl.startsWith("x-safari-")) {
      window.location.href = finalUrl;
      return;
    }
    if (shouldEscapeInAppBrowser && fromUserGesture) {
      if (attemptAppBrowserHandoff(absoluteUrl)) {
        return;
      }
    }
    if (!isPreview && fromUserGesture && (onNavigate == null ? void 0 : onNavigate(absoluteUrl))) return;
    window.location.href = absoluteUrl;
  };
  const getNavigationTargets = (url) => {
    const finalUrl = wrapUrlForNavigation(url, isPreview, browserHandoff === "existing" || shouldEscapeInAppBrowser) || url;
    const absoluteUrl = toAbsoluteUrl(finalUrl);
    return { finalUrl, absoluteUrl };
  };
  const getNativeLinkProps = (url, isCta = false) => {
    const { finalUrl, absoluteUrl } = getNavigationTargets(url);
    const attemptExternalOpen = () => {
      if (isTwitterFlow() && finalUrl.startsWith("x-safari-")) {
        window.location.href = finalUrl;
        return true;
      }
      if (shouldEscapeInAppBrowser && absoluteUrl) {
        if (attemptAppBrowserHandoff(absoluteUrl)) {
          return true;
        }
        return false;
      }
      return false;
    };
    return {
      href: absoluteUrl || finalUrl,
      target: shouldEscapeInAppBrowser ? "_blank" : void 0,
      rel: shouldEscapeInAppBrowser ? "noopener noreferrer" : void 0,
      attemptExternalOpen,
      onClick: (event) => {
        if (isCta && (onCtaActivate == null ? void 0 : onCtaActivate(url, (options) => {
          if ((options == null ? void 0 : options.track) !== false) trackClick(link.id, isPreview);
          onButtonClick == null ? void 0 : onButtonClick();
          if (attemptExternalOpen() || !isPreview && (onNavigate == null ? void 0 : onNavigate(absoluteUrl))) return;
          if (!isPreview) window.location.href = absoluteUrl;
        }))) {
          event.preventDefault();
          return;
        }
        trackClick(link.id, isPreview);
        if (onButtonClick) {
          onButtonClick();
        }
        if (attemptExternalOpen() || !isPreview && (onNavigate == null ? void 0 : onNavigate(absoluteUrl))) {
          event.preventDefault();
        }
      }
    };
  };
  const handleButtonClick = () => {
    if (onCtaActivate == null ? void 0 : onCtaActivate(link.destination_url || "", () => {
      if (isPreview || !link.destination_url) return;
      trackClick(link.id, isPreview);
      navigateToUrl(link.destination_url, { fromUserGesture: true });
    })) return;
    if (onButtonClick) {
      onButtonClick();
    }
    if (isPreview) return;
    if (!link.destination_url) return;
    trackClick(link.id, isPreview);
    navigateToUrl(link.destination_url, { fromUserGesture: true });
  };
  const hasProfileSignals = !!settings.show_active_now || !!settings.show_location && !!visitorLocationLabel || !!settings.show_response_time && !!((_c = settings.response_time_text) == null ? void 0 : _c.trim());
  const renderProfileSignals = () => {
    var _a2;
    if (!hasProfileSignals) return null;
    const signalClass = "inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold leading-none sm:text-xs";
    const divider = /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "span",
      {
        "aria-hidden": "true",
        className: "mx-0.5 text-[10px] font-bold opacity-70",
        style: { color: themeColors.textSecondary },
        children: "\u2022"
      }
    );
    const signals = [];
    if (settings.show_active_now) {
      signals.push(
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: signalClass, children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "halevora-active-dot h-2.5 w-2.5 rounded-full bg-[#22C55E]" }),
          "Online"
        ] }, "active")
      );
    }
    if (settings.show_location && visitorLocationLabel) {
      signals.push(
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: signalClass, children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_react28.Icon, { icon: "solar:map-point-bold", width: 14 }),
          visitorLocationLabel
        ] }, "location")
      );
    }
    if (settings.show_response_time && ((_a2 = settings.response_time_text) == null ? void 0 : _a2.trim())) {
      signals.push(
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: signalClass, children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_react28.Icon, { icon: "solar:clock-circle-bold", width: 14 }),
          settings.response_time_text.trim()
        ] }, "response")
      );
    }
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "div",
      {
        className: "flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 px-2 text-center",
        style: { color: themeColors.textPrimary },
        children: signals.map((signal, index) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_react23.default.Fragment, { children: signal }, index))
      }
    );
  };
  const DEFAULT_LAYOUT_SECTIONS = [
    "header",
    "bio",
    "social_block",
    "voice_note",
    "cta_block",
    "gallery"
  ];
  let layoutSections = Array.isArray(settings.layout_sections) ? settings.layout_sections : DEFAULT_LAYOUT_SECTIONS;
  layoutSections = layoutSections.filter((k) => k !== "branding");
  const contentVerticalOffset = isVideoBackgroundMode ? getContentVerticalOffset(
    settings.section_spacing
  ) : 0;
  const isSectionEnabled = (key) => layoutSections.includes(key);
  const getSectionOrder = (key) => {
    const index = layoutSections.indexOf(key);
    if (index === -1) return 999;
    return (index + 1) * 10;
  };
  const getSectionSpacingClass = (key) => {
    var _a2;
    const spacing = ((_a2 = settings.section_spacing) == null ? void 0 : _a2[key]) || "normal";
    switch (spacing) {
      case "tight":
        return "mt-1";
      case "relaxed":
        return "mt-6";
      case "normal":
      default:
        return "mt-3";
    }
  };
  const rawGallery = settings.gallery_images;
  const galleryImages = Array.isArray(rawGallery) ? rawGallery.slice(0, 6) : [];
  const hasGallery = galleryImages.length > 0;
  (0, import_react23.useEffect)(() => {
    if (!lightboxUrl) return;
    const handler = (e) => {
      if (e.key === "Escape") {
        setLightboxUrl(null);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxUrl]);
  (0, import_react23.useEffect)(() => {
    if (!enableMotionVideo) return;
    setHeroVideoReady(false);
  }, [enableMotionVideo]);
  (0, import_react23.useEffect)(() => {
    if (!enableMotionVideo) return;
    const hero = heroVideoRef.current;
    if (hero) {
      hero.preload = "metadata";
      hero.load();
    }
    hero == null ? void 0 : hero.play().catch(() => {
    });
  }, [enableMotionVideo]);
  (0, import_react23.useEffect)(
    () => {
      var _a2;
      if (isPreview) return;
      if (!creatorUsesTwoPageFlow(link.link_type)) return;
      if (!settings.auto_redirect_enabled) return;
      const cards = settings.cta_cards || [];
      if (!cards.length) return;
      const targetId = settings.auto_redirect_cta_id || cards[0] && cards[0].id || null;
      if (!targetId) return;
      const targetCard = cards.find((c) => c.id === targetId);
      if (!targetCard || !targetCard.url) return;
      const delaySec = (_a2 = settings.auto_redirect_delay_seconds) != null ? _a2 : 10;
      const delayMs = Math.max(1, delaySec) * 1e3;
      const timer = window.setTimeout(() => {
        trackClick(link.id, isPreview);
        navigateToUrl(targetCard.url, { fromUserGesture: true });
      }, delayMs);
      return () => window.clearTimeout(timer);
    },
    [
      isPreview,
      settings.auto_redirect_enabled,
      settings.auto_redirect_delay_seconds,
      settings.auto_redirect_cta_id,
      settings.cta_cards,
      link.id
    ]
  );
  const heroHeightClass = (() => {
    if ((isFullMode || isVideoMode) && settings.header_image_height) return "";
    if (isFullMode || isVideoMode) {
      switch (settings.header_image_size || "large") {
        case "small":
          return "h-[390px] md:h-[390px]";
        case "medium":
          return "h-[468px] md:h-[468px]";
        case "large":
        default:
          return "h-[546px] md:h-[546px]";
      }
    }
    return "h-[320px] md:h-[320px]";
  })();
  const heroHeightStyle = (isFullMode || isVideoMode) && settings.header_image_height ? { height: `${settings.header_image_height}px` } : void 0;
  const voiceSection = /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: isSectionEnabled("voice_note") && settings.voice_note_url && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    import_framer_motion10.motion.div,
    {
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: 0.45, duration: 0.3 },
      className: `w-full max-w-sm ${getSectionSpacingClass(
        "voice_note"
      )}`,
      style: { order: getSectionOrder("voice_note") },
      children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        ModernAudioPlayer,
        {
          src: settings.voice_note_url,
          theme: settings.theme_mode
        }
      )
    }
  ) });
  const lightboxSection = /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: lightboxUrl && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    "div",
    {
      className: "fixed inset-0 z-[9999] flex items-center justify-center bg-black/80",
      onClick: () => setLightboxUrl(null),
      children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
        "div",
        {
          className: "max-w-3xl max-h-[90vh] px-4",
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "img",
              {
                src: lightboxUrl,
                alt: "Gallery full view",
                className: "w-full h-full object-contain rounded-2xl"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "mt-3 flex justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "button",
              {
                type: "button",
                className: "px-4 py-1.5 rounded-full bg-white/90 text-sm font-medium text-black hover:bg-white",
                onClick: () => setLightboxUrl(null),
                children: "Close"
              }
            ) })
          ]
        }
      )
    }
  ) });
  const gallerySection = /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
    isSectionEnabled("gallery") && hasGallery && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      import_framer_motion10.motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.7, duration: 0.3 },
        className: `w-full ${getSectionSpacingClass("gallery")}`,
        style: { order: getSectionOrder("gallery") },
        children: (() => {
          const total = galleryImages.length;
          if (total === 0) return null;
          const index = Math.min(activeGalleryIndex, total - 1);
          const goPrev = () => {
            if (total <= 1) return;
            setActiveGalleryIndex(
              (prev) => (prev - 1 + total) % total
            );
          };
          const goNext = () => {
            if (total <= 1) return;
            setActiveGalleryIndex((prev) => (prev + 1) % total);
          };
          const handleTouchStart = (e) => {
            galleryTouchStartX.current = e.touches[0].clientX;
          };
          const handleTouchEnd = (e) => {
            if (galleryTouchStartX.current == null) return;
            const deltaX = e.changedTouches[0].clientX - galleryTouchStartX.current;
            const threshold = 40;
            if (deltaX > threshold) {
              goPrev();
            } else if (deltaX < -threshold) {
              goNext();
            }
            galleryTouchStartX.current = null;
          };
          return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "div",
              {
                className: "relative w-full flex items-center justify-center",
                onTouchStart: handleTouchStart,
                onTouchEnd: handleTouchEnd,
                children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "relative w-full max-w-md h-64 sm:h-72 overflow-visible flex items-center justify-center", children: (() => {
                  const cards = [];
                  for (let offset = -2; offset <= 2; offset++) {
                    const imgIndex = (index + offset + total) % total;
                    const url = galleryImages[imgIndex];
                    const absOffset = Math.abs(offset);
                    const isActive = offset === 0;
                    const translateX = offset * 120;
                    const scale = isActive ? 1 : 0.85;
                    const opacity = isActive ? 1 : 0.35;
                    const blur = isActive ? "none" : "blur(3px)";
                    const zIndex = 20 - absOffset;
                    cards.push(
                      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                        "div",
                        {
                          className: "absolute rounded-3xl overflow-hidden shadow-2xl bg-default-100 cursor-pointer transition-all duration-300 ease-out",
                          style: {
                            width: "13rem",
                            height: "17rem",
                            transform: `translateX(${translateX}%) scale(${scale})`,
                            opacity,
                            filter: blur,
                            zIndex
                          },
                          onClick: () => {
                            if (isActive) {
                              setLightboxUrl(url);
                            } else {
                              setActiveGalleryIndex(imgIndex);
                            }
                          },
                          children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            "img",
                            {
                              src: url,
                              alt: `Gallery ${imgIndex + 1}`,
                              className: "w-full h-full object-cover",
                              loading: "lazy"
                            }
                          )
                        },
                        `gallery-card-${offset}-${imgIndex}`
                      )
                    );
                  }
                  return cards;
                })() })
              }
            ),
            total > 1 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "mt-5 flex justify-center gap-1.5", children: galleryImages.map((url, dotIndex) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setActiveGalleryIndex(dotIndex),
                className: `h-1.5 rounded-full transition-all ${dotIndex === index ? "w-4 bg-[#5EC8D6]" : "w-1.5 bg-[#5EC8D6]/40"}`
              },
              `${url}-${dotIndex}`
            )) })
          ] });
        })()
      }
    ),
    "  "
  ] });
  if (journeyStage === "intro" || journeyStage === "join") {
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
      "div",
      {
        ref: viewerRootRef,
        "data-halevora-protected": protectPublicContent ? "true" : void 0,
        onContextMenuCapture: (event) => {
          if (isV4Intro && event.target instanceof Element && event.target.closest("a[data-creator-native-link]")) return;
          preventContentSave(event);
        },
        onDragStartCapture: preventContentSave,
        onDropCapture: preventContentSave,
        style: contentProtectionStyle,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
            CreatorJourneyLayout,
            {
              settings,
              pageFooter,
              nativeLinkSubtitle: isV4Intro,
              renderExtraSection: (key) => key === "voice_note" ? settings.voice_note_url ? voiceSection : null : hasGallery ? gallerySection : null,
              renderAction: (card, className, descriptionId) => {
                if (isV4Intro) {
                  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(CreatorNativeLink, { href: card.url, className, descriptionId, children: card.title });
                }
                if (isPreview) return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("button", { type: "button", className, "aria-describedby": descriptionId, onClick: () => onCtaActivate == null ? void 0 : onCtaActivate(card.url, () => {
                }), children: card.title });
                return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { ...getNativeLinkProps(card.url, true), className, children: card.title });
              },
              renderSocial: (social, className, icon) => isPreview ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { href: social.url, className, "aria-label": social.platform || "Social profile", onClick: (event) => event.preventDefault(), children: icon }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("a", { ...getNativeLinkProps(social.url), className, "aria-label": social.platform || "Social profile", children: icon })
            }
          ),
          isSectionEnabled("gallery") && lightboxSection
        ]
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
    "div",
    {
      ref: viewerRootRef,
      "data-halevora-protected": protectPublicContent ? "true" : void 0,
      onContextMenuCapture: preventContentSave,
      onDragStartCapture: preventContentSave,
      onDropCapture: preventContentSave,
      className: `min-h-[100dvh] flex items-start ${isVideoBackgroundMode ? "md:items-start" : "md:items-center"} justify-center relative overflow-hidden`,
      style: contentProtectionStyle,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("style", { children: `
          @keyframes halevoraCtaBounce {
            0%, 100% { transform: translateY(0) scale(1); }
            38% { transform: translateY(-7px) scale(1.026); }
            62% { transform: translateY(1px) scale(0.992); }
          }
          @keyframes halevoraActiveDotGlow {
            0%, 100% {
              box-shadow: 0 0 6px rgba(34, 197, 94, 0.45), 0 0 12px rgba(34, 197, 94, 0.35);
              opacity: 0.82;
              transform: scale(0.92);
            }
            50% {
              box-shadow: 0 0 10px rgba(34, 197, 94, 0.95), 0 0 22px rgba(34, 197, 94, 0.75);
              opacity: 1;
              transform: scale(1.08);
            }
          }
          .halevora-active-dot {
            animation: halevoraActiveDotGlow 1.45s ease-in-out infinite;
            transform-origin: center;
            will-change: box-shadow, opacity, transform;
          }
          [data-halevora-protected="true"],
          [data-halevora-protected="true"] * {
            -webkit-touch-callout: none;
            -webkit-user-select: none;
            user-select: none;
          }
          [data-halevora-protected="true"] img,
          [data-halevora-protected="true"] video {
            -webkit-user-drag: none;
            user-drag: none;
          }
          .halevora-landing-scroll {
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          .halevora-landing-scroll::-webkit-scrollbar {
            display: none;
          }
        ` }),
        (isFullMode || isVideoMode || isVideoBackgroundMode) && (heroPoster || usesMotionVideo && settings.header_video_url) ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "hidden md:block absolute inset-0 z-0 pointer-events-none overflow-hidden", children: [
          usesMotionVideo && settings.header_video_url && enableMotionVideo ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
            "video",
            {
              src: settings.header_video_url,
              poster: heroPoster,
              preload: "none",
              autoPlay: true,
              loop: true,
              muted: true,
              playsInline: true,
              "aria-hidden": "true",
              className: "absolute inset-0 h-full w-full object-cover scale-110 opacity-55"
            }
          ) : heroPoster ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
            "img",
            {
              src: heroPoster,
              alt: "",
              "aria-hidden": "true",
              className: `absolute inset-0 h-full w-full object-cover scale-110 opacity-65 ${usesMotionVideo ? "" : "blur-3xl"}`
            }
          ) : null,
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
            "div",
            {
              className: "absolute inset-0",
              style: {
                background: "rgba(0,0,0,0.36)"
              }
            }
          )
        ] }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
          "div",
          {
            className: isVideoBackgroundMode ? "halevora-landing-scroll relative z-10 min-h-[100dvh] w-full overflow-x-hidden flex flex-col" : "halevora-landing-scroll relative z-10 w-full max-w-[430px] md:min-h-[812px] md:shadow-2xl md:rounded-[2rem] overflow-x-hidden flex flex-col",
            style: {
              backgroundColor: themeColors.background,
              maxWidth: isVideoBackgroundMode ? void 0 : "430px"
            },
            children: [
              isVideoBackgroundMode && settings.header_video_url ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "absolute inset-0 z-0 overflow-hidden", children: [
                heroPoster ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                  "img",
                  {
                    src: heroPoster,
                    alt: "",
                    "aria-hidden": "true",
                    className: "absolute inset-0 h-full w-full object-cover",
                    loading: "eager",
                    decoding: "async",
                    fetchPriority: "high"
                  }
                ) : null,
                enableMotionVideo ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                  "video",
                  {
                    ref: heroVideoRef,
                    src: settings.header_video_url,
                    poster: heroPoster,
                    preload: "metadata",
                    autoPlay: true,
                    loop: !isPreview,
                    muted: true,
                    playsInline: true,
                    onPlaying: () => setHeroVideoReady(true),
                    className: `absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${heroVideoReady ? "opacity-100" : "opacity-0"}`
                  }
                ) : null,
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "absolute inset-0 bg-black/55" }),
                /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                  "div",
                  {
                    className: "absolute inset-x-0 bottom-0 h-56 pointer-events-none",
                    style: {
                      background: `linear-gradient(to bottom, rgba(0,0,0,0) 0%, ${themeColors.background} 100%)`
                    }
                  }
                )
              ] }) : null,
              isFullMode || isVideoMode ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                import_framer_motion10.motion.div,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { duration: 0.6 },
                  className: `relative w-full ${heroHeightClass}`,
                  style: heroHeightStyle,
                  children: isVideoMode ? (() => {
                    if (settings.header_video_url) {
                      const focus = settings.header_video_focus || "center";
                      let focusClass = "object-center";
                      if (focus === "top") focusClass = "object-top";
                      else if (focus === "bottom") focusClass = "object-bottom";
                      return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                        /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "relative w-full h-full overflow-hidden", children: [
                          heroPoster ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            "img",
                            {
                              src: heroPoster,
                              alt: settings.display_name || link.title || "Profile",
                              className: `absolute inset-0 w-full h-full object-cover ${focusClass} transition-opacity duration-200 ${heroVideoReady ? "opacity-0" : "opacity-100"}`,
                              loading: "eager",
                              decoding: "async",
                              fetchPriority: "high"
                            }
                          ) : null,
                          enableMotionVideo ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            "video",
                            {
                              ref: heroVideoRef,
                              src: settings.header_video_url,
                              poster: heroPoster,
                              preload: "metadata",
                              autoPlay: true,
                              loop: !isPreview,
                              muted: true,
                              playsInline: true,
                              onPlaying: () => setHeroVideoReady(true),
                              className: `absolute inset-0 w-full h-full object-cover ${focusClass} transition-opacity duration-200 ${heroVideoReady ? "opacity-100" : "opacity-0"}`
                            }
                          ) : null
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                          "div",
                          {
                            className: "absolute inset-x-0 bottom-0 h-48 pointer-events-none",
                            style: {
                              background: `linear-gradient(to bottom, rgba(0,0,0,0) 0%, ${themeColors.background} 100%)`
                            }
                          }
                        )
                      ] });
                    }
                    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "w-full h-full bg-default-100 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                      import_react28.Icon,
                      {
                        icon: "solar:clapperboard-play-bold-duotone",
                        className: "w-16 h-16 text-default-300"
                      }
                    ) });
                  })() : settings.avatar_url ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "relative w-full h-full overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                      "img",
                      {
                        src: settings.avatar_url,
                        alt: settings.display_name || link.title || "Profile",
                        className: "w-full h-full object-cover object-center"
                      }
                    ) }),
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                      "div",
                      {
                        className: "absolute inset-x-0 bottom-0 h-32 pointer-events-none",
                        style: {
                          background: `linear-gradient(to bottom, rgba(0,0,0,0) 0%, ${themeColors.background} 100%)`
                        }
                      }
                    )
                  ] }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "w-full h-full bg-default-100 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                    import_react28.Icon,
                    {
                      icon: "solar:user-bold-duotone",
                      className: "w-24 h-24 text-default-300"
                    }
                  ) })
                }
              ) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "w-full pt-8" }),
              /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                "div",
                {
                  className: `flex-1 flex flex-col items-center px-4 sm:px-6 md:px-8 relative z-10 ${pageFooter ? "pb-6" : "pb-[calc(4rem+env(safe-area-inset-bottom))] sm:pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-16"}`,
                  style: {
                    marginTop: isFullMode ? "0" : "0",
                    transform: contentVerticalOffset ? `translateY(${contentVerticalOffset}px)` : void 0
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "w-full max-w-md", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex flex-col items-center gap-4", children: [
                    (isFullMode || isVideoMode) && isSectionEnabled("header") && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
                      import_framer_motion10.motion.div,
                      {
                        initial: { opacity: 0, y: 10 },
                        animate: { opacity: 1, y: 0 },
                        transition: { delay: 0.2, duration: 0.3 },
                        className: `flex flex-col items-center gap-2 ${getSectionSpacingClass(
                          "header"
                        )}`,
                        style: { order: getSectionOrder("header") },
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex items-center gap-2", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                              "h1",
                              {
                                className: "text-2xl sm:text-3xl font-bold",
                                style: { color: themeColors.textPrimary },
                                children: settings.display_name || link.title || "Profile"
                              }
                            ),
                            settings.verified_badge && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: settings.verified_badge_style === "solid" ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                              import_react28.Icon,
                              {
                                icon: "solar:verified-check-bold",
                                width: 24,
                                style: { color: brandAccent }
                              }
                            ) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                              import_react27.Chip,
                              {
                                size: "sm",
                                variant: "flat",
                                classNames: {
                                  base: "bg-[#5EC8D6]/12 border border-[#5EC8D6]/25",
                                  content: "text-[#5EC8D6] font-semibold"
                                },
                                startContent: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                  import_react28.Icon,
                                  {
                                    icon: "solar:verified-check-bold",
                                    width: 16,
                                    style: { color: brandAccent }
                                  }
                                ),
                                children: "Verified"
                              }
                            ) })
                          ] }),
                          renderProfileSignals(),
                          settings.show_domain_handle && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
                            "p",
                            {
                              className: "text-sm",
                              style: { color: themeColors.textSecondary },
                              children: [
                                link.domain,
                                "/",
                                link.path
                              ]
                            }
                          )
                        ]
                      }
                    ),
                    showAvatarMedia && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                      import_framer_motion10.motion.div,
                      {
                        initial: { scale: 0.8 },
                        animate: { scale: 1 },
                        transition: { delay: 0.1, duration: 0.3 },
                        className: "relative",
                        children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "rounded-full", children: isVideoBackgroundMode && settings.header_video_url ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "relative h-32 w-32 overflow-hidden rounded-full bg-default-100", children: [
                          heroPoster ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            "img",
                            {
                              src: heroPoster,
                              alt: settings.display_name || link.title || "Profile",
                              className: `absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${avatarVideoReady ? "opacity-0" : "opacity-100"}`,
                              loading: "eager",
                              decoding: "async",
                              fetchPriority: "high"
                            }
                          ) : null,
                          enableMotionVideo ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            "video",
                            {
                              ref: avatarVideoRef,
                              src: settings.header_video_url,
                              poster: heroPoster,
                              preload: "metadata",
                              autoPlay: true,
                              loop: !isPreview,
                              muted: true,
                              playsInline: true,
                              onPlaying: () => setAvatarVideoReady(true),
                              className: "absolute inset-0 h-full w-full object-cover"
                            }
                          ) : null,
                          !heroPoster && !enableMotionVideo ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "flex h-full w-full items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            import_react28.Icon,
                            {
                              icon: "solar:clapperboard-play-bold-duotone",
                              className: "h-16 w-16 text-default-500"
                            }
                          ) }) : null
                        ] }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                          import_react24.Avatar,
                          {
                            src: settings.avatar_url || void 0,
                            alt: settings.display_name || link.title || "Profile",
                            className: "w-32 h-32 text-large",
                            showFallback: true,
                            fallback: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                              import_react28.Icon,
                              {
                                icon: "solar:user-bold-duotone",
                                className: "w-20 h-20 text-default-500"
                              }
                            )
                          }
                        ) })
                      }
                    ),
                    usesAvatarProfile && isSectionEnabled("header") && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
                      import_framer_motion10.motion.div,
                      {
                        initial: { opacity: 0, y: 10 },
                        animate: { opacity: 1, y: 0 },
                        transition: { delay: 0.2, duration: 0.3 },
                        className: `flex flex-col items-center gap-1 ${getSectionSpacingClass(
                          "header"
                        )}`,
                        style: { order: getSectionOrder("header") },
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex items-center gap-2", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                              "h1",
                              {
                                className: "text-2xl sm:text-3xl font-bold",
                                style: { color: themeColors.textPrimary },
                                children: settings.display_name || link.title || "Profile"
                              }
                            ),
                            settings.verified_badge && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: settings.verified_badge_style === "solid" ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                              import_react28.Icon,
                              {
                                icon: "solar:verified-check-bold",
                                width: 24,
                                style: { color: brandAccent }
                              }
                            ) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                              import_react27.Chip,
                              {
                                size: "sm",
                                variant: "flat",
                                classNames: {
                                  base: "bg-[#5EC8D6]/12 border border-[#5EC8D6]/25",
                                  content: "text-[#5EC8D6] font-semibold"
                                },
                                startContent: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                  import_react28.Icon,
                                  {
                                    icon: "solar:verified-check-bold",
                                    width: 16,
                                    style: { color: brandAccent }
                                  }
                                ),
                                children: "Verified"
                              }
                            ) })
                          ] }),
                          renderProfileSignals(),
                          settings.show_domain_handle && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
                            "p",
                            {
                              className: "text-sm",
                              style: { color: themeColors.textSecondary },
                              children: [
                                link.domain,
                                "/",
                                link.path
                              ]
                            }
                          )
                        ]
                      }
                    ),
                    isSectionEnabled("social_block") && (settings.social_links && settings.social_links.length > 0 || settings.show_follower_count && (settings.follower_count || 0) > 0) && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
                      "div",
                      {
                        className: `flex flex-col items-center gap-2 ${getSectionSpacingClass(
                          "social_block"
                        )}`,
                        style: { order: getSectionOrder("social_block") },
                        children: [
                          settings.social_links && settings.social_links.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            import_framer_motion10.motion.div,
                            {
                              initial: { opacity: 0 },
                              animate: { opacity: 1 },
                              transition: { delay: 0.3, duration: 0.3 },
                              className: "flex flex-wrap items-center justify-center gap-3",
                              children: settings.social_links.map((social, index) => {
                                var _a2;
                                const isMono = isMonochromeSocialIcon(social);
                                const isSnapchat = isSnapchatSocialIcon(social);
                                return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                  import_react26.Button,
                                  {
                                    as: "a",
                                    href: (_a2 = social.url) != null ? _a2 : "",
                                    onClick: (event) => {
                                      var _a3;
                                      if (!isPreview && (onNavigate == null ? void 0 : onNavigate((_a3 = social.url) != null ? _a3 : ""))) {
                                        event.preventDefault();
                                      }
                                    },
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    isIconOnly: true,
                                    size: "sm",
                                    variant: "light",
                                    className: `h-10 w-10 min-w-10 rounded-full bg-white p-0 shadow-[0_10px_24px_rgba(0,0,0,0.28)] ring-1 ring-black/5 transition-transform hover:scale-110 ${isSnapchat ? "text-[#111111] hover:bg-[#111111] hover:text-[#FFFC00]" : isMono ? "text-[#111111] hover:bg-[#111111] hover:text-white" : "text-[#111111] hover:bg-white"}`,
                                    children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                      import_react28.Icon,
                                      {
                                        icon: social.icon,
                                        width: 20,
                                        className: isMono || isSnapchat ? "text-current" : void 0,
                                        color: isMono || isSnapchat ? void 0 : getSocialIconColor(social)
                                      }
                                    )
                                  },
                                  index
                                );
                              })
                            }
                          ),
                          settings.show_follower_count && (settings.follower_count || 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            import_framer_motion10.motion.div,
                            {
                              initial: { opacity: 0 },
                              animate: { opacity: 1 },
                              transition: { delay: 0.4, duration: 0.3 },
                              className: "text-center",
                              children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
                                "p",
                                {
                                  className: "text-sm",
                                  style: { color: themeColors.textSecondary },
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                      "span",
                                      {
                                        className: "font-semibold",
                                        style: { color: themeColors.textPrimary },
                                        children: settings.follower_count.toLocaleString()
                                      }
                                    ),
                                    " ",
                                    "Total Followers"
                                  ]
                                }
                              )
                            }
                          )
                        ]
                      }
                    ),
                    voiceSection,
                    lightboxSection,
                    isSectionEnabled("bio") && settings.bio && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                      import_framer_motion10.motion.p,
                      {
                        initial: { opacity: 0 },
                        animate: { opacity: 1 },
                        transition: { delay: 0.5, duration: 0.3 },
                        className: `text-center max-w-sm ${getSectionSpacingClass(
                          "bio"
                        )}`,
                        style: {
                          color: themeColors.textPrimary,
                          order: getSectionOrder("bio")
                        },
                        children: settings.bio
                      }
                    ),
                    isSectionEnabled("cta_block") && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                      "div",
                      {
                        className: `w-full ${getSectionSpacingClass("cta_block")}`,
                        style: { order: getSectionOrder("cta_block") },
                        children: settings.cta_cards && settings.cta_cards.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "w-full grid grid-cols-1 sm:grid-cols-2 gap-3", children: settings.cta_cards.sort((a, b) => a.order - b.order).map((card, index) => {
                          var _a2, _b2;
                          const size = card.style.size || "standard";
                          let sizeBodyClasses = "p-5 min-h-[120px]";
                          let sizeTitleClass = "text-lg";
                          let sizeDescriptionClass = "text-sm";
                          let sizeColSpanClass = "";
                          if (size === "small") {
                            sizeBodyClasses = "p-5 min-h-[120px]";
                            sizeTitleClass = "text-lg";
                            sizeDescriptionClass = "text-sm";
                            sizeColSpanClass = "";
                          } else if (size === "standard") {
                            sizeBodyClasses = "p-6 min-h-[120px]";
                            sizeTitleClass = "text-lg";
                            sizeDescriptionClass = "text-sm";
                            sizeColSpanClass = "sm:col-span-2";
                          } else if (size === "large") {
                            sizeBodyClasses = "p-6 min-h-[200px]";
                            sizeTitleClass = "text-lg";
                            sizeDescriptionClass = "text-sm";
                            sizeColSpanClass = "sm:col-span-2";
                          }
                          const imageAspectRatio = size === "large" ? "16 / 9" : size === "standard" ? "2.35 / 1" : "16 / 9";
                          const exactButtonHeight = card.style.button_height;
                          const imageBodyShapeClass = card.style.type === "image" ? "!min-h-0" : "";
                          const imageBodyShapeStyle = card.style.type === "image" ? {
                            aspectRatio: exactButtonHeight ? void 0 : imageAspectRatio,
                            height: exactButtonHeight ? `${exactButtonHeight}px` : void 0,
                            minHeight: 0
                          } : exactButtonHeight ? { height: `${exactButtonHeight}px` } : void 0;
                          const isOnlyFansLogo = card.style.logo_icon === "of-local";
                          const isOnlyFansTextIcon = isOnlyFansLogo && card.style.brand_layout === "icon_text";
                          const isOnlyFansVipIconText = isOnlyFansLogo && (card.style.brand_layout === "vip_icon_text" || card.style.brand_layout === "asset_combo_a");
                          const isOnlyFansContentText = isOnlyFansLogo && (card.style.brand_layout === "content_text" || card.style.brand_layout === "asset_combo_b");
                          const onlyFansVipAsset = card.style.brand_asset || "/vipec.svg";
                          const onlyFansContentAsset = card.style.brand_asset || "/c.svg";
                          const isPremiumLogo = isOnlyFansLogo || (card.style.logo_name || "").toLowerCase() === "icon";
                          const isBrandedNonPremium = !!card.style.logo_icon && !isPremiumLogo;
                          const brandedNonPremiumText = ((_a2 = card.style.prefix_text) == null ? void 0 : _a2.trim()) || ((_b2 = card.title) == null ? void 0 : _b2.trim()) || card.style.logo_name || "";
                          const isSnapchatLogo = (card.style.logo_icon || "").toLowerCase().includes("snapchat");
                          const getCardStyle = () => {
                            switch (card.style.type) {
                              case "solid":
                                return {
                                  background: card.style.background_color || "#666"
                                };
                              case "gradient":
                                return {
                                  background: card.style.background_gradient ? `linear-gradient(135deg, ${card.style.background_gradient.start}, ${card.style.background_gradient.end})` : "linear-gradient(135deg, #667eea, #764ba2)"
                                };
                              case "image":
                                return { background: "#000" };
                              case "video":
                                return { background: "#000" };
                              default:
                                return {};
                            }
                          };
                          const glowEffect = card.style.dashboard_glow_effect || "none";
                          const glowShadow = glowEffect === "strong" ? "drop-shadow(0 0 8px rgba(255,255,255,0.98)) drop-shadow(0 0 22px rgba(255,255,255,0.86)) drop-shadow(0 0 42px rgba(255,255,255,0.52)) drop-shadow(0 18px 28px rgba(0,0,0,0.62))" : glowEffect === "soft" ? "drop-shadow(0 0 7px rgba(255,255,255,0.78)) drop-shadow(0 0 18px rgba(255,255,255,0.48)) drop-shadow(0 14px 22px rgba(0,0,0,0.48))" : void 0;
                          const ctaEffectStyle = {
                            borderRadius: "1rem",
                            filter: glowShadow,
                            WebkitFilter: glowShadow,
                            padding: glowShadow ? "1px" : void 0,
                            background: glowShadow ? "rgba(255,255,255,0.78)" : void 0,
                            ...card.style.dashboard_bounce_effect ? {
                              animation: "halevoraCtaBounce 1.15s ease-in-out infinite"
                            } : {}
                          };
                          const ctaRoundedClipStyle = {
                            borderRadius: "1rem",
                            overflow: "hidden",
                            isolation: "isolate",
                            transform: "translateZ(0)",
                            WebkitTransform: "translateZ(0)"
                          };
                          const ctaRoundedLayerStyle = {
                            borderRadius: "1rem"
                          };
                          const handleCardClick = () => {
                            if (onCtaActivate == null ? void 0 : onCtaActivate(card.url, (options) => {
                              if (isPreview) return;
                              if ((options == null ? void 0 : options.track) !== false) trackClick(link.id, isPreview);
                              navigateToUrl(card.url, { fromUserGesture: true });
                            })) return;
                            if (card.require_18plus) {
                              setShowingAgeConfirmationFor(card.id);
                              return;
                            }
                            if (isPreview) return;
                            trackClick(link.id, isPreview);
                            navigateToUrl(card.url, { fromUserGesture: true });
                          };
                          const handleAgeConfirm = () => {
                            setShowingAgeConfirmationFor(null);
                            if (isPreview) return;
                            trackClick(link.id, isPreview);
                            navigateToUrl(card.url, { fromUserGesture: true });
                          };
                          const handleAgeCancel = () => {
                            setShowingAgeConfirmationFor(null);
                          };
                          const useNativeCardLink = !isPreview && !!card.url && !card.require_18plus;
                          const cardLinkProps = useNativeCardLink ? getNativeLinkProps(card.url, true) : null;
                          const ageConfirmLinkProps = shouldEscapeInAppBrowser && card.url ? getNativeLinkProps(card.url, true) : null;
                          const renderCardBodyContent = () => /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
                            "div",
                            {
                              className: `${sizeBodyClasses} ${imageBodyShapeClass} flex items-center justify-center relative overflow-hidden rounded-2xl`,
                              style: {
                                ...imageBodyShapeStyle,
                                ...ctaRoundedClipStyle
                              },
                              children: [
                                card.style.type === "image" && card.style.background_image && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                    "img",
                                    {
                                      src: card.style.background_image,
                                      alt: "",
                                      className: "absolute inset-0 h-full w-full object-cover object-center",
                                      style: ctaRoundedLayerStyle,
                                      loading: "lazy",
                                      decoding: "async"
                                    }
                                  ),
                                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                    "div",
                                    {
                                      className: "absolute inset-0 bg-gradient-to-b from-black/30 to-black/60",
                                      style: ctaRoundedLayerStyle
                                    }
                                  )
                                ] }),
                                card.style.type === "video" && card.style.background_video && (() => {
                                  const fit = card.style.background_fit || "fill";
                                  const focus = card.style.background_focus || "top";
                                  const baseClasses = "absolute inset-0 w-full h-full opacity-60";
                                  const fitClass = fit === "fit" ? "object-contain" : "object-cover";
                                  let focusClass = "";
                                  if (fit === "fill") {
                                    if (focus === "top")
                                      focusClass = "object-top";
                                    else if (focus === "bottom")
                                      focusClass = "object-bottom";
                                    else focusClass = "object-center";
                                  }
                                  return card.style.background_video_poster_url ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                    "img",
                                    {
                                      src: card.style.background_video_poster_url,
                                      alt: "",
                                      className: `${baseClasses} ${fitClass} ${focusClass}`,
                                      style: ctaRoundedLayerStyle,
                                      loading: "lazy",
                                      decoding: "async"
                                    }
                                  ) : null;
                                })(),
                                (isOnlyFansTextIcon || isOnlyFansVipIconText || isOnlyFansContentText) && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                  "img",
                                  {
                                    src: "/of-logo.svg",
                                    alt: "Creator icon",
                                    className: "absolute right-3 top-3 z-20 h-6 w-auto",
                                    loading: "lazy"
                                  }
                                ),
                                /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "text-center w-full relative z-10", children: [
                                  isPremiumLogo && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "mb-2", children: isOnlyFansVipIconText ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                    "img",
                                    {
                                      src: onlyFansVipAsset,
                                      alt: "",
                                      className: "h-auto max-h-8 w-auto max-w-[76%]",
                                      loading: "lazy"
                                    }
                                  ) }) : isOnlyFansContentText ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex items-center justify-center gap-1.5", children: [
                                    card.style.prefix_text && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                      "span",
                                      {
                                        className: "font-bold leading-none",
                                        style: {
                                          color: "#ffffff",
                                          fontSize: `${card.style.brand_text_size || 18}px`,
                                          fontFamily: '"Gardenia ExtraBold", ui-sans-serif, system-ui, sans-serif'
                                        },
                                        children: card.style.prefix_text
                                      }
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                      "img",
                                      {
                                        src: onlyFansContentAsset,
                                        alt: "",
                                        className: "h-auto max-h-7 w-auto max-w-[38%]",
                                        loading: "lazy"
                                      }
                                    )
                                  ] }) : isOnlyFansTextIcon ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                    "span",
                                    {
                                      className: "font-bold leading-none",
                                      style: {
                                        color: "#ffffff",
                                        fontSize: `${card.style.brand_text_size || 18}px`,
                                        fontFamily: '"Gardenia ExtraBold", ui-sans-serif, system-ui, sans-serif'
                                      },
                                      children: card.style.prefix_text || card.title
                                    }
                                  ) }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex flex-col items-center gap-1", children: [
                                    card.style.prefix_text && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                      "p",
                                      {
                                        className: "text-base font-semibold",
                                        style: {
                                          color: card.style.logo_color || "#ffffff"
                                        },
                                        children: card.style.prefix_text
                                      }
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex items-center justify-center gap-2", children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                        "img",
                                        {
                                          src: "/of-logo.svg",
                                          alt: "Creator icon",
                                          className: "h-5 w-auto",
                                          loading: "lazy"
                                        }
                                      ),
                                      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                        "img",
                                        {
                                          src: "/of.webp",
                                          alt: "Creator link",
                                          className: "h-5 w-auto",
                                          loading: "lazy"
                                        }
                                      )
                                    ] })
                                  ] }) }),
                                  !isBrandedNonPremium && card.title && card.title.trim() !== "" && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                    "h3",
                                    {
                                      className: `${sizeTitleClass} font-semibold ${card.style.type === "image" || card.style.type === "gradient" || card.style.type === "solid" || card.style.type === "video" ? "text-white" : "text-foreground"}`,
                                      style: {
                                        color: card.style.text_color || void 0,
                                        textShadow: card.style.type === "image" || card.style.type === "video" ? "0 2px 8px rgba(0,0,0,0.5)" : "none"
                                      },
                                      children: card.title
                                    }
                                  ),
                                  !isBrandedNonPremium && card.description && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                    "p",
                                    {
                                      className: `${sizeDescriptionClass} mt-1 ${card.style.type === "image" || card.style.type === "gradient" || card.style.type === "solid" || card.style.type === "video" ? "text-white/90" : "text-default-500"}`,
                                      style: {
                                        textShadow: card.style.type === "image" || card.style.type === "video" ? "0 1px 4px rgba(0,0,0,0.5)" : "none"
                                      },
                                      children: card.description
                                    }
                                  ),
                                  isBrandedNonPremium && brandedNonPremiumText && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                    "h3",
                                    {
                                      className: `${sizeTitleClass} font-semibold text-white`,
                                      style: {
                                        color: card.style.text_color || void 0,
                                        textShadow: "0 2px 8px rgba(0,0,0,0.5)"
                                      },
                                      children: brandedNonPremiumText
                                    }
                                  )
                                ] }),
                                isBrandedNonPremium && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_jsx_runtime12.Fragment, { children: card.style.logo_icon && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "absolute top-2 right-2 z-20", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                  "div",
                                  {
                                    className: "rounded-full px-2 py-2 flex items-center justify-center shadow-md",
                                    style: {
                                      backgroundColor: isSnapchatLogo ? "#000000" : "#ffffff"
                                    },
                                    children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                      import_react28.Icon,
                                      {
                                        icon: card.style.logo_icon,
                                        width: 18,
                                        style: {
                                          color: card.style.logo_color || "#ffffff"
                                        }
                                      }
                                    )
                                  }
                                ) }) })
                              ]
                            }
                          );
                          const renderCardContent = () => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            import_react25.Card,
                            {
                              isPressable: true,
                              onPress: handleCardClick,
                              className: "w-full rounded-2xl shadow-lg relative overflow-hidden",
                              style: {
                                ...getCardStyle(),
                                ...ctaRoundedClipStyle
                              },
                              children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_react25.CardBody, { className: "overflow-hidden rounded-2xl p-0", children: renderCardBodyContent() })
                            }
                          );
                          const baseCardContent = cardLinkProps ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            "a",
                            {
                              href: cardLinkProps.href,
                              target: cardLinkProps.target,
                              rel: cardLinkProps.rel,
                              onClick: cardLinkProps.onClick,
                              className: "block w-full rounded-2xl shadow-lg overflow-hidden",
                              style: {
                                ...getCardStyle(),
                                ...ctaRoundedClipStyle
                              },
                              children: renderCardBodyContent()
                            }
                          ) : renderCardContent();
                          const cardWithMechanisms = card.ctr_mechanisms ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            CTACardWithMechanisms,
                            {
                              card,
                              onReveal: () => {
                              },
                              children: baseCardContent
                            }
                          ) : baseCardContent;
                          const finalContent = showingAgeConfirmationFor === card.id ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            AgeConfirmationModal,
                            {
                              isOpen: true,
                              onConfirm: () => {
                                setShowingAgeConfirmationFor(null);
                                if (ageConfirmLinkProps) {
                                  trackClick(link.id, isPreview);
                                  if (onButtonClick) {
                                    onButtonClick();
                                  }
                                  if (ageConfirmLinkProps.attemptExternalOpen()) {
                                    return;
                                  }
                                  window.location.href = ageConfirmLinkProps.href;
                                  return;
                                }
                                handleAgeConfirm();
                              },
                              onCancel: handleAgeCancel,
                              confirmHref: ageConfirmLinkProps == null ? void 0 : ageConfirmLinkProps.href,
                              confirmTargetBlank: (ageConfirmLinkProps == null ? void 0 : ageConfirmLinkProps.target) === "_blank",
                              children: cardWithMechanisms
                            }
                          ) : cardWithMechanisms;
                          const urgencyBadge = card.style.countdown_badge;
                          const urgencyPosition = (urgencyBadge == null ? void 0 : urgencyBadge.position) || "below";
                          const urgencyBadgeElement = (urgencyBadge == null ? void 0 : urgencyBadge.enabled) ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                            CTAUrgencyBadge,
                            {
                              label: urgencyBadge.label,
                              message: urgencyBadge.message,
                              durationSeconds: urgencyBadge.duration_seconds,
                              className: urgencyPosition === "inside_bottom" ? "!mt-0" : ""
                            }
                          ) : null;
                          return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
                            import_framer_motion10.motion.div,
                            {
                              initial: { opacity: 0, y: 10 },
                              animate: { opacity: 1, y: 0 },
                              transition: {
                                delay: 0.6 + index * 0.1,
                                duration: 0.3
                              },
                              className: `relative overflow-visible ${sizeColSpanClass}`,
                              children: [
                                urgencyBadgeElement && urgencyPosition === "above" && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "mb-2 flex w-full justify-center", children: urgencyBadgeElement }),
                                /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
                                  "div",
                                  {
                                    className: "relative z-10 rounded-2xl transition-transform hover:scale-[1.02]",
                                    style: ctaEffectStyle,
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "relative z-10 rounded-2xl overflow-hidden", children: finalContent }),
                                      urgencyBadgeElement && urgencyPosition === "inside_bottom" && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-2 z-20 flex justify-center px-3", children: urgencyBadgeElement })
                                    ]
                                  }
                                ),
                                urgencyBadgeElement && urgencyPosition === "below" && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "flex w-full justify-center pb-4", children: urgencyBadgeElement })
                              ]
                            },
                            card.id
                          );
                        }) }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                          import_framer_motion10.motion.div,
                          {
                            initial: { opacity: 0, y: 10 },
                            animate: { opacity: 1, y: 0 },
                            transition: { delay: 0.6, duration: 0.3 },
                            className: "w-full px-4",
                            children: !isPreview && link.destination_url ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                              "a",
                              {
                                ...getNativeLinkProps(link.destination_url, true),
                                className: "block w-full rounded-xl bg-content1 shadow-lg transition-transform hover:scale-[1.02]",
                                children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "p-6", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex items-center justify-between", children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex-1", children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { className: "text-lg font-semibold text-foreground", children: link.title || "Click here" }),
                                    link.description && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-sm text-default-500 mt-1", children: link.description })
                                  ] }),
                                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                    import_react28.Icon,
                                    {
                                      icon: "solar:arrow-right-line-duotone",
                                      width: 24,
                                      className: "text-default-400 ml-4"
                                    }
                                  )
                                ] }) })
                              }
                            ) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                              import_react25.Card,
                              {
                                isPressable: true,
                                onPress: handleButtonClick,
                                className: "w-full hover:scale-[1.02] transition-transform shadow-lg",
                                children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_react25.CardBody, { className: "p-6", children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex items-center justify-between", children: [
                                  /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "flex-1", children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h3", { className: "text-lg font-semibold text-foreground", children: link.title || "Click here" }),
                                    link.description && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-sm text-default-500 mt-1", children: link.description })
                                  ] }),
                                  /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
                                    import_react28.Icon,
                                    {
                                      icon: "solar:arrow-right-line-duotone",
                                      width: 24,
                                      className: "text-default-400 ml-4"
                                    }
                                  )
                                ] }) })
                              }
                            )
                          }
                        )
                      }
                    ),
                    gallerySection
                  ] }) })
                }
              ),
              pageFooter
            ]
          }
        )
      ]
    }
  );
}

// src/creator-page-flow.tsx
var import_react29 = require("react");

// src/creator-privacy-policy.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
var MAX_CREATOR_PRIVACY_POLICY_LENGTH = 2e4;
function defaultCreatorPrivacyTemplate(usesCloudflare = true) {
  return [
    "This policy explains how information is used when you visit {{creator_name}}'s creator page and follow its links.",
    "## Information collected",
    "The website processes your IP address, browser and device information, referring page, approximate location derived from your IP address, page visits, link clicks, and campaign or external click identifiers included in the URL. These help operate the page, understand traffic and measure link performance.",
    "## Cookies and browser storage",
    "First-party cookies and browser storage are used for visitor and session identifiers and consistent page variants" + (usesCloudflare ? ", plus a short-lived age-confirmation and security-verification record" : "") + ". Browser settings let you clear or restrict this storage; doing so may affect functionality. Where age confirmation is shown, it asks you to declare that you are at least 18; it does not collect a date of birth or verify your identity.",
    ...usesCloudflare ? ["## Security verification"] : [],
    ...usesCloudflare ? ["Cloudflare Turnstile is used on the age-confirmation step to help detect automated requests. Cloudflare processes browser and network information for this check. See [Cloudflare's Privacy Policy](https://www.cloudflare.com/privacypolicy/)."] : [],
    "## Hosting, analytics and destination services",
    "Technical service providers process information needed for hosting, media delivery, security and analytics. Where a link uses a tracking service, that service may receive campaign identifiers and connect a visit with later subscriptions or purchases on the destination service. Connected tracking integrations may report attributed events to configured advertising or analytics services. Processing can take place in other countries.",
    "External social profiles and destination websites have their own privacy policies and terms. This policy covers this creator page, rather than those external services. Following an external link shares information needed to open and, where configured, attribute that visit.",
    "## Purposes and retention",
    "Information is used to provide and secure the website, maintain the requested link journey, investigate errors and measure traffic and conversions. It is retained for these operational, reporting and legal purposes, subject to the relevant provider's settings and applicable law. This website does not ask you to enter payment details on the creator page.",
    "## Your choices and privacy requests",
    "Where applicable law gives you rights to access, correct, delete or restrict use of your personal information, you can contact {{creator_name}} through a social profile linked from this page. Identify the website and your request; do not send passwords or payment details. Your browser settings and the destination service's privacy controls provide additional choices.",
    "## Changes to this policy",
    "This policy may be updated when the website's operation changes. The version published on this website applies to its current operation."
  ].join("\n\n");
}
function creatorPrivacyPolicyText(template, creatorName, domain = "", usesCloudflare = true) {
  const source = typeof template === "string" && template.trim() && template.length <= MAX_CREATOR_PRIVACY_POLICY_LENGTH ? template.trim() : defaultCreatorPrivacyTemplate(usesCloudflare);
  return source.replace(
    /\{\{\s*(creator_name|domain)\s*\}\}/g,
    (_, key) => key === "creator_name" ? creatorName : domain
  );
}
function policyInline(text) {
  const nodes = [];
  const pattern = /\[([^\]\n]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    nodes.push(text.slice(last, match.index));
    nodes.push(/* @__PURE__ */ (0, import_jsx_runtime13.jsx)("a", { className: "underline", href: match[2], target: "_blank", rel: "noopener noreferrer", children: match[1] }, match.index));
    last = match.index + match[0].length;
  }
  nodes.push(text.slice(last));
  return nodes;
}
function CreatorPrivacyPolicy({ creatorName, domain, usesCloudflare = true, template }) {
  const text = creatorPrivacyPolicyText(template, creatorName, domain, usesCloudflare);
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("article", { className: "mx-auto max-w-3xl space-y-5 px-5 py-10 text-sm leading-7", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("h1", { className: "text-3xl font-semibold", children: [
      "Privacy Policy \u2014 ",
      creatorName
    ] }),
    domain && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { children: [
      "Website: ",
      domain
    ] }),
    text.split(/\n\s*\n/).map((block, index) => /^#{1,3} /.test(block) ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { className: "text-xl font-semibold", children: block.replace(/^#{1,3} /, "") }, index) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { style: { whiteSpace: "pre-line", overflowWrap: "anywhere" }, children: policyInline(block) }, index))
  ] });
}

// src/creator-page-flow.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
var turnstileScript;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve();
  if (!turnstileScript) turnstileScript = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => {
      if (window.turnstile) resolve();
      else {
        script.remove();
        turnstileScript = void 0;
        reject(new Error("Verification could not load. Please try again."));
      }
    };
    script.onerror = () => {
      script.remove();
      turnstileScript = void 0;
      reject(new Error("Verification could not load. Please try again."));
    };
    document.head.appendChild(script);
  });
  return turnstileScript;
}
function TurnstileCheck({ siteKey, onToken, onError }) {
  const container = (0, import_react29.useRef)(null);
  const callbacks = (0, import_react29.useRef)({ onToken, onError });
  callbacks.current = { onToken, onError };
  (0, import_react29.useEffect)(() => {
    let disposed = false;
    let widget;
    loadTurnstile().then(() => {
      if (disposed || !container.current || !window.turnstile) return;
      widget = window.turnstile.render(container.current, {
        sitekey: siteKey,
        action: "creator_age",
        theme: "dark",
        size: "flexible",
        callback: (token) => callbacks.current.onToken(token),
        "expired-callback": () => {
          callbacks.current.onToken("");
          callbacks.current.onError("Verification expired. Please try again.");
        },
        "error-callback": () => {
          callbacks.current.onToken("");
          callbacks.current.onError("Verification could not complete. Please try again.");
        }
      });
    }).catch((error) => {
      if (!disposed) callbacks.current.onError(error.message);
    });
    return () => {
      var _a;
      disposed = true;
      if (widget !== void 0) (_a = window.turnstile) == null ? void 0 : _a.remove(widget);
    };
  }, [siteKey]);
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { ref: container, className: "min-h-[65px] w-full", style: { margin: "14px 0 10px", display: "flex", alignItems: "center", justifyContent: "center" } });
}
function CreatorPageFlow({ link, settings, creatorName: ownerName, stage = "intro", isPreview = false, joinHref, privacyHref, privacyPolicyTemplate, turnstileSiteKey, twoPageEnabled = true, verify, renderPage }) {
  const [previewStage, setPreviewStage] = (0, import_react29.useState)(stage);
  const [pending, setPending] = (0, import_react29.useState)(null);
  const [privacy, setPrivacy] = (0, import_react29.useState)(false);
  const [token, setToken] = (0, import_react29.useState)("");
  const [error, setError] = (0, import_react29.useState)("");
  const [busy, setBusy] = (0, import_react29.useState)(false);
  const [attempt, setAttempt] = (0, import_react29.useState)(0);
  const [previewComplete, setPreviewComplete] = (0, import_react29.useState)(false);
  const isTwoPage = twoPageEnabled && creatorUsesTwoPageFlow(link == null ? void 0 : link.link_type);
  const currentStage = isPreview ? previewStage : stage;
  const modal = (0, import_react29.useRef)(null);
  const titleId = (0, import_react29.useId)();
  const creatorName = ownerName || (link == null ? void 0 : link.creator_name) || creatorDisplayName(settings, link);
  const activeDialog = Boolean(isTwoPage && pending || privacy);
  (0, import_react29.useEffect)(() => {
    var _a;
    if (!activeDialog) return;
    const previous = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    if (!isPreview) document.body.style.overflow = "hidden";
    (_a = modal.current) == null ? void 0 : _a.focus();
    const key = (event) => {
      var _a2, _b;
      if (event.key === "Escape" && !busy) {
        setPending(null);
        setPrivacy(false);
      }
      if (event.key !== "Tab") return;
      const nodes = Array.from((_b = (_a2 = modal.current) == null ? void 0 : _a2.querySelectorAll('button:not(:disabled), a[href], iframe, [tabindex="0"]')) != null ? _b : []);
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last == null ? void 0 : last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first == null ? void 0 : first.focus();
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      if (!isPreview) document.body.style.overflow = oldOverflow;
      previous == null ? void 0 : previous.focus();
    };
  }, [activeDialog, busy, isPreview]);
  const activate = (url, proceed) => {
    if (!isTwoPage) return false;
    if (currentStage === "intro") {
      if (isPreview) {
        setPreviewStage("join");
        setPreviewComplete(false);
      } else proceed({ track: false });
      return true;
    }
    setToken("");
    setError("");
    setAttempt((value) => value + 1);
    setPending({ target: url, proceed });
    return true;
  };
  const confirm = async () => {
    if (!isTwoPage || !pending || busy) return;
    if (isPreview) {
      setPending(null);
      setPreviewComplete(true);
      return;
    }
    if (!token || !verify) return;
    setBusy(true);
    setError("");
    try {
      await verify(token, pending.target);
      pending.proceed();
      setPending(null);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Verification failed. Please try again.");
      setToken("");
      setAttempt((value) => value + 1);
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "relative", "data-creator-stage": isTwoPage ? currentStage : "single", children: [
    isPreview && isTwoPage && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("nav", { "aria-label": "Creator flow preview", className: "flex justify-center gap-2 bg-black p-3 text-xs text-white", children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", onClick: () => {
        setPreviewStage("intro");
        setPending(null);
        setPreviewComplete(false);
      }, children: "First page" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { "aria-hidden": "true", children: "\u2192" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", onClick: () => {
        setPreviewStage("join");
        setPending(null);
        setPreviewComplete(false);
      }, children: "Second page" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { "aria-hidden": activeDialog || void 0, inert: activeDialog ? true : void 0, children: renderPage(
      isTwoPage ? creatorJourneySettings(settings, link, currentStage, joinHref) : settings != null ? settings : {},
      activate,
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("footer", { className: isTwoPage ? "hvj-footer" : "relative z-10 mt-auto shrink-0 px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-4 text-center text-sm", style: { color: (settings == null ? void 0 : settings.theme_mode) === "light" && !isTwoPage ? "#71717a" : "rgba(255,255,255,0.6)" }, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { className: "underline underline-offset-4", href: privacyHref, onClick: isPreview ? (event) => {
        event.preventDefault();
        setPrivacy(true);
      } : void 0, children: "Privacy Policy" }) })
    ) }),
    isTwoPage && previewComplete && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { role: "status", className: "bg-black p-3 text-center text-sm text-white", children: "Preview complete. The live page continues through the existing tracked link." }),
    activeDialog && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: `${isPreview ? "absolute" : "fixed"} inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm`, style: !privacy ? { background: "rgba(0,0,0,.72)", backdropFilter: "blur(6px)" } : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { ref: modal, tabIndex: -1, role: "dialog", "aria-modal": "true", "aria-labelledby": titleId, className: "my-auto w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#121214] p-5 text-center text-white shadow-2xl", style: !privacy ? { maxWidth: "320px", background: "#141414", borderColor: "#262626", padding: "22px 18px 18px" } : void 0, children: privacy ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { id: titleId, className: "sr-only", children: "Privacy Policy" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "rounded-full border border-white/30 px-5 py-2", onClick: () => setPrivacy(false), children: "Close" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "text-left", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(CreatorPrivacyPolicy, { template: privacyPolicyTemplate, creatorName, domain: (link == null ? void 0 : link.domain) || void 0, usesCloudflare: isTwoPage }) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h2", { id: titleId, className: "font-semibold", style: { fontSize: "19px", lineHeight: "1.5", margin: "0 0 6px" }, children: "Are you over 18?" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-white/70", style: { fontSize: "13px", lineHeight: "1.5", margin: 0 }, children: "This link contains content for adults only. Please confirm you are 18 or older to continue." }),
      isPreview ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "my-4 rounded-lg border border-white/20 p-4 text-sm text-white/70", children: "Cloudflare verification appears here on the live page. Preview only." }) : turnstileSiteKey ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(TurnstileCheck, { siteKey: turnstileSiteKey, onToken: (value) => {
        setToken(value);
        if (value) setError("");
      }, onError: setError }, attempt) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { role: "alert", className: "my-4 text-sm", children: "Verification is temporarily unavailable. Please try again later." }),
      error && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { role: "alert", className: "my-3 text-sm text-red-300", children: error }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "mt-2 w-full rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-black disabled:opacity-40", disabled: busy || !isPreview && !token, onClick: confirm, children: busy ? "Verifying\u2026" : "Yes, I'm over 18" }),
      !isPreview && error && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", className: "mt-3 text-sm underline", onClick: () => {
        setError("");
        setToken("");
        setAttempt((value) => value + 1);
      }, children: "Retry verification" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("button", { type: "button", disabled: busy, className: "mt-2 w-full rounded-full border border-white/20 px-5 py-3 text-[15px] font-semibold text-white/70", onClick: () => setPending(null), children: "No, take me back" }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("a", { href: privacyHref, className: "mt-4 inline-block text-xs underline text-white/60", onClick: isPreview ? (event) => {
        event.preventDefault();
        setPending(null);
        setPrivacy(true);
      } : void 0, children: "Privacy Policy" })
    ] }) }) })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AgeConfirmationModal,
  CTACardWithMechanisms,
  CreatorJourneyLayout,
  CreatorNativeLink,
  CreatorPageFlow,
  CreatorPrivacyPolicy,
  LandingPageViewer,
  MAX_CREATOR_PRIVACY_POLICY_LENGTH,
  ModernAudioPlayer,
  WHITEHAT_V4_INTRO_BUTTON_LABEL,
  appendCreatorJourneySearch,
  creatorDisplayName,
  creatorJourneySettings,
  creatorPrivacyPolicyText,
  creatorUsesTwoPageFlow,
  defaultCreatorPrivacyTemplate
});
//# sourceMappingURL=index.js.map