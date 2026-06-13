// StyleLibraryScreen — 款式库: full grid with category filter pills.
const { NailCard, Pill, Button, SearchBar } = window.DesignSystem_65361f;

function StyleLibraryScreen({ basket, onToggle, onPreview }) {
  const [cat, setCat] = React.useState("全部");
  const [q, setQ] = React.useState("");
  const cats = ["全部", ...Array.from(new Set(window.NAIL_DATA.map((d) => d.category)))];
  const visible = window.NAIL_DATA.filter((d) => {
    if (cat !== "全部" && d.category !== cat) return false;
    if (q && !(d.name.includes(q) || (d.subTag || "").includes(q) || (d.category || "").includes(q))) return false;
    return true;
  });

  return (
    <section>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 24, marginBottom: 22, flexWrap: "wrap" }}>
        <div>
          <p style={{ margin: "0 0 8px", color: "var(--coral)", fontSize: 12, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase" }}>Style Library</p>
          <h1 style={{ margin: "0 0 8px", fontSize: 38 }}>店内真实款式</h1>
          <p style={{ maxWidth: 540, margin: 0, color: "var(--ink-soft)" }}>店内全部真实款式，按风格筛选。点图看详情，或直接加入试戴会话。</p>
        </div>
        <div style={{ minWidth: 280 }}>
          <SearchBar value={q} onChange={setQ} placeholder="猫眼、冰透、短甲、显白" />
          {q && <button onClick={() => setQ("")} style={{ marginTop: 8, fontSize: 12, color: "var(--coral)", background: "none", border: 0, cursor: "pointer", fontWeight: 800 }}>清空条件</button>}
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
        {cats.map((c) => (
          <Pill key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Pill>
        ))}
      </div>

      <p style={{ margin: "0 0 16px", fontSize: 13, color: "var(--muted)", fontWeight: 800 }}>共 {visible.length} 款真实款式</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 18 }}>
        {visible.map((d) => (
          <NailCard
            key={d.id} {...d}
            selected={basket.includes(d.id)}
            onTryOn={() => onToggle(d.id)}
            onDetails={() => onPreview(d)}
            onPreview={() => onPreview(d)}
          />
        ))}
      </div>
    </section>
  );
}
window.StyleLibraryScreen = StyleLibraryScreen;
