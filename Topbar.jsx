// Topbar — sticky frosted header with brand, nav and user chip.
function Topbar({ page, onPage, userId }) {
  const nav = window.NAIL_NAV;
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 10,
      display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18,
      padding: "12px 28px",
      borderBottom: "1px solid rgba(232,224,222,0.84)",
      background: "rgba(255,250,248,0.88)",
      backdropFilter: "blur(18px)",
    }}>
      <a href="#" onClick={(e) => { e.preventDefault(); onPage("catalog"); }}
        style={{ display: "inline-flex", alignItems: "center", gap: 10, color: "var(--ink)", fontWeight: 800, textDecoration: "none", whiteSpace: "nowrap" }}>
        <span style={{ width: 26, height: 26, borderRadius: 7, background: "var(--grad-spectrum)", boxShadow: "inset 0 0 0 4px rgba(255,255,255,0.55)" }}></span>
        <span>指尖灵感</span>
        <span style={{ color: "var(--muted)", fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700 }}>v1.0.1</span>
      </a>

      <nav style={{ display: "flex", flexWrap: "wrap", gap: 4, justifyContent: "center", flex: 1 }}>
        {nav.map((n) => {
          const active = n.id === page;
          return (
            <button key={n.id} onClick={() => onPage(n.id)} title={n.route}
              style={{
                minHeight: 36, padding: "0 12px", border: 0, borderRadius: 7,
                color: active ? "#fff" : "var(--muted)",
                background: active ? "var(--charcoal)" : "transparent",
                fontWeight: 800, fontSize: 14, whiteSpace: "nowrap",
                transition: "var(--transition-base)", cursor: "pointer",
              }}>
              {n.label}
            </button>
          );
        })}
      </nav>

      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 40, padding: "5px 8px 5px 12px", border: "1px solid var(--line)", borderRadius: 8, background: "rgba(255,255,255,0.78)", whiteSpace: "nowrap" }}>
        <span style={{ color: "var(--muted)", fontSize: 12, fontWeight: 800 }}>匿名用户</span>
        <strong style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{userId}</strong>
        <button onClick={() => onPage("recommend")}
          style={{ minHeight: 28, padding: "0 10px", border: 0, borderRadius: 7, color: "#fff", background: "var(--coral)", fontSize: 12, fontWeight: 800, cursor: "pointer" }}>
          模拟登录
        </button>
      </div>
    </header>
  );
}
window.Topbar = Topbar;
