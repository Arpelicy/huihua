/* @ds-bundle: {"format":3,"namespace":"DesignSystem_65361f","components":[{"name":"ChatBubble","sourcePath":"components/content/ChatBubble.jsx"},{"name":"NailCard","sourcePath":"components/content/NailCard.jsx"},{"name":"Panel","sourcePath":"components/content/Panel.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"ProgressBar","sourcePath":"components/feedback/ProgressBar.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"UploadBox","sourcePath":"components/forms/UploadBox.jsx"},{"name":"Pill","sourcePath":"components/navigation/Pill.jsx"},{"name":"SearchBar","sourcePath":"components/navigation/SearchBar.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/content/ChatBubble.jsx":"e7f98c765fd6","components/content/NailCard.jsx":"0957d8b761db","components/content/Panel.jsx":"01f0ab25b6ef","components/core/Avatar.jsx":"2ac45433d826","components/core/Badge.jsx":"473b4c4a16ac","components/core/Button.jsx":"28022e4b977c","components/core/Tag.jsx":"6a393c9aa29e","components/feedback/Dialog.jsx":"4b5d2836e398","components/feedback/ProgressBar.jsx":"1825597b5f7f","components/feedback/Toast.jsx":"d117e7a64811","components/forms/UploadBox.jsx":"8d06163a4a3c","components/navigation/Pill.jsx":"4e3278fdd00c","components/navigation/SearchBar.jsx":"bd5ab8862d53","components/navigation/Tabs.jsx":"12cf44675758","ui_kits/tryon-website/AdvisorScreen.jsx":"055348fdb1a5","ui_kits/tryon-website/App.jsx":"f1e2035b5ad3","ui_kits/tryon-website/BatchResultsScreen.jsx":"ece8822db3fc","ui_kits/tryon-website/CatalogScreen.jsx":"6493cb350a4a","ui_kits/tryon-website/StyleLibraryScreen.jsx":"eea8804bfcfa","ui_kits/tryon-website/Topbar.jsx":"3aa3307dfb30","ui_kits/tryon-website/TryOnScreen.jsx":"64307fe8b999","ui_kits/tryon-website/WantListScreen.jsx":"ed4ae4fdb1ff","ui_kits/tryon-website/data.js":"7238d9940bd1"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_65361f = window.DesignSystem_65361f || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/Panel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Panel — the brand's standard surface: white card, hairline border, 8px radius,
 * soft warm shadow, 24px padding. The building block for most layout regions.
 */
function Panel({
  inset = false,
  pad = 24,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-md)",
      background: inset ? "var(--panel-warm)" : "rgba(255,255,255,0.9)",
      boxShadow: inset ? "none" : "var(--shadow-lg)",
      padding: pad,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Panel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Panel.jsx", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Avatar — 34px rounded-square chat avatar. AI is jade, the user is coral.
 */
function Avatar({
  kind = "ai",
  children,
  style,
  ...rest
}) {
  const bg = kind === "user" ? "var(--coral)" : "var(--jade)";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "grid",
      placeItems: "center",
      width: 34,
      height: 34,
      borderRadius: "var(--radius-md)",
      color: "#fff",
      background: bg,
      fontSize: 12,
      fontWeight: 800,
      fontFamily: "var(--font-sans)",
      flex: "none",
      ...style
    }
  }, rest), children || (kind === "user" ? "你" : "AI"));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/content/ChatBubble.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ChatBubble — one row in the AI advisor conversation. AI sits left with a jade
 * avatar and a white bubble; the user sits right with a coral avatar and a
 * charcoal bubble.
 */
function ChatBubble({
  kind = "ai",
  children,
  style,
  ...rest
}) {
  const isUser = kind === "user";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "grid",
      gridTemplateColumns: isUser ? "minmax(0,1fr) 34px" : "34px minmax(0,1fr)",
      gap: 10,
      maxWidth: "min(92%, 760px)",
      alignSelf: isUser ? "end" : "start",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    kind: kind,
    style: {
      order: isUser ? 2 : 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "12px 14px",
      borderRadius: "var(--radius-md)",
      color: isUser ? "#fff" : "var(--ink-soft)",
      background: isUser ? "var(--charcoal)" : "#fff",
      boxShadow: isUser ? "none" : "var(--shadow-xs)",
      lineHeight: 1.7
    }
  }, children));
}
Object.assign(__ds_scope, { ChatBubble });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ChatBubble.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — rounded capsule pill. `tint` is the soft coral-tinted recommendation
 * badge (e.g. "AI 优先推荐"); `solid` is a filled jade match badge.
 */
function Badge({
  variant = "tint",
  children,
  style,
  ...rest
}) {
  const variants = {
    tint: {
      background: "var(--coral-tint)",
      color: "var(--rosewood)"
    },
    solid: {
      background: "var(--jade)",
      color: "#fff"
    },
    warm: {
      background: "#fff0ea",
      color: "#6d4f55"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      padding: "4px 9px",
      borderRadius: "var(--radius-pill)",
      fontSize: 11,
      fontWeight: 800,
      fontFamily: "var(--font-sans)",
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — 指尖灵感's primary action control.
 * Charcoal "primary" anchors most CTAs; coral "emphasis" for the single hottest
 * action; jade "positive" for confirm/selected; "secondary"/"ghost" recede.
 */
function Button({
  variant = "primary",
  size = "md",
  selected = false,
  disabled = false,
  fullWidth = false,
  as = "button",
  children,
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      minHeight: 34,
      padding: "0 12px",
      fontSize: 13
    },
    md: {
      minHeight: 44,
      padding: "0 18px",
      fontSize: 15
    }
  };
  const variants = {
    primary: {
      background: "var(--charcoal)",
      color: "#fff",
      border: "1px solid transparent"
    },
    emphasis: {
      background: "var(--coral)",
      color: "#fff",
      border: "1px solid transparent"
    },
    positive: {
      background: "var(--jade)",
      color: "#fff",
      border: "1px solid transparent"
    },
    secondary: {
      background: "#fff",
      color: "var(--ink)",
      border: "1px solid var(--line)"
    },
    ghost: {
      background: "transparent",
      color: "var(--ink)",
      border: "1px solid var(--line)"
    }
  };
  const selectedStyle = selected ? {
    background: "var(--jade)",
    color: "#fff",
    borderColor: "var(--jade)"
  } : null;
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    disabled: as === "button" ? disabled : undefined,
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      width: fullWidth ? "100%" : undefined,
      borderRadius: "var(--radius-md)",
      fontWeight: 800,
      fontFamily: "var(--font-sans)",
      lineHeight: 1.2,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.45 : 1,
      transition: "var(--transition-base)",
      textDecoration: "none",
      ...sizes[size],
      ...variants[variant],
      ...selectedStyle,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tag — small, weight-800 category label. `primary` reads jade, `sub` reads plum.
 * Used in the top-right tag stack of nail cards (e.g. 猫眼 · 星月).
 */
function Tag({
  variant = "primary",
  children,
  style,
  ...rest
}) {
  const color = variant === "sub" ? "var(--plum)" : "var(--jade)";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      color,
      fontSize: 12,
      fontWeight: 800,
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/content/NailCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * NailCard — the v1.0.1 catalog card. A square photo (hover-zoom) carries a
 * category chip + price over its lower edge; the body holds the title, a
 * "sub-tag · 热度 NN" meta line, then the primary "加入一键试戴" CTA and a 详情 link.
 *
 * The richer detail fields (definition, likes, rating, review) are OPTIONAL —
 * pass them for the style-library detail view; omit them for the compact
 * Today-Picks / catalog grid the live site uses.
 */
function NailCard({
  name,
  image,
  category,
  price,
  subTag,
  heat,
  selected = false,
  ctaLabel = "加入一键试戴",
  selectedLabel = "已加入试戴",
  detailsLabel = "详情",
  definition,
  likes,
  rating,
  review,
  onTryOn,
  onDetails,
  onPreview,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("article", _extends({
    style: {
      display: "grid",
      gridTemplateRows: "auto 1fr",
      overflow: "hidden",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-md)",
      background: "var(--panel)",
      boxShadow: "var(--shadow-md)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    onClick: onPreview || onDetails,
    "aria-label": `查看 ${name}`,
    className: "nail-thumb",
    style: {
      position: "relative",
      display: "block",
      width: "100%",
      aspectRatio: "1 / 1",
      border: 0,
      padding: 0,
      overflow: "hidden",
      background: "#f8e9e6",
      cursor: "pointer"
    }
  }, image && /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: name,
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform .24s ease"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 12,
      right: 12,
      bottom: 12,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10
    }
  }, category && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: "5px 10px",
      borderRadius: "var(--radius-sm)",
      color: "#fff",
      background: "rgba(34,31,38,0.72)",
      fontSize: 12,
      fontWeight: 800
    }
  }, category), price != null && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: "5px 10px",
      borderRadius: "var(--radius-sm)",
      color: "var(--ink)",
      background: "rgba(255,255,255,0.92)",
      fontSize: 13,
      fontWeight: 800
    }
  }, "\xA5", price))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 18,
      lineHeight: 1.35
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginTop: 8,
      color: "var(--muted)",
      fontSize: 13,
      fontWeight: 800
    }
  }, subTag && /*#__PURE__*/React.createElement(__ds_scope.Tag, null, subTag), subTag && heat != null && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      color: "var(--line-dashed)"
    }
  }, "\xB7"), heat != null && /*#__PURE__*/React.createElement("span", null, "\u70ED\u5EA6 ", heat)), definition && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "12px 0 0",
      fontSize: 14,
      lineHeight: 1.7,
      color: "var(--ink-soft)"
    }
  }, definition), (likes != null || rating != null) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 10,
      color: "var(--muted)",
      fontSize: 13
    }
  }, likes != null && /*#__PURE__*/React.createElement("span", null, likes, " \u70B9\u8D5E"), rating != null && /*#__PURE__*/React.createElement("span", null, "\u8BC4\u5206 ", rating, "/5.0")), review && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      padding: 12,
      borderLeft: "3px solid var(--coral)",
      borderRadius: "0 7px 7px 0",
      background: "var(--coral-tint)",
      color: "#5d4f52",
      fontSize: 13,
      lineHeight: 1.65
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      gap: 10,
      marginBottom: 6,
      fontSize: 12
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "var(--rosewood)"
    }
  }, review.name), review.likes != null && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--muted)",
      fontWeight: 800
    }
  }, review.likes, " \u8D5E")), /*#__PURE__*/React.createElement("div", null, "\u201C", review.text, "\u201D")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginTop: "auto",
      paddingTop: 16
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    variant: selected ? "positive" : "emphasis",
    selected: selected,
    onClick: onTryOn,
    style: {
      flex: 1
    }
  }, selected ? selectedLabel : ctaLabel), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    variant: "secondary",
    onClick: onDetails
  }, detailsLabel))));
}
Object.assign(__ds_scope, { NailCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/NailCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Dialog — centered modal shell with a dimmed backdrop and a corner close button.
 * Renders nothing when `open` is false. Use for the try-on preview and any modal.
 */
function Dialog({
  open = false,
  onClose,
  width = 780,
  children,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 50,
      display: "grid",
      placeItems: "center",
      padding: 14,
      background: "rgba(34,31,38,0.56)"
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      position: "relative",
      width: `min(${width}px, calc(100% - 28px))`,
      maxHeight: "calc(100vh - 56px)",
      overflow: "auto",
      border: 0,
      borderRadius: "var(--radius-md)",
      background: "#fff",
      boxShadow: "var(--shadow-xl)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "\u5173\u95ED",
    style: {
      position: "absolute",
      top: 10,
      right: 10,
      zIndex: 1,
      width: 34,
      height: 34,
      border: 0,
      borderRadius: "var(--radius-md)",
      background: "#fff",
      boxShadow: "var(--shadow-xs)",
      cursor: "pointer"
    }
  }, "\u2715"), children));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ProgressBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ProgressBar — the try-on session progress track. A fully-rounded track with a
 * coral→gold→jade gradient fill. Pass an optional `label` and `showPercent` to
 * render the "上传手图并选款开始试戴 0%" caption above the track.
 */
function ProgressBar({
  value = 0,
  label,
  showPercent = true,
  style,
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, value));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "grid",
      gap: 8,
      ...style
    }
  }, rest), (label || showPercent) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
      color: "var(--muted)",
      fontSize: 13,
      fontWeight: 800
    }
  }, label && /*#__PURE__*/React.createElement("span", null, label), showPercent && /*#__PURE__*/React.createElement("span", null, Math.round(pct), "%")), /*#__PURE__*/React.createElement("div", {
    role: "progressbar",
    "aria-valuenow": Math.round(pct),
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    style: {
      height: 10,
      borderRadius: "var(--radius-pill)",
      background: "#eadfdb",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      height: "100%",
      width: `${pct}%`,
      borderRadius: "inherit",
      background: "var(--grad-progress)",
      transition: "width .28s var(--ease-standard)"
    }
  })));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Toast — a small status notice with an optional coral action button. Render it
 * yourself in a fixed corner (top:76px right:24px is the product convention) and
 * toggle `show`.
 */
function Toast({
  message,
  actionLabel,
  onAction,
  show = true,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    "aria-live": "polite",
    style: {
      display: show ? "flex" : "none",
      alignItems: "center",
      gap: 12,
      maxWidth: "min(420px, calc(100% - 32px))",
      padding: "12px 14px",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-md)",
      color: "var(--ink)",
      background: "rgba(255,255,255,0.96)",
      boxShadow: "var(--shadow-xl)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600
    }
  }, message), actionLabel && /*#__PURE__*/React.createElement("button", {
    onClick: onAction,
    style: {
      minHeight: 32,
      padding: "0 10px",
      border: 0,
      borderRadius: "var(--radius-sm)",
      color: "#fff",
      background: "var(--coral)",
      fontWeight: 800,
      whiteSpace: "nowrap",
      cursor: "pointer"
    }
  }, actionLabel));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/UploadBox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * UploadBox — dashed drop target for image upload. `variant="hand"` overlays the
 * hand-alignment guide outline so users line their palm up before shooting.
 * Visual only — wire a real <input type="file"> behind it in product code.
 */
function UploadBox({
  variant = "default",
  label = "上传图片",
  hint,
  guideSrc = "assets/hand-guide-outline.png",
  filled = false,
  style,
  children,
  ...rest
}) {
  if (variant === "hand") {
    return /*#__PURE__*/React.createElement("label", _extends({
      style: {
        position: "relative",
        display: "grid",
        placeItems: "center",
        minHeight: 116,
        overflow: "hidden",
        border: "1px dashed var(--line-dashed)",
        borderRadius: "var(--radius-md)",
        color: "var(--muted)",
        background: "var(--panel-warm)",
        cursor: "pointer",
        ...style
      }
    }, rest), /*#__PURE__*/React.createElement("img", {
      src: guideSrc,
      alt: "",
      style: {
        width: "88%",
        height: "92%",
        objectFit: "contain",
        opacity: 0.82,
        pointerEvents: "none"
      }
    }), /*#__PURE__*/React.createElement("small", {
      style: {
        position: "absolute",
        left: 8,
        right: 8,
        bottom: 7,
        padding: "4px 6px",
        borderRadius: 6,
        color: "var(--ink)",
        background: "rgba(255,255,255,0.82)",
        fontSize: 11,
        fontWeight: 800,
        textAlign: "center"
      }
    }, hint || "手掌对准线框拍摄"), children);
  }
  return /*#__PURE__*/React.createElement("label", _extends({
    style: {
      display: "grid",
      gap: 7,
      padding: 18,
      border: "1px dashed var(--line-dashed)",
      borderRadius: "var(--radius-md)",
      background: filled ? "var(--jade)" : "var(--panel-warm)",
      color: filled ? "#fff" : "var(--muted)",
      cursor: "pointer",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "grid",
      placeItems: "center",
      width: 34,
      height: 34,
      borderRadius: "var(--radius-md)",
      color: "#fff",
      background: "var(--coral)",
      fontSize: 22,
      lineHeight: 1
    }
  }, "\uFF0B"), /*#__PURE__*/React.createElement("strong", {
    style: {
      color: filled ? "#fff" : "var(--ink)",
      fontSize: 14
    }
  }, label), hint && /*#__PURE__*/React.createElement("small", {
    style: {
      color: filled ? "rgba(255,255,255,.85)" : "var(--muted)"
    }
  }, hint), children);
}
Object.assign(__ds_scope, { UploadBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/UploadBox.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Pill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Pill — filter chip. Inactive: white with hairline + muted text.
 * Active: charcoal fill, white text. Used in catalog filter groups.
 */
function Pill({
  active = false,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: 38,
      padding: "0 12px",
      border: active ? "1px solid var(--charcoal)" : "1px solid var(--line)",
      borderRadius: "var(--radius-sm)",
      color: active ? "#fff" : "var(--muted)",
      background: active ? "var(--charcoal)" : "rgba(255,255,255,0.78)",
      fontWeight: 800,
      fontSize: 13,
      fontFamily: "var(--font-sans)",
      lineHeight: 1.2,
      transition: "var(--transition-base)",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Pill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Pill.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SearchBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SearchBar — the catalog style search field. A rounded white input with a
 * leading ⌕ glyph (the product is icon-light, so the magnifier is typographic).
 */
function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = "搜索款式",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("form", _extends({
    onSubmit: e => {
      e.preventDefault();
      onSubmit && onSubmit(value);
    },
    style: {
      display: "grid",
      gridTemplateColumns: "auto minmax(0,1fr)",
      alignItems: "center",
      gap: 8,
      minHeight: 44,
      padding: "0 14px",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-md)",
      background: "rgba(255,255,255,0.86)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      color: "var(--muted)",
      fontSize: 17,
      lineHeight: 1
    }
  }, "\u2315"), /*#__PURE__*/React.createElement("input", {
    type: "search",
    value: value,
    onChange: e => onChange && onChange(e.target.value),
    placeholder: placeholder,
    style: {
      width: "100%",
      border: 0,
      outline: "none",
      background: "transparent",
      color: "var(--ink)",
      fontSize: 15
    }
  }));
}
Object.assign(__ds_scope, { SearchBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SearchBar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Tabs — segmented page nav living in the topbar. A rounded container holding
 * tab buttons; the active tab gets a charcoal fill.
 *
 * items: [{ id, label }]. value = active id. onChange(id).
 */
function Tabs({
  items = [],
  value,
  onChange,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist",
    style: {
      display: "inline-flex",
      gap: 8,
      padding: 4,
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-md)",
      background: "rgba(255,255,255,0.76)",
      ...style
    }
  }, rest), items.map(item => {
    const active = item.id === value;
    return /*#__PURE__*/React.createElement("button", {
      key: item.id,
      role: "tab",
      "aria-selected": active,
      onClick: () => onChange && onChange(item.id),
      style: {
        minHeight: 38,
        padding: "0 16px",
        border: 0,
        borderRadius: "var(--radius-sm)",
        color: active ? "#fff" : "var(--muted)",
        background: active ? "var(--charcoal)" : "transparent",
        fontWeight: 800,
        fontFamily: "var(--font-sans)",
        whiteSpace: "nowrap",
        transition: "var(--transition-base)"
      }
    }, item.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/tryon-website/AdvisorScreen.jsx
try { (() => {
// AdvisorScreen — AI nail advisor: chat panel on the left, memory / knowledge /
// shop-picks side panel on the right.
const {
  ChatBubble,
  Panel,
  Button,
  UploadBox,
  Badge
} = window.DesignSystem_65361f;
function AdvisorScreen({
  onConfirm
}) {
  const [messages, setMessages] = React.useState([{
    kind: "ai",
    text: "我会根据你的手部照片、肤色倾向、甲床长度、使用场景和店内款式库来推荐。你可以直接说：想要显白、不要太夸张、预算 200 左右。"
  }]);
  const [input, setInput] = React.useState("");
  const picks = window.NAIL_DATA.slice(0, 3);
  function send(text) {
    const t = (text || input).trim();
    if (!t) return;
    setMessages(m => [...m, {
      kind: "user",
      text: t
    }, {
      kind: "ai",
      text: "收到～根据你的需求，我先从店里挑了几款显白又稳的，右侧「当前可推荐」里可以直接加入我想做。"
    }]);
    setInput("");
  }
  const prompts = ["通勤显白", "可爱但稳", "猫眼预算", "黄皮冰透"];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1fr) 340px",
      gap: 22,
      alignItems: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      padding: 24,
      border: "1px solid var(--line)",
      borderRadius: 8,
      background: "rgba(255,255,255,0.9)",
      boxShadow: "var(--shadow-lg)",
      minHeight: 640
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "AI Nail Advisor"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "0 0 12px",
      fontSize: 38,
      maxWidth: 720
    }
  }, "\u667A\u80FD\u52A9\u624B"), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 760
    }
  }, "\u4E0A\u4F20\u624B\u90E8\u7167\u7247\uFF0C\u518D\u50CF\u804A\u5929\u4E00\u6837\u544A\u8BC9\u5B83\u9884\u7B97\u3001\u573A\u666F\u3001\u98CE\u683C\u3001\u987E\u8651\u548C\u559C\u597D\uFF0C\u5B83\u4F1A\u4ECE\u5E97\u5185\u6B3E\u5F0F\u5E93\u5E2E\u4F60\u9009\u3002"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flex: 1,
      flexDirection: "column",
      gap: 14,
      minHeight: 300,
      margin: "18px 0",
      padding: 18,
      overflowY: "auto",
      border: "1px solid var(--line)",
      borderRadius: 8,
      background: "linear-gradient(180deg, rgba(255,250,248,0.76), rgba(247,250,247,0.88)), #fff"
    }
  }, messages.map((m, i) => /*#__PURE__*/React.createElement(ChatBubble, {
    key: i,
    kind: m.kind
  }, m.text))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      marginBottom: 12
    }
  }, prompts.map(p => /*#__PURE__*/React.createElement("button", {
    key: p,
    onClick: () => send(p),
    style: {
      minHeight: 34,
      padding: "0 12px",
      border: "1px solid var(--line)",
      borderRadius: 8,
      color: "var(--muted)",
      background: "#fff",
      fontWeight: 700,
      cursor: "pointer"
    }
  }, p))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "150px minmax(0,1fr) auto",
      gap: 10,
      alignItems: "stretch"
    }
  }, /*#__PURE__*/React.createElement(UploadBox, {
    variant: "hand",
    guideSrc: "../../assets/hand-guide-outline.png"
  }), /*#__PURE__*/React.createElement("textarea", {
    value: input,
    onChange: e => setInput(e.target.value),
    rows: 2,
    placeholder: "\u544A\u8BC9 AI\uFF1A\u573A\u666F\u3001\u9884\u7B97\u3001\u559C\u6B22/\u4E0D\u559C\u6B22\u3001\u7532\u578B\u3001\u80A4\u8272\u987E\u8651...",
    style: {
      minHeight: 116,
      resize: "vertical",
      padding: 12,
      border: "1px solid var(--line)",
      borderRadius: 8,
      color: "var(--ink)",
      background: "#fff",
      font: "inherit",
      lineHeight: 1.55
    }
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "emphasis",
    onClick: () => send()
  }, "\u53D1\u9001"))), /*#__PURE__*/React.createElement("aside", {
    style: {
      display: "grid",
      alignContent: "start",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Panel, {
    pad: 18
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Memory Draft"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 12px"
    }
  }, "\u672C\u6B21\u5BF9\u8BDD\u8BB0\u5FC6"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8
    }
  }, ["待提取：肤色倾向", "待提取：甲型/甲床", "待提取：预算", "待提取：禁忌偏好"].map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    style: {
      padding: "7px 9px",
      borderRadius: 7,
      color: "#5d4f52",
      background: "var(--coral-tint)",
      fontSize: 12,
      fontWeight: 800
    }
  }, t)))), /*#__PURE__*/React.createElement(Panel, {
    pad: 18
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Shop Picks"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 12px"
    }
  }, "\u5F53\u524D\u53EF\u63A8\u8350"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: 10
    }
  }, picks.map(p => /*#__PURE__*/React.createElement("article", {
    key: p.id,
    style: {
      display: "grid",
      gridTemplateColumns: "64px minmax(0,1fr)",
      gap: 10,
      padding: 8,
      border: "1px solid var(--line)",
      borderRadius: 8,
      background: "var(--panel-warm)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: p.image,
    alt: p.name,
    style: {
      width: 64,
      height: 64,
      borderRadius: 7,
      objectFit: "cover"
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 4px",
      fontSize: 14
    }
  }, p.name), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 6px",
      fontSize: 12,
      lineHeight: 1.45,
      color: "var(--muted)"
    }
  }, p.category, " \xB7 \u70ED\u5EA6 ", p.heat, " \xB7 \xA5", p.price), /*#__PURE__*/React.createElement(Badge, {
    variant: "tint"
  }, "AI \u4F18\u5148\u63A8\u8350"))))))));
}
window.AdvisorScreen = AdvisorScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tryon-website/AdvisorScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/tryon-website/App.jsx
try { (() => {
// App — page switching + shared try-on session state for 指尖灵感 v1.0.1.
const {
  Toast,
  Button,
  Dialog
} = window.DesignSystem_65361f;
function uniqPush(list, item) {
  return list.some(x => x.id === item.id) ? list : [...list, item];
}
function App() {
  const [page, setPage] = React.useState("catalog");
  const [basket, setBasket] = React.useState(["cat-eye-diamond", "plain-water"]);
  const [wants, setWants] = React.useState([]);
  const [orders, setOrders] = React.useState([]);
  const [preview, setPreview] = React.useState(null);
  const [toast, setToast] = React.useState(null);
  const userId = "guest-nail-2026";
  function flash(message) {
    setToast(message);
    clearTimeout(flash._t);
    flash._t = setTimeout(() => setToast(null), 2600);
  }
  function toggle(id) {
    setBasket(b => b.includes(id) ? b.filter(x => x !== id) : b.length >= 4 ? b : [...b, id]);
  }
  function details(d) {
    if (d) setPreview(d);else setPage("style-library");
  }
  function want(d) {
    setWants(w => uniqPush(w, d));
    flash(`已加入「想做」：${d.name}`);
  }
  function confirm(d) {
    setOrders(o => uniqPush(o, d));
    setWants(w => w.filter(x => x.id !== d.id));
    setPreview(null);
    flash(`已确认做：${d.name}`);
  }
  function generate() {
    setPage("batch");
    flash(`一键试戴已生成 ${basket.length} 个结果`);
  }
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Topbar, {
    page: page,
    onPage: setPage,
    userId: userId
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      width: "min(1180px, calc(100% - 32px))",
      margin: "0 auto",
      padding: "26px 0 54px"
    }
  }, page === "catalog" && /*#__PURE__*/React.createElement(CatalogScreen, {
    basket: basket,
    onToggle: toggle,
    onDetails: details,
    onGenerate: generate,
    onAdvisor: () => setPage("recommend")
  }), page === "style-library" && /*#__PURE__*/React.createElement(StyleLibraryScreen, {
    basket: basket,
    onToggle: toggle,
    onPreview: setPreview
  }), page === "quick-try-on" && /*#__PURE__*/React.createElement(TryOnScreen, {
    mode: "quick",
    basket: basket,
    onGenerate: generate,
    onBrowse: () => setPage("style-library")
  }), page === "precise-try-on" && /*#__PURE__*/React.createElement(TryOnScreen, {
    mode: "precise",
    basket: basket,
    onGenerate: generate,
    onBrowse: () => setPage("style-library")
  }), page === "batch" && /*#__PURE__*/React.createElement(BatchResultsScreen, {
    basket: basket,
    onConfirm: confirm,
    onWant: want,
    onBack: () => setPage("style-library")
  }), page === "recommend" && /*#__PURE__*/React.createElement(AdvisorScreen, {
    onConfirm: confirm
  }), page === "want" && /*#__PURE__*/React.createElement(WantListScreen, {
    wants: wants,
    orders: orders,
    onConfirm: confirm
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      top: 76,
      right: 24,
      zIndex: 20
    }
  }, toast && /*#__PURE__*/React.createElement(Toast, {
    message: toast,
    actionLabel: "\u67E5\u770B",
    onAction: () => setPage("want")
  })), /*#__PURE__*/React.createElement(Dialog, {
    open: !!preview,
    onClose: () => setPreview(null)
  }, preview && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 24,
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: "hidden",
      minHeight: 300,
      borderRadius: 8
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: preview.image,
    alt: preview.name,
    style: {
      width: "100%",
      height: "100%",
      minHeight: 300,
      objectFit: "cover"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 10px",
      color: "var(--coral)",
      fontSize: 12,
      fontWeight: 800,
      letterSpacing: ".04em",
      textTransform: "uppercase"
    }
  }, "Instant Try-On"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 8px"
    }
  }, preview.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 12,
      color: "var(--muted)",
      fontSize: 13,
      fontWeight: 800
    }
  }, /*#__PURE__*/React.createElement("span", null, preview.category), /*#__PURE__*/React.createElement("span", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, "\u70ED\u5EA6 ", preview.heat), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--ink)"
    }
  }, "\xA5", preview.price)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14
    }
  }, preview.definition), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 12,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary",
    onClick: () => want(preview)
  }, "\u52A0\u5165\u60F3\u505A"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "primary",
    onClick: () => confirm(preview)
  }, "\u786E\u8BA4\u8981\u505A"))))));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tryon-website/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/tryon-website/BatchResultsScreen.jsx
try { (() => {
// BatchResultsScreen — batch try-on output grid.
const {
  Button,
  Tag
} = window.DesignSystem_65361f;
function BatchResultsScreen({
  basket,
  onConfirm,
  onWant,
  onBack
}) {
  const items = window.NAIL_DATA.filter(d => basket.includes(d.id));
  return /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      gap: 18,
      marginBottom: 20,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Batch Try-On"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "0 0 10px",
      fontSize: 42
    }
  }, "\u4E00\u952E\u8BD5\u6234\u7ED3\u679C"), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 640
    }
  }, "\u4ECE\u6B3E\u5F0F\u6982\u89C8\u6279\u91CF\u9009\u62E9\u540E\u751F\u6210\u7684\u8BD5\u6234\u7ED3\u679C\u3002\u6BCF\u4E2A\u6B3E\u5F0F\u72EC\u7ACB\u8BF7\u6C42\u751F\u6210\uFF0C\u8FD4\u56DE\u4E00\u5F20\u5C31\u5C55\u793A\u4E00\u5F20\u3002")), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: onBack
  }, "\u7EE7\u7EED\u9009\u6B3E")), items.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      minHeight: 240,
      border: "1px dashed var(--line-dashed)",
      borderRadius: 8,
      color: "var(--muted)",
      background: "rgba(255,255,255,0.72)",
      fontWeight: 800,
      textAlign: "center",
      padding: 24
    }
  }, "\u8FD8\u6CA1\u6709\u751F\u6210\u7ED3\u679C\u3002\u5148\u53BB\u300C\u6B3E\u5F0F\u6982\u89C8\u300D\u52A0\u5165\u591A\u4E2A\u6B3E\u5F0F\uFF0C\u518D\u70B9\u51FB\u300C\u4E00\u952E\u8BD5\u6234\u300D\u3002") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, minmax(0,1fr))",
      gap: 18
    }
  }, items.map(d => /*#__PURE__*/React.createElement("article", {
    key: d.id,
    style: {
      overflow: "hidden",
      border: "1px solid var(--line)",
      borderRadius: 8,
      background: "#fff",
      boxShadow: "var(--shadow-md)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      minHeight: 260,
      padding: 12,
      background: "var(--panel-warm)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: d.image,
    alt: d.name,
    style: {
      width: "100%",
      height: 280,
      borderRadius: 8,
      objectFit: "cover",
      background: "#fff"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 8px"
    }
  }, d.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(Tag, null, d.category), d.subTag && /*#__PURE__*/React.createElement(Tag, {
    variant: "sub"
  }, d.subTag)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 12px",
      fontSize: 13
    }
  }, "\u5DF2\u751F\u6210\u771F\u5B9E\u8BD5\u6234\u6548\u679C\u56FE\u3002"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "primary",
    onClick: () => onConfirm(d)
  }, "\u786E\u8BA4\u8981\u505A"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary",
    onClick: () => onWant(d)
  }, "\u6211\u60F3\u505A")))))));
}
window.BatchResultsScreen = BatchResultsScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tryon-website/BatchResultsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/tryon-website/CatalogScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// CatalogScreen — 首页: hero with search + theme chips, the 试戴会话 session
// panel, and the "先试这几款" Today-Picks grid. Matches 指尖灵感 v1.0.1.
const {
  NailCard,
  Pill,
  Button,
  SearchBar,
  ProgressBar,
  UploadBox,
  Tag
} = window.DesignSystem_65361f;
function Eyebrow({
  children,
  onDark
}) {
  return /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 10px",
      color: onDark ? "var(--eyebrow-on-dark)" : "var(--coral)",
      fontSize: 12,
      fontWeight: 800,
      letterSpacing: ".04em",
      textTransform: "uppercase"
    }
  }, children);
}
function TryOnSession({
  items,
  onGenerate,
  onAdvisor,
  onRemove
}) {
  const max = 4;
  const pct = Math.min(100, Math.round(items.length / max * 100));
  const ready = items.length > 0;
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      position: "sticky",
      top: 88,
      display: "grid",
      alignContent: "start",
      gap: 14,
      padding: 18,
      border: "1px solid var(--line)",
      borderRadius: 8,
      background: "rgba(255,255,255,0.92)",
      boxShadow: "var(--shadow-lg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: 18
    }
  }, "\u8BD5\u6234\u4F1A\u8BDD"), /*#__PURE__*/React.createElement("span", {
    style: {
      padding: "4px 9px",
      borderRadius: 999,
      background: "var(--coral-tint)",
      color: "var(--rosewood)",
      fontSize: 12,
      fontWeight: 800
    }
  }, "\u5DF2\u9009 ", items.length, " \u6B3E")), /*#__PURE__*/React.createElement(ProgressBar, {
    value: pct,
    label: ready ? "已选款式，上传手图后生成" : "上传手图并选款开始试戴"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: "var(--muted)",
      fontSize: 13,
      lineHeight: 1.55
    }
  }, "\u9009\u6B3E\u3001\u4E0A\u4F20\u624B\u56FE\u3001\u751F\u6210\u7ED3\u679C\u4F1A\u4E00\u76F4\u4FDD\u7559\u5728\u8FD9\u91CC\u3002"), items.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      minHeight: 84,
      border: "1px dashed var(--line-dashed)",
      borderRadius: 8,
      color: "var(--muted)",
      background: "var(--panel-warm)",
      fontSize: 13,
      fontWeight: 800,
      textAlign: "center",
      padding: 12
    }
  }, "\u8FD8\u6CA1\u6709\u52A0\u5165\u8BD5\u6234\u7684\u6B3E\u5F0F") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 8
    }
  }, items.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.id,
    onClick: () => onRemove(it.id),
    title: `移出 ${it.name}`,
    style: {
      position: "relative",
      aspectRatio: "1/1",
      border: 0,
      padding: 0,
      borderRadius: 7,
      overflow: "hidden",
      cursor: "pointer",
      background: "#f8e9e6"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: it.image,
    alt: it.name,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  })))), /*#__PURE__*/React.createElement(UploadBox, {
    variant: "hand",
    guideSrc: "../../assets/hand-guide-outline.png",
    hint: "\u4E0A\u4F20\u624B\u90E8\u7167\u7247"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "emphasis",
    fullWidth: true,
    disabled: !ready,
    onClick: onGenerate
  }, "\u4E00\u952E\u751F\u6210\u8BD5\u6234"), /*#__PURE__*/React.createElement("button", {
    onClick: onAdvisor,
    style: {
      minHeight: 38,
      border: "1px solid var(--line)",
      borderRadius: 8,
      background: "#fff",
      color: "var(--ink)",
      fontWeight: 800,
      cursor: "pointer"
    }
  }, "\u8BA9 AI \u5E2E\u6211\u9009\u6B3E\u5F0F"));
}
function CatalogScreen({
  basket,
  onToggle,
  onDetails,
  onGenerate,
  onAdvisor
}) {
  const [q, setQ] = React.useState("");
  const [theme, setTheme] = React.useState(null);
  const data = window.NAIL_DATA;
  const items = data.filter(d => basket.includes(d.id));
  const visible = data.filter(d => {
    if (q && !(d.name.includes(q) || (d.subTag || "").includes(q) || (d.category || "").includes(q))) return false;
    return true;
  });
  return /*#__PURE__*/React.createElement("section", {
    style: {
      display: "grid",
      gap: 26
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1.1fr) minmax(0,0.9fr)",
      gap: 0,
      overflow: "hidden",
      borderRadius: 8,
      boxShadow: "var(--shadow-xl)",
      background: "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "40px 36px",
      display: "grid",
      alignContent: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "AI Nail Try-On"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "0 0 10px",
      fontSize: "clamp(30px,3.4vw,44px)",
      lineHeight: 1.08
    }
  }, "\u5148\u6311 1-4 \u6B3E\uFF0C\u518D\u4E0A\u4F20\u624B\u56FE\u751F\u6210\u8BD5\u6234"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: 460
    }
  }, "\u6D4F\u89C8\u771F\u5B9E\u6B3E\u5F0F\u5E93\uFF0C\u6311\u51E0\u6B3E\u52A0\u5165\u8BD5\u6234\u4F1A\u8BDD\uFF0C\u4E0A\u4F20\u4E00\u5F20\u624B\u56FE\u5373\u53EF\u751F\u6210\u6548\u679C\u3002\u7ED3\u679C\u53EF\u76F4\u63A5\u52A0\u5165\u60F3\u505A\u6216\u786E\u8BA4\u505A\u3002")), /*#__PURE__*/React.createElement(SearchBar, {
    value: q,
    onChange: setQ,
    placeholder: "\u641C\u7D22\u6B3E\u5F0F\uFF0C\u5982 \u732B\u773C / \u663E\u767D / \u77ED\u7532"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8
    }
  }, window.NAIL_THEMES.map(t => /*#__PURE__*/React.createElement(Pill, {
    key: t,
    active: theme === t,
    onClick: () => {
      setTheme(theme === t ? null : t);
      setQ(theme === t ? "" : t.slice(0, 2));
    }
  }, t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      minHeight: 300
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/nail-hero.png",
    alt: "\u624B\u90E8\u7F8E\u7532\u8BD5\u6234\u793A\u4F8B",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "minmax(0,1fr) 320px",
      gap: 22,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      gap: 16,
      marginBottom: 16,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Today Picks"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0
    }
  }, "\u5148\u8BD5\u8FD9\u51E0\u6B3E")), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    onClick: () => onDetails()
  }, "\u8FDB\u5165\u6B3E\u5F0F\u5E93")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
      gap: 16
    }
  }, visible.map(d => /*#__PURE__*/React.createElement(NailCard, _extends({
    key: d.id
  }, d, {
    selected: basket.includes(d.id),
    onTryOn: () => onToggle(d.id),
    onDetails: () => onDetails(d),
    onPreview: () => onDetails(d)
  }))))), /*#__PURE__*/React.createElement(TryOnSession, {
    items: items,
    onGenerate: onGenerate,
    onAdvisor: onAdvisor,
    onRemove: onToggle
  })));
}
window.CatalogScreen = CatalogScreen;
window.Eyebrow = Eyebrow;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tryon-website/CatalogScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/tryon-website/StyleLibraryScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// StyleLibraryScreen — 款式库: search-free full grid with category filter pills.
const {
  NailCard,
  Pill,
  Button
} = window.DesignSystem_65361f;
function StyleLibraryScreen({
  basket,
  onToggle,
  onPreview
}) {
  const [cat, setCat] = React.useState("全部");
  const cats = ["全部", ...Array.from(new Set(window.NAIL_DATA.map(d => d.category)))];
  const visible = cat === "全部" ? window.NAIL_DATA : window.NAIL_DATA.filter(d => d.category === cat);
  return /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Style Library"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "0 0 10px",
      fontSize: 38
    }
  }, "\u6B3E\u5F0F\u5E93"), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 640
    }
  }, "\u5E97\u5185\u5168\u90E8\u771F\u5B9E\u6B3E\u5F0F\u7B14\u8BB0\uFF0C\u6309\u98CE\u683C\u7B5B\u9009\u3002\u70B9\u56FE\u770B\u8BE6\u60C5\uFF0C\u6216\u76F4\u63A5\u52A0\u5165\u8BD5\u6234\u4F1A\u8BDD\u3002")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      marginBottom: 16
    }
  }, cats.map(c => /*#__PURE__*/React.createElement(Pill, {
    key: c,
    active: cat === c,
    onClick: () => setCat(c)
  }, c))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
      gap: 16
    }
  }, visible.map(d => /*#__PURE__*/React.createElement(NailCard, _extends({
    key: d.id
  }, d, {
    selected: basket.includes(d.id),
    onTryOn: () => onToggle(d.id),
    onDetails: () => onPreview(d),
    onPreview: () => onPreview(d)
  })))));
}
window.StyleLibraryScreen = StyleLibraryScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tryon-website/StyleLibraryScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/tryon-website/Topbar.jsx
try { (() => {
// Topbar — sticky frosted header: versioned brand, text-link nav (7 routes),
// guest user chip. Matches 指尖灵感 v1.0.1.
function Topbar({
  page,
  onPage,
  loggedIn,
  userId
}) {
  const nav = window.NAIL_NAV;
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 10,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 18,
      padding: "12px 28px",
      borderBottom: "1px solid rgba(232,224,222,0.84)",
      background: "rgba(255,250,248,0.88)",
      backdropFilter: "blur(18px)"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onPage("catalog");
    },
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      color: "var(--ink)",
      fontWeight: 800,
      textDecoration: "none",
      whiteSpace: "nowrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 26,
      height: 26,
      borderRadius: 7,
      background: "var(--grad-spectrum)",
      boxShadow: "inset 0 0 0 4px rgba(255,255,255,0.55)"
    }
  }), /*#__PURE__*/React.createElement("span", null, "\u6307\u5C16\u7075\u611F"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--muted)",
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      fontWeight: 700
    }
  }, "v1.0.1")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 4,
      justifyContent: "center",
      flex: 1
    }
  }, nav.map(n => {
    const active = n.id === page;
    return /*#__PURE__*/React.createElement("button", {
      key: n.id,
      onClick: () => onPage(n.id),
      title: n.route,
      style: {
        minHeight: 36,
        padding: "0 12px",
        border: 0,
        borderRadius: 7,
        color: active ? "#fff" : "var(--muted)",
        background: active ? "var(--charcoal)" : "transparent",
        fontWeight: 800,
        fontSize: 14,
        whiteSpace: "nowrap",
        transition: "var(--transition-base)"
      }
    }, n.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      minHeight: 40,
      padding: "5px 8px 5px 12px",
      border: "1px solid var(--line)",
      borderRadius: 8,
      background: "rgba(255,255,255,0.78)",
      whiteSpace: "nowrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--muted)",
      fontSize: 12,
      fontWeight: 800
    }
  }, "\u533F\u540D\u7528\u6237"), /*#__PURE__*/React.createElement("strong", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 12
    }
  }, userId), /*#__PURE__*/React.createElement("button", {
    onClick: () => onPage("recommend"),
    style: {
      minHeight: 28,
      padding: "0 10px",
      border: 0,
      borderRadius: 7,
      color: "#fff",
      background: "var(--jade)",
      fontSize: 12,
      fontWeight: 800,
      cursor: "pointer"
    }
  }, "\u6A21\u62DF\u767B\u5F55")));
}
window.Topbar = Topbar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tryon-website/Topbar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/tryon-website/TryOnScreen.jsx
try { (() => {
// TryOnScreen — shared shell for 高仿真试戴 (quick) and 定制试戴 (precise).
// quick = upload hand + chosen styles → realistic render.
// precise = same, plus a custom-request note for bespoke tweaks.
const {
  UploadBox,
  ProgressBar,
  Button,
  Tag
} = window.DesignSystem_65361f;
function TryOnScreen({
  mode,
  basket,
  onGenerate,
  onBrowse
}) {
  const isPrecise = mode === "precise";
  const items = window.NAIL_DATA.filter(d => basket.includes(d.id));
  const [note, setNote] = React.useState("");
  const pct = Math.min(100, Math.round(items.length / 4 * 100));
  return /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, isPrecise ? "Precise Try-On" : "Hyper-Real Try-On"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "0 0 10px",
      fontSize: 38
    }
  }, isPrecise ? "定制试戴" : "高仿真试戴"), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 660
    }
  }, isPrecise ? "在高仿真基础上，补充你的定制需求（改色、换图案、加钻），生成更贴合的专属效果。" : "上传一张清晰手图，对选中的款式生成接近真实上手的高仿真试戴效果。")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "320px minmax(0,1fr)",
      gap: 22,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: 14,
      padding: 18,
      border: "1px solid var(--line)",
      borderRadius: 8,
      background: "rgba(255,255,255,0.92)",
      boxShadow: "var(--shadow-lg)"
    }
  }, /*#__PURE__*/React.createElement(UploadBox, {
    variant: "hand",
    guideSrc: "../../assets/hand-guide-outline.png",
    hint: "\u624B\u638C\u5BF9\u51C6\u7EBF\u6846\u62CD\u6444"
  }), /*#__PURE__*/React.createElement(ProgressBar, {
    value: pct,
    label: items.length ? `已选 ${items.length} 款` : "先去款式库选款"
  }), isPrecise && /*#__PURE__*/React.createElement("textarea", {
    value: note,
    onChange: e => setNote(e.target.value),
    rows: 3,
    placeholder: "\u5B9A\u5236\u9700\u6C42\uFF1A\u4F8B\u5982\u628A\u732B\u773C\u6362\u6210\u5976\u8336\u8272\u3001\u7B2C 4 \u6307\u52A0\u4E00\u9897\u94BB...",
    style: {
      resize: "vertical",
      minHeight: 84,
      padding: 12,
      border: "1px solid var(--line)",
      borderRadius: 8,
      font: "inherit",
      lineHeight: 1.55
    }
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "emphasis",
    fullWidth: true,
    disabled: !items.length,
    onClick: onGenerate
  }, "\u751F\u6210\u8BD5\u6234\u6548\u679C"), /*#__PURE__*/React.createElement("button", {
    onClick: onBrowse,
    style: {
      minHeight: 38,
      border: "1px solid var(--line)",
      borderRadius: 8,
      background: "#fff",
      color: "var(--ink)",
      fontWeight: 800,
      cursor: "pointer"
    }
  }, "\u53BB\u6B3E\u5F0F\u5E93\u9009\u6B3E")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 12px",
      fontSize: 20
    }
  }, "\u672C\u6B21\u9009\u4E2D\uFF08", items.length, "/4\uFF09"), items.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      minHeight: 200,
      border: "1px dashed var(--line-dashed)",
      borderRadius: 8,
      color: "var(--muted)",
      background: "rgba(255,255,255,0.72)",
      fontWeight: 800,
      textAlign: "center",
      padding: 24
    }
  }, "\u8FD8\u6CA1\u6709\u9009\u4E2D\u6B3E\u5F0F\uFF0C\u5148\u53BB\u6B3E\u5F0F\u5E93\u6311 1-4 \u6B3E\u3002") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))",
      gap: 16
    }
  }, items.map(d => /*#__PURE__*/React.createElement("article", {
    key: d.id,
    style: {
      overflow: "hidden",
      border: "1px solid var(--line)",
      borderRadius: 8,
      background: "#fff",
      boxShadow: "var(--shadow-md)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: d.image,
    alt: d.name,
    style: {
      width: "100%",
      height: 180,
      objectFit: "cover"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 6px",
      fontSize: 16
    }
  }, d.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      color: "var(--muted)",
      fontSize: 13,
      fontWeight: 800
    }
  }, /*#__PURE__*/React.createElement(Tag, null, d.category), /*#__PURE__*/React.createElement("span", null, "\xB7"), /*#__PURE__*/React.createElement("span", null, "\u70ED\u5EA6 ", d.heat)))))))));
}
window.TryOnScreen = TryOnScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tryon-website/TryOnScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/tryon-website/WantListScreen.jsx
try { (() => {
// WantListScreen — two intent pools: 我想做 (candidates) and 已确认做 (orders).
const {
  Button
} = window.DesignSystem_65361f;
function IntentCard({
  item,
  action
}) {
  return /*#__PURE__*/React.createElement("article", {
    style: {
      overflow: "hidden",
      border: "1px solid var(--line)",
      borderRadius: 8,
      background: "#fff",
      boxShadow: "var(--shadow-md)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      minHeight: 200,
      background: "var(--panel-warm)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: item.image,
    alt: item.name,
    style: {
      width: "100%",
      height: 220,
      objectFit: "cover"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 8px"
    }
  }, item.name), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 12px",
      fontSize: 13
    }
  }, item.note), action));
}
function Column({
  title,
  sub,
  items,
  empty,
  renderAction
}) {
  return /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "0 0 4px"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 14px"
    }
  }, sub), items.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      minHeight: 200,
      border: "1px dashed var(--line-dashed)",
      borderRadius: 8,
      color: "var(--muted)",
      background: "rgba(255,255,255,0.72)",
      fontWeight: 800,
      textAlign: "center",
      padding: 20
    }
  }, empty) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gap: 16
    }
  }, items.map(it => /*#__PURE__*/React.createElement(IntentCard, {
    key: it.id,
    item: it,
    action: renderAction(it)
  }))));
}
function WantListScreen({
  wants,
  orders,
  onConfirm
}) {
  return /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Want To Do"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: "0 0 10px",
      fontSize: 42
    }
  }, "\u6211\u60F3\u505A / \u786E\u8BA4\u505A"), /*#__PURE__*/React.createElement("p", {
    style: {
      maxWidth: 720
    }
  }, "\u5019\u9009\u610F\u5411\u6C60\u4E0E\u9884\u7EA6\u6210\u4EA4\u6C60\u3002\u53EF\u4ECE\u6B3E\u5F0F\u5361\u7247\u3001\u8BE6\u60C5\u9875\u6216\u8BD5\u6234\u7ED3\u679C\u76F4\u63A5\u786E\u8BA4\u8981\u505A\uFF0C\u51CF\u5C11\u51B3\u7B56\u6B65\u9AA4\u3002")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(2, minmax(0,1fr))",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Column, {
    title: "\u6211\u60F3\u505A",
    sub: "\u5DF2\u52A0\u5165\u5019\u9009\uFF0C\u9002\u5408\u7A0D\u540E\u6BD4\u8F83\u540E\u518D\u786E\u8BA4\u3002",
    items: wants.map(w => ({
      ...w,
      note: "强意向加购"
    })),
    empty: "\u8FD8\u6CA1\u6709\u300C\u6211\u60F3\u505A\u300D\u7684\u6B3E\u5F0F\u3002\u53EF\u4ECE\u6B3E\u5F0F\u6982\u89C8\u3001\u8BE6\u60C5\u6216\u4E00\u952E\u8BD5\u6234\u7ED3\u679C\u52A0\u5165\u3002",
    renderAction: it => /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "primary",
      onClick: () => onConfirm(it)
    }, "\u786E\u8BA4\u505A/\u4E0B\u5355")
  }), /*#__PURE__*/React.createElement(Column, {
    title: "\u5DF2\u786E\u8BA4\u505A",
    sub: "MVP \u9636\u6BB5\u9ED8\u8BA4\u4EE3\u8868\u9884\u7EA6\u6210\u4EA4\u3002",
    items: orders.map(o => ({
      ...o,
      note: "预约成交 · 金额模拟 ¥198"
    })),
    empty: "\u8FD8\u6CA1\u6709\u786E\u8BA4\u505A\u7684\u9884\u7EA6\u6210\u4EA4\u3002",
    renderAction: () => /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--jade)",
        fontSize: 13,
        fontWeight: 800
      }
    }, "\u5DF2\u786E\u8BA4\u505A \u2713")
  })));
}
window.WantListScreen = WantListScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tryon-website/WantListScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/tryon-website/data.js
try { (() => {
// 指尖灵感 v1.0.1 — demo catalog data, matching the live /user/catalog "先试这几款".
// Cards carry a category, price (¥), sub-tag and 热度 (heat) score.
window.NAIL_DATA = [{
  id: "cat-eye-diamond",
  name: "璀璨猫眼钻饰美甲",
  category: "猫眼",
  price: 213,
  subTag: "钻饰",
  heat: 95,
  image: "../../assets/nail-cat-eye.jpg",
  definition: "深蓝猫眼叠钻饰点缀，光泽随光线流动，贵气又有记忆点，适合想要焦点感的场合。",
  review: {
    name: "打工人小周",
    likes: 208,
    text: "自然光下的猫眼光泽感绝了，不浮夸但很有细节。"
  }
}, {
  id: "plain-water",
  name: "白开水美甲",
  category: "冰透",
  price: 150,
  subTag: "显白",
  heat: 94,
  image: "../../assets/nail-ice.jpg",
  definition: "冰透裸粉叠奶白，干净到像白开水，伪素颜显白，见家长面试都不踩雷。",
  review: {
    name: "面试刚需选手",
    likes: 86,
    text: "伪素颜美甲天花板，干净又显白。"
  }
}, {
  id: "baby-blue-cat-eye",
  name: "baby蓝猫眼夏日甲",
  category: "猫眼",
  price: 138,
  subTag: "夏日",
  heat: 94,
  image: "../../assets/nail-gradient.jpg",
  definition: "baby 蓝猫眼配清透底，像夏日海面的光，清爽减龄，短甲也好看。"
}, {
  id: "oil-paint-handpaint",
  name: "抽象油画手绘美甲",
  category: "手绘",
  price: 183,
  subTag: "显白",
  heat: 92,
  image: "../../assets/nail-cute.jpg",
  definition: "奶杏底搭抽象油画手绘笔触，文艺又显白，独一无二的小众感。",
  review: {
    name: "奶糖不加冰",
    likes: 312,
    text: "手绘笔触超细腻，上班做完全不突兀。"
  }
}, {
  id: "lime-star-moon",
  name: "青柠星月猫眼",
  category: "猫眼",
  price: 178,
  subTag: "星月",
  heat: 91,
  image: "../../assets/nail-cat-eye.jpg",
  definition: "冰透裸粉叠青柠绿猫眼，配鎏金星月线条，清透又贵气，通勤也不夸张。"
}, {
  id: "premium-six",
  name: "高级感美甲六选一",
  category: "高级感",
  price: 150,
  subTag: "显白",
  heat: 91,
  image: "../../assets/nail-ice.jpg",
  definition: "六款高级感配色任选，低饱和裸调显白，气质通勤首选。"
}];

// Top-level routes mirror the live nav (指尖灵感 v1.0.1).
window.NAIL_NAV = [{
  id: "catalog",
  label: "首页",
  route: "/user/catalog"
}, {
  id: "style-library",
  label: "款式库",
  route: "/user/style-library"
}, {
  id: "quick-try-on",
  label: "高仿真试戴",
  route: "/user/quick-try-on"
}, {
  id: "precise-try-on",
  label: "定制试戴",
  route: "/user/precise-try-on"
}, {
  id: "batch",
  label: "一键试戴结果",
  route: "/user/batch-results"
}, {
  id: "recommend",
  label: "智能助手",
  route: "/user/recommend"
}, {
  id: "want",
  label: "我的",
  route: "/user/want-list"
}];

// Theme preset chips (semantic combos), distinct from single-category filters.
window.NAIL_THEMES = ["猫眼显白", "通勤短甲", "冰透干净", "可爱手绘"];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/tryon-website/data.js", error: String((e && e.message) || e) }); }

__ds_ns.ChatBubble = __ds_scope.ChatBubble;

__ds_ns.NailCard = __ds_scope.NailCard;

__ds_ns.Panel = __ds_scope.Panel;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.UploadBox = __ds_scope.UploadBox;

__ds_ns.Pill = __ds_scope.Pill;

__ds_ns.SearchBar = __ds_scope.SearchBar;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
