// BatchResultsScreen — 一键试戴结果: batch try-on output grid.
const { Button, Tag } = window.DesignSystem_65361f;

function BatchResultsScreen({ basket, onConfirm, onWant, onBack }) {
  const items = window.NAIL_DATA.filter((d) => basket.includes(d.id));
  return (
    <section>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 18, marginBottom: 22, flexWrap: "wrap" }}>
        <div>
          <p style={{ margin: "0 0 8px", color: "var(--coral)", fontSize: 12, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase" }}>Batch Try-On</p>
          <h1 style={{ margin: "0 0 8px", fontSize: 38 }}>一键试戴结果</h1>
          <p style={{ maxWidth: 640, margin: 0, color: "var(--ink-soft)" }}>从款式库批量加入后生成的试戴结果。每款独立生成，返回一张展示一张。</p>
        </div>
        <Button variant="secondary" onClick={onBack}>继续选款</Button>
      </div>

      {items.length === 0 ? (
        <div style={{ display: "grid", placeItems: "center", minHeight: 240, border: "1px dashed var(--line-dashed)", borderRadius: 8, color: "var(--muted)", background: "rgba(255,255,255,0.72)", fontWeight: 800, textAlign: "center", padding: 24 }}>
          还没有生成结果。先去「款式库」加入多个款式，再点击「一键试戴」。
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px,1fr))", gap: 18 }}>
          {items.map((d) => (
            <article key={d.id} style={{ overflow: "hidden", border: "1px solid var(--line)", borderRadius: 8, background: "#fff", boxShadow: "var(--shadow-md)" }}>
              <div style={{ overflow: "hidden", background: "var(--panel-warm)" }}>
                <img src={d.image} alt={d.name} style={{ width: "100%", height: 280, objectFit: "cover", display: "block", transition: "transform 0.24s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")} />
              </div>
              <div style={{ padding: 16 }}>
                <h3 style={{ margin: "0 0 8px" }}>{d.name}</h3>
                <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                  <Tag>{d.category}</Tag>
                  {d.subTag && <Tag variant="sub">{d.subTag}</Tag>}
                  <span style={{ fontSize: 12, color: "var(--muted)", fontWeight: 800 }}>¥{d.price}</span>
                </div>
                <p style={{ margin: "0 0 14px", fontSize: 13, color: "var(--ink-soft)" }}>已生成高仿真试戴效果图。</p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <Button size="sm" variant="primary" onClick={() => onConfirm(d)}>确认要做</Button>
                  <Button size="sm" variant="secondary" onClick={() => onWant(d)}>我想做</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
window.BatchResultsScreen = BatchResultsScreen;
