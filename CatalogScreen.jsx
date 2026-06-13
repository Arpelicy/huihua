// CatalogScreen — 首页: hero + search + today picks + session panel.
const { NailCard, Pill, Button, SearchBar, ProgressBar, UploadBox } = window.DesignSystem_65361f;

function Eyebrow({ children }) {
  return (
    <p style={{ margin: "0 0 10px", color: "var(--coral)", fontSize: 12, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase" }}>
      {children}
    </p>
  );
}

function TryOnSession({ items, onGenerate, onAdvisor, onRemove }) {
  const max = 4;
  const pct = Math.min(100, Math.round((items.length / max) * 100));
  const ready = items.length > 0;
  return (
    <aside style={{ position: "sticky", top: 88, display: "grid", alignContent: "start", gap: 14, padding: 18, border: "1px solid var(--line)", borderRadius: 8, background: "rgba(255,255,255,0.92)", boxShadow: "var(--shadow-lg)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 18 }}>试戴会话</h2>
        <span style={{ padding: "4px 9px", borderRadius: 999, background: "var(--coral-tint)", color: "var(--rosewood)", fontSize: 12, fontWeight: 800 }}>已选 {items.length} 款</span>
      </div>
      <ProgressBar value={pct} label={ready ? `手图 ✓ · ${items.length} 款 · 可生成` : "上传手图并选款开始试戴"} />
      <p style={{ margin: 0, color: "var(--muted)", fontSize: 13, lineHeight: 1.55 }}>选款、上传手图、生成结果会一直保留在这里。</p>
      {items.length === 0 ? (
        <div style={{ display: "grid", placeItems: "center", minHeight: 84, border: "1px dashed var(--line-dashed)", borderRadius: 8, color: "var(--muted)", background: "var(--panel-warm)", fontSize: 13, fontWeight: 800, textAlign: "center", padding: 12 }}>还没有加入试戴的款式</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {items.map((it) => (
            <button key={it.id} onClick={() => onRemove(it.id)} title={`移出 ${it.name}`}
              style={{ position: "relative", aspectRatio: "1/1", border: 0, padding: 0, borderRadius: 7, overflow: "hidden", cursor: "pointer", background: "#f8e9e6" }}>
              <img src={it.image} alt={it.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </button>
          ))}
        </div>
      )}
      <UploadBox variant="hand" guideSrc="assets/hand-guide-outline.png" hint="上传手部照片" />
      <Button variant="emphasis" fullWidth disabled={!ready} onClick={onGenerate}>一键生成试戴</Button>
      <button onClick={onAdvisor} style={{ minHeight: 38, border: "1px solid var(--line)", borderRadius: 8, background: "#fff", color: "var(--ink)", fontWeight: 800, cursor: "pointer" }}>让 AI 帮我选款式</button>
    </aside>
  );
}

function CatalogScreen({ basket, onToggle, onDetails, onGenerate, onAdvisor }) {
  const [q, setQ] = React.useState("");
  const [theme, setTheme] = React.useState(null);
  const data = window.NAIL_DATA;
  const items = data.filter((d) => basket.includes(d.id));
  const visible = data.filter((d) => {
    if (q && !(d.name.includes(q) || (d.subTag || "").includes(q) || (d.category || "").includes(q))) return false;
    return true;
  });

  return (
    <section style={{ display: "grid", gap: 26 }}>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) minmax(0,0.9fr)", overflow: "hidden", borderRadius: 8, boxShadow: "var(--shadow-xl)", background: "#fff" }}>
        <div style={{ padding: "40px 36px", display: "grid", alignContent: "center", gap: 16 }}>
          <div>
            <Eyebrow>AI Nail Try-On</Eyebrow>
            <h1 style={{ margin: "0 0 10px", fontSize: "clamp(30px,3.4vw,44px)", lineHeight: 1.08 }}>找到适合今天的美甲</h1>
            <p style={{ margin: 0, maxWidth: 460, color: "var(--ink-soft)" }}>先挑 1–4 款，再上传一张手图生成试戴效果。结果可直接加入想做或确认做。</p>
          </div>
          <SearchBar value={q} onChange={setQ} placeholder="搜索猫眼、通勤、显白、短甲" />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {window.NAIL_THEMES.map((t) => (
              <Pill key={t} active={theme === t} onClick={() => { setTheme(theme === t ? null : t); setQ(theme === t ? "" : t.slice(0, 2)); }}>{t}</Pill>
            ))}
          </div>
        </div>
        <div style={{ position: "relative", minHeight: 300 }}>
          <img src="assets/nail-hero.png" alt="手部美甲试戴示例" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 320px", gap: 22, alignItems: "start" }}>
        <div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, marginBottom: 16, flexWrap: "wrap" }}>
            <div>
              <Eyebrow>Today Picks</Eyebrow>
              <h2 style={{ margin: 0 }}>先试这几款</h2>
            </div>
            <Button variant="secondary" size="sm" onClick={() => onDetails()}>进入款式库</Button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {visible.map((d) => (
              <NailCard key={d.id} {...d} selected={basket.includes(d.id)} onTryOn={() => onToggle(d.id)} onDetails={() => onDetails(d)} onPreview={() => onDetails(d)} />
            ))}
          </div>
        </div>
        <TryOnSession items={items} onGenerate={onGenerate} onAdvisor={onAdvisor} onRemove={onToggle} />
      </div>
    </section>
  );
}

window.CatalogScreen = CatalogScreen;
window.Eyebrow = Eyebrow;
