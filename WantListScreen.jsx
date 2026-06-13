// WantListScreen — 我的: two intent pools + right sidebar.
const { Button } = window.DesignSystem_65361f;

function IntentCard({ item, action }) {
  return (
    <article style={{ overflow: "hidden", border: "1px solid var(--line)", borderRadius: 8, background: "#fff", boxShadow: "var(--shadow-md)" }}>
      <div style={{ overflow: "hidden", minHeight: 200 }}>
        <img src={item.image} alt={item.name} style={{ width: "100%", height: 220, objectFit: "cover", display: "block", transition: "transform 0.24s ease" }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")} />
      </div>
      <div style={{ padding: 16 }}>
        <h3 style={{ margin: "0 0 8px" }}>{item.name}</h3>
        <p style={{ margin: "0 0 12px", fontSize: 13, color: "var(--muted)" }}>{item.note}</p>
        {action}
      </div>
    </article>
  );
}

function Column({ title, sub, items, empty, renderAction }) {
  return (
    <section>
      <h2 style={{ margin: "0 0 4px" }}>{title}</h2>
      <p style={{ margin: "0 0 14px", fontSize: 13, color: "var(--muted)" }}>{sub}</p>
      {items.length === 0 ? (
        <div style={{ display: "grid", placeItems: "center", minHeight: 200, border: "1px dashed var(--line-dashed)", borderRadius: 8, color: "var(--muted)", background: "rgba(255,255,255,0.72)", fontWeight: 800, textAlign: "center", padding: 20 }}>{empty}</div>
      ) : (
        <div style={{ display: "grid", gap: 16 }}>
          {items.map((it) => (
            <IntentCard key={it.id} item={it} action={renderAction(it)} />
          ))}
        </div>
      )}
    </section>
  );
}

function WantListScreen({ wants, orders, onConfirm }) {
  return (
    <section style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 300px", gap: 22, alignItems: "start" }}>
      <div>
        <div style={{ marginBottom: 22 }}>
          <p style={{ margin: "0 0 8px", color: "var(--coral)", fontSize: 12, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase" }}>My Studio</p>
          <h1 style={{ margin: "0 0 8px", fontSize: 38 }}>我的意向</h1>
          <p style={{ maxWidth: 640, margin: 0, color: "var(--ink-soft)" }}>意向款和已确认款直接展示在这里，方便到店前快速比较和决策。</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: 22 }}>
          <Column
            title="我想做"
            sub="已加入候选，适合稍后比较后再确认。"
            items={wants.map((w) => ({ ...w, note: "强意向加购" }))}
            empty="还没有「我想做」的款式。可从款式库、详情或一键试戴结果加入。"
            renderAction={(it) => <Button size="sm" variant="primary" onClick={() => onConfirm(it)}>确认做 / 下单</Button>}
          />
          <Column
            title="已确认做"
            sub="约成交，默认代表已经确认要做。"
            items={orders.map((o) => ({ ...o, note: "预约成交 · 模拟 ¥198" }))}
            empty="还没有确认做的预约成交。"
            renderAction={() => <span style={{ color: "var(--jade)", fontSize: 13, fontWeight: 800 }}>已确认做 ✓</span>}
          />
        </div>
      </div>

      <aside style={{ display: "grid", gap: 16 }}>
        <div style={{ padding: 18, border: "1px solid var(--line)", borderRadius: 8, background: "#fff", boxShadow: "var(--shadow-lg)" }}>
          <p style={{ margin: "0 0 8px", color: "var(--coral)", fontSize: 12, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase" }}>Recent</p>
          <h2 style={{ margin: "0 0 14px", fontSize: 18 }}>最近试戴</h2>
          {[...wants, ...orders].slice(0, 3).length === 0 ? (
            <p style={{ fontSize: 13, color: "var(--muted)" }}>暂无记录</p>
          ) : (
            <div style={{ display: "grid", gap: 10 }}>
              {[...wants, ...orders].slice(0, 3).map((it) => (
                <div key={it.id} style={{ display: "grid", gridTemplateColumns: "48px minmax(0,1fr)", gap: 10, alignItems: "center" }}>
                  <img src={it.image} alt={it.name} style={{ width: 48, height: 48, borderRadius: 7, objectFit: "cover" }} />
                  <div>
                    <p style={{ margin: 0, fontWeight: 800, fontSize: 13 }}>{it.name}</p>
                    <p style={{ margin: 0, fontSize: 12, color: "var(--muted)" }}>¥{it.price}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </section>
  );
}
window.WantListScreen = WantListScreen;
