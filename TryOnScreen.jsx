// TryOnScreen v2 — 高仿真试戴 + 定制试戴, redesigned for visual parity with the
// rest of the 指尖灵感 v1.0.1 UI. Layout: page header → two-column hero panel
// (upload + controls left · selected styles right) → results section below.
const { UploadBox, ProgressBar, Button, Tag } = window.DesignSystem_65361f;

function TryOnScreen({ mode, basket, onToggle, onGenerate, onBrowse }) {
  const isPrecise = mode === "precise";
  const items = window.NAIL_DATA.filter((d) => basket.includes(d.id));
  const [note, setNote] = React.useState("");
  const [handUploaded, setHandUploaded] = React.useState(false);
  const [keepShape, setKeepShape] = React.useState(false);
  const [generating, setGenerating] = React.useState(false);

  const styleReady = items.length > 0;
  const pct = (styleReady ? 50 : 0) + (handUploaded ? 50 : 0);
  const statusLabel = !styleReady
    ? "先去款式库选 1–4 款"
    : !handUploaded
    ? "已选款式，上传手图后即可生成"
    : "已就绪，点击生成试戴效果";

  function handleGenerate() {
    if (!styleReady) return;
    setGenerating(true);
    setTimeout(() => { setGenerating(false); onGenerate(); }, 1800);
  }

  const emptySlots = Math.max(0, 4 - items.length);

  // ── shared label style ──────────────────────────────────────────────────────
  const sectionLabel = { margin: "0 0 12px", fontWeight: 800, fontSize: 15, color: "var(--ink)" };

  return (
    <section style={{ display: "grid", gap: 22 }}>

      {/* ── Page header ── */}
      <div>
        <p style={{ margin: "0 0 10px", color: "var(--coral)", fontSize: 12, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase" }}>
          {isPrecise ? "Precise Try-On" : "Hyper-Real Try-On"}
        </p>
        <h1 style={{ margin: "0 0 8px", fontSize: 38 }}>
          {isPrecise ? "定制试戴" : "高仿真试戴"}
        </h1>
        <p style={{ maxWidth: 560, margin: 0, color: "var(--ink-soft)", lineHeight: 1.7 }}>
          {isPrecise
            ? "在高仿真基础上，补充你的定制需求（改色、换图案、加钻），生成更贴合的专属效果。"
            : "上传一张清晰手图，对选中的 1–4 款款式生成接近真实上手的高仿真试戴效果。"}
        </p>
      </div>

      {/* ── Hero panel: left = upload/controls, right = selected styles ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "minmax(0,1.1fr) minmax(0,0.9fr)",
        overflow: "hidden",
        borderRadius: 8,
        border: "1px solid var(--line)",
        background: "#fff",
        boxShadow: "var(--shadow-xl)",
      }}>

        {/* LEFT — upload + settings + generate */}
        <div style={{ padding: "36px 36px", display: "grid", gap: 22, alignContent: "start", borderRight: "1px solid var(--line)" }}>

          {/* Hand upload */}
          <div>
            <p style={{ ...sectionLabel }}>
              手图上传
              {handUploaded && (
                <span style={{ marginLeft: 10, padding: "2px 9px", borderRadius: 999, background: "rgba(108,154,139,0.14)", color: "var(--jade)", fontSize: 12, fontWeight: 800 }}>
                  已上传 ✓
                </span>
              )}
            </p>
            <div onClick={() => setHandUploaded((v) => !v)} style={{ cursor: "pointer" }}>
              <UploadBox
                variant="hand"
                filled={handUploaded}
                guideSrc="assets/hand-guide-outline.png"
                label={handUploaded ? "已上传手图" : "上传手图"}
                hint={handUploaded ? "点击重新上传" : "手掌对准线框 · JPG / PNG"}
              />
            </div>
          </div>

          {/* Precise: custom note */}
          {isPrecise && (
            <div>
              <p style={{ ...sectionLabel }}>定制需求</p>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="例如：把猫眼换成奶茶色、第 4 指加一颗钻..."
                style={{
                  width: "100%", resize: "vertical", minHeight: 80,
                  padding: 12, border: "1px solid var(--line)", borderRadius: 8,
                  font: "inherit", fontSize: 14, lineHeight: 1.55,
                  boxSizing: "border-box", color: "var(--ink)", background: "#fff",
                }}
              />
            </div>
          )}

          {/* Keep shape toggle */}
          <label style={{
            display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer",
            padding: "12px 14px", border: "1px solid var(--line)", borderRadius: 8,
            background: "var(--panel-warm)",
          }}>
            <input
              type="checkbox"
              checked={keepShape}
              onChange={(e) => setKeepShape(e.target.checked)}
              style={{ marginTop: 3, accentColor: "var(--coral)", width: 15, height: 15, flexShrink: 0 }}
            />
            <div>
              <p style={{ margin: 0, fontWeight: 800, fontSize: 14, color: keepShape ? "var(--coral)" : "var(--ink)" }}>
                保持自身甲型不变
              </p>
              <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--muted)" }}>
                只换图案，不改变指甲长度与弧度
              </p>
            </div>
          </label>

          {/* Progress + CTAs */}
          <div>
            <ProgressBar value={pct} label={statusLabel} />
            <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
              <Button
                variant="emphasis"
                fullWidth
                disabled={!styleReady || generating}
                onClick={handleGenerate}
              >
                {generating ? "生成中…" : isPrecise ? "生成定制效果" : "生成试戴效果"}
              </Button>
              <Button variant="secondary" fullWidth onClick={onBrowse}>
                去款式库选款
              </Button>
            </div>
          </div>
        </div>

        {/* RIGHT — selected styles 2×2 */}
        <div style={{
          padding: "36px 28px",
          display: "grid",
          alignContent: "start",
          gap: 18,
          background: "var(--panel-warm)",
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
            <p style={{ margin: 0, fontWeight: 800, fontSize: 15 }}>本次选中</p>
            <span style={{
              padding: "4px 10px", borderRadius: 999, fontSize: 12, fontWeight: 800,
              background: items.length > 0 ? "var(--coral-tint)" : "rgba(0,0,0,0.06)",
              color: items.length > 0 ? "var(--rosewood)" : "var(--muted)",
            }}>
              {items.length} / 4 款
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
            {items.map((d) => (
              <article key={d.id} style={{
                overflow: "hidden", borderRadius: 8, background: "#fff",
                border: "1px solid var(--line)", boxShadow: "var(--shadow-md)",
              }}>
                <div style={{ overflow: "hidden", aspectRatio: "1 / 1", position: "relative" }}>
                  <img
                    src={d.image} alt={d.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.24s ease" }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                  {onToggle && (
                    <button
                      onClick={() => onToggle(d.id)}
                      title={`移出 ${d.name}`}
                      style={{
                        position: "absolute", top: 6, right: 6,
                        width: 22, height: 22, borderRadius: 999,
                        border: 0, background: "rgba(255,255,255,0.90)",
                        color: "var(--muted)", fontWeight: 800, fontSize: 11,
                        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                        lineHeight: 1, transition: "var(--transition-base)",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--coral)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
                    >
                      ✕
                    </button>
                  )}
                </div>
                <div style={{ padding: "10px 12px" }}>
                  <p style={{ margin: "0 0 5px", fontWeight: 800, fontSize: 13, lineHeight: 1.3 }}>{d.name}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                    <Tag>{d.category}</Tag>
                    <span style={{ color: "var(--muted)", fontSize: 11, fontWeight: 800 }}>热度 {d.heat}</span>
                  </div>
                </div>
              </article>
            ))}

            {/* Empty slot buttons */}
            {Array.from({ length: emptySlots }).map((_, i) => (
              <button
                key={`slot-${i}`}
                onClick={onBrowse}
                style={{
                  aspectRatio: "1 / 1",
                  border: "1px dashed var(--line-dashed)",
                  borderRadius: 8,
                  background: "rgba(255,255,255,0.55)",
                  color: "var(--muted)",
                  fontWeight: 800, fontSize: 13,
                  cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "var(--transition-base)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.88)";
                  e.currentTarget.style.color = "var(--ink)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.55)";
                  e.currentTarget.style.color = "var(--muted)";
                }}
              >
                + 加款
              </button>
            ))}
          </div>

          <p style={{ margin: 0, fontSize: 12, color: "var(--muted)", lineHeight: 1.65 }}>
            最多同时选 4 款。每款各生成一张效果图，风格差异越大，对比越直观。
          </p>
        </div>
      </div>

      {/* ── Results section ── */}
      <div style={{
        border: "1px solid var(--line)", borderRadius: 8,
        background: "#fff", boxShadow: "var(--shadow-lg)",
        padding: "28px 32px",
      }}>
        <div style={{ marginBottom: 18 }}>
          <p style={{ margin: "0 0 6px", color: "var(--coral)", fontSize: 12, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase" }}>
            {isPrecise ? "Precise Results" : "Hyper-Real Results"}
          </p>
          <h2 style={{ margin: 0, fontSize: 24 }}>试戴结果</h2>
        </div>

        <div style={{
          display: "grid", placeItems: "center",
          minHeight: 200,
          border: "1px dashed var(--line-dashed)", borderRadius: 8,
          background: "var(--panel-warm)",
          textAlign: "center", padding: 40,
        }}>
          <div>
            <div style={{ fontSize: 26, marginBottom: 14, opacity: 0.3 }}>✦</div>
            <p style={{ fontWeight: 800, margin: "0 0 6px", fontSize: 15, color: "var(--ink)" }}>
              {generating ? "生成中，请稍候…" : "上传手图并选款后，点击「生成试戴效果」"}
            </p>
            <p style={{ fontSize: 13, margin: 0, color: "var(--muted)" }}>
              结果生成后展示在这里，可直接加入想做或确认做
            </p>
          </div>
        </div>
      </div>

    </section>
  );
}
window.TryOnScreen = TryOnScreen;
