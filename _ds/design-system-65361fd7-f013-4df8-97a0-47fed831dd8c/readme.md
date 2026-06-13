# 指尖灵感 (Fingertip Inspiration) — Design System

A design system for an **AI nail try-on website**. The product lets a salon's
customers browse real nail-art "notes," try styles on a photo of their own hand
with one tap, chat with an AI nail advisor, and sink toward a booking — all in a
warm, gentle, refined interface that feels like a skilled manicurist: 细腻而不浮夸,
有审美但务实 (delicate but never showy; tasteful yet practical).

> Tagline in the product: **先看款式，再点图试戴** — "See the styles first, then tap to try them on."

## What this system covers

The source codebase ships two products. This system focuses on the one the
company cares about — the **customer-facing try-on website** (`user-client`,
live at `/user/...`, currently **v1.0.1**):

- **首页 Home** (`/user/catalog`) — hero with style search + theme presets, a
  persistent **试戴会话 (try-on session)** panel, and a “先试这几款” Today-Picks grid.
- **款式库 Style library** (`/user/style-library`) — the full catalog with
  category filters; each card shows category, price (¥), a sub-tag and a 热度 score.
- **高仿真试戴 Hyper-real try-on** (`/user/quick-try-on`) — upload a hand photo, pick
  1–4 styles, generate realistic on-hand results.
- **定制试戴 Precise/custom try-on** (`/user/precise-try-on`) — same, plus a custom
  request note (recolor, swap pattern, add gems).
- **一键试戴结果 Batch results** (`/user/batch-results`) — batch try-on output, one card per style.
- **智能助手 AI assistant** (`/user/recommend`) — chat your budget, scene, skin-tone
  worries and taboos; the AI recommends in-store styles.
- **我的 Mine** (`/user/want-list`) — a “want to do” candidate pool and a booking/order pool.

A second product exists in the repo — a **Vue + Element Plus operations dashboard**
(`admin-ops`: daily report, hot/cold trends, style & recommendation-slot
management, an AI ops assistant). It shares this palette and shadow system but is
not recreated here. Ask if you'd like an ops-dashboard UI kit added.

## Sources

This system was reverse-engineered from real product code. Explore these to go deeper:

- **GitHub — primary source:** [`1418731519shuer/nail`](https://github.com/1418731519shuer/nail)
  - `user-client/public/index.html` + `public/client/styles/pages.css` — the visual source of truth (tokens, components, layouts here are lifted from these).
  - `user-client/public/client/main.js` — catalog data (`nailStyleDB`), copy, interaction logic, analytics events.
  - `PRODUCT.md` — brand personality, design principles, anti-references, a11y targets.
  - `README.md` — full architecture, API contracts, metrics & recommendation-slot logic.
- **Related repos (not imported, for reference):** `Arpelicy/nail_yonghuduan` (user-side design drafts), `Arpelicy/nail_doc` (product docs), `Arpelicy/nail_xiaoshongshu`.
- **Design intent note from the brief:** "参考 Claude 网页 UI 设计思路" — borrow Claude's
  calm, warm, generous-whitespace approach (which dovetails with this brand's own
  warm-paper palette). We did *not* copy any Claude UI; we applied the *approach*.

Assume the reader may not have access to the above — everything needed to design
on-brand is captured in this system.

---

## CONTENT FUNDAMENTALS

How 指尖灵感 writes. Copy is **Simplified Chinese first**, warm and conversational,
like a trusted manicurist talking you through options — never corporate, never cold.

- **Voice & person.** Speaks *to* the customer as **你** ("告诉 AI：场景、预算...",
  "适合你试试"). Refers to the AI as a 顾问 (advisor) that "我会根据你的手部照片…来推荐"
  — warm first person, not a faceless system.
- **Tone.** Friendly, reassuring, lightly playful. It names real worries out loud —
  显白 (looks fair-skinned), 不要太夸张 (not too flashy), 黄皮 (yellow undertone),
  手绘翻车 (hand-paint gone wrong), 长出来分层 (regrowth showing) — and answers them.
- **Reviews are candid, not cherry-picked.** User notes include honest cautions:
  "猫眼款的光泽感会随时间变淡，2-3 周就没那么亮了，介意慎做". This honesty *is* the brand.
- **Casing.** Chinese headings carry the weight. Short **UPPERCASE Latin eyebrows**
  label sections in English — `AI NAIL TRY-ON`, `STYLE LIBRARY`, `TODAY PICKS`,
  `HYPER-REAL TRY-ON`, `PRECISE TRY-ON`, `BATCH TRY-ON`, `AI NAIL ADVISOR`,
  `WANT TO DO`, `INSTANT TRY-ON`, `MEMORY DRAFT`, `SHOP PICKS`.
- **Numbers tell a soft story.** Each style now shows a **price (¥)** and a **热度
  (heat) score** (e.g. “钻饰 · 热度 95”, “¥213”) — concrete, commerce-like, still
  human. Likes/ratings/reviews live on the deeper style-library detail view. The
  cold/hot scoring engine stays backstage; customers see natural labels:
  今日精选 / 先试这几款 / 热度 NN / 适合你试试 / 正在流行.
- **Button copy is a verb + intent.** 加入一键试戴 · 一键生成试戴 · 生成试戴效果 ·
  详情 · 加入想做 · 确认要做 · 让 AI 帮我选款式 · 模拟登录 · 进入款式库. Direct,
  short, action-led.
- **No emoji.** The product uses none in its UI; neither should on-brand work.
  Warmth comes from color, imagery and wording, not emoji.

---

## VISUAL FOUNDATIONS

**Overall vibe.** Warm, feminine, refined, calm. Cream paper everywhere; coral
leads; jade and gold accent; charcoal anchors. Nothing harsh, nothing neon,
nothing industrial. Generous whitespace and soft elevation give it room to breathe.

- **Color.** Coral `#d94f55` is the brand lead (eyebrows, the single hottest CTA,
  the review left-rule). Jade `#6c9a8b` is the supporting/positive/"selected" color
  (AI avatar, success). Plum `#7c4d66` and gold `#c49a4d` accent. Charcoal `#34313a`
  anchors primary buttons, the active tab and table heads. Text runs ink `#221f26` →
  ink-soft `#4d454b` → muted `#6f6874`, with rosewood `#7a5257` for review names &
  marketing lines. See `tokens/colors.css`.
- **Backgrounds.** Never flat white. Pages sit on a **layered warm wash**
  (`--bg-field`): a paper→sage vertical gradient plus two faint radial glows — coral
  top-left, jade top-right. Cards are white; insets are warm paper `#fffaf8`.
  Imagery is the only full-bleed background (the catalog hero).
- **Type.** Native CJK system stack (PingFang SC / Microsoft YaHei) — instant load,
  crisp Chinese. Weight **800** does almost all UI emphasis. Hero `clamp(34→60px)`,
  page h1 38px, h2 24px, card title 18px, body 15px/1.7, meta 13px. Monospace
  (Consolas) for IDs, API paths, schema fields, bbox coords. See `tokens/typography.css`.
- **Spacing & layout.** ~8px rhythm; 14–24px panel padding; a centered
  `min(1180px, 100%-32px)` content column; sticky frosted topbar. Touch targets
  ≥44px (primary) / 34px (dense chips). See `tokens/spacing.css`.
- **Corner radii.** **8px is the default** for nearly everything (cards, panels,
  buttons, inputs, dialogs). Pills & tabs 7px. Badges & progress tracks fully round
  (999px). The catalog thumbnail uses an **organic nail-tip radius**
  `80px 80px 34px 34px`. Embedded try-on frame 26px.
- **Shadows.** Always **soft and warm-tinted** — `rgba(47,36,38,…)`, never grey,
  never hard. Scale: cards `0 12px 36px /.08`; panels `0 14px 45px /.08`; hero,
  dialog & data-hero `0 22px 70px /.13`. See `tokens/effects.css`.
- **Cards.** White surface, 1px `#e8e0de` hairline border, 8px radius, soft shadow.
  Catalog cards add a square photo thumb on top; peek-slot cards get a faint
  paper→blush gradient. Reviews are a coral-tinted block with a 3px coral left-rule.
- **Borders & rules.** Hairline `1px #e8e0de` for structure; `1px dashed #cdbfba`
  for upload targets & empty states; `3px solid coral` left-rule for reviews.
- **Transparency & blur.** The topbar and toasts are frosted —
  `rgba(255,250,248,0.88)` + `blur(18px)`. Filter panels & chips use 0.7–0.86 white
  over the warm field so the glow shows through.
- **Hover / press.** Card thumbnails zoom gently (`scale(1.04)`, 0.24s ease).
  Buttons & pills transition `all 0.2s ease`; active filter pills/tabs flip to a
  charcoal fill; "selected" try-on buttons flip to jade. Disabled = `opacity .45`,
  `not-allowed`. No bounces, no springy motion.
- **Animation.** Restrained. Short eased transitions (0.2–0.28s). The one ambient
  loop is the recommendation **scan line** (a jade glowing bar sweeping a grid,
  3s ease-in-out). A `prefers-reduced-motion` guard ships in `tokens/base.css`.
- **Gradients (decorative, used sparingly).** The brand mark is a conic spectrum
  (coral→gold→jade→plum). The batch progress bar sweeps coral→gold→jade. That's it —
  no purple/blue tech gradients, no gradient text.
- **Imagery mood.** Warm and tactile: real hands on cream/silk grounds, soft natural
  light, coral / jade / milky / gold-gilt nails, fine gold-foil flecks. Cool, neon,
  or high-contrast b&w imagery is off-brand. See `assets/`.

**Accessibility.** Target WCAG AA, text contrast ≥4.5:1, ≥44px interactive targets,
and a reduced-motion alternative for every animation (per `PRODUCT.md`).

---

## ICONOGRAPHY

指尖灵感 is **deliberately icon-light** — the source product ships almost no icon set,
and that restraint is part of its calm, photo-led character. Don't add an icon
system where the brand doesn't use one.

- **No icon font, no SVG icon library, no sprite** in the source. Meaning is carried
  by **photography, color and words**, not glyphs.
- **The few "icons" that exist are typographic / CSS:** a `＋` plus glyph in the
  coral upload chip, an `✕` close glyph on dialogs, the small "试戴" text chip over
  each thumbnail, and a **CSS-drawn hand** (the scan placeholder). The brand mark is
  a pure CSS **conic-gradient square** with an inset white ring — no logo file.
- **The one real image asset used as UI** is `assets/hand-guide-outline.png` — a
  hand-alignment outline overlaid on the camera/upload chip so users line up their
  palm. Use it (via `UploadBox variant="hand"`) rather than drawing a hand.
- **No emoji**, no Unicode dingbats as decoration.
- **If you genuinely need icons** for a new surface, reach for a **thin-stroke,
  rounded** set (e.g. Lucide / Phosphor light) at ~1.5px stroke in `--muted` or
  `--ink`, sized 18–20px — it'll sit closest to this gentle aesthetic. **Flag any
  such addition as a substitution**, since it's not in the source product.

---

## Index / manifest

Root:
- `styles.css` — global entry; `@import`s the token files below. **Consumers link this.**
- `readme.md` — this guide.
- `SKILL.md` — Agent-Skills front-matter wrapper.

`tokens/` (all reachable from `styles.css`):
- `colors.css` · `typography.css` · `spacing.css` · `effects.css` · `base.css`

`guidelines/` — foundation specimen cards (Design System tab):
- Colors: brand accents, ink & text, surfaces & tints, page field
- Type: display & headings, body/meta/eyebrow, monospace
- Spacing: scale, corner radii, elevation, borders & rules
- Brand: logo & wordmark, decorative gradients, imagery mood

`components/` — reusable React primitives (`window.DesignSystem_65361f`):
- `core/` — **Button**, **Tag**, **Badge**, **Avatar**
- `navigation/` — **Tabs**, **Pill**, **SearchBar**
- `content/` — **Panel**, **NailCard**, **ChatBubble**
- `forms/` — **UploadBox**
- `feedback/` — **Toast**, **ProgressBar**, **Dialog**

`ui_kits/`:
- `tryon-website/` — interactive recreation of the customer try-on website
  (首页 · 款式库 · 高仿真/定制试戴 · 一键试戴结果 · 智能助手 · 我的). See its `README.md`.

`assets/` — `nail-hero.png`, `nail-cute.jpg`, `nail-cat-eye.jpg`, `nail-gradient.jpg`,
`nail-ice.jpg`, `hand-guide-outline.png`.

> **Fonts:** the system intentionally uses **CJK system fonts** (PingFang SC /
> Microsoft YaHei), matching the source product — there are no webfont binaries to
> ship. If you want a branded webfont instead, send the files and we'll wire
> `@font-face` rules.
