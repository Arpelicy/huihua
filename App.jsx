// App — page switching + shared try-on session state.
const { Toast, Button, Dialog } = window.DesignSystem_65361f;

function uniqPush(list, item) {
  return list.some((x) => x.id === item.id) ? list : [...list, item];
}

function App() {
  const [page, setPage] = React.useState("quick-try-on");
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
    setBasket((b) => (b.includes(id) ? b.filter((x) => x !== id) : b.length >= 4 ? b : [...b, id]));
  }
  function details(d) {
    if (d) setPreview(d);
    else setPage("style-library");
  }
  function want(d) {
    setWants((w) => uniqPush(w, d));
    flash(`已加入「想做」：${d.name}`);
  }
  function confirm(d) {
    setOrders((o) => uniqPush(o, d));
    setWants((w) => w.filter((x) => x.id !== d.id));
    setPreview(null);
    flash(`已确认做：${d.name}`);
  }
  function generate() {
    setPage("batch");
    flash(`一键试戴已生成 ${basket.length} 个结果`);
  }

  return (
    <>
      <Topbar page={page} onPage={setPage} userId={userId} />

      <main style={{ width: "min(1180px, calc(100% - 32px))", margin: "0 auto", padding: "26px 0 54px" }}>
        {page === "catalog" && (
          <CatalogScreen basket={basket} onToggle={toggle} onDetails={details} onGenerate={generate} onAdvisor={() => setPage("recommend")} />
        )}
        {page === "style-library" && (
          <StyleLibraryScreen basket={basket} onToggle={toggle} onPreview={setPreview} />
        )}
        {page === "quick-try-on" && (
          <TryOnScreen mode="quick" basket={basket} onToggle={toggle} onGenerate={generate} onBrowse={() => setPage("style-library")} />
        )}
        {page === "precise-try-on" && (
          <TryOnScreen mode="precise" basket={basket} onToggle={toggle} onGenerate={generate} onBrowse={() => setPage("style-library")} />
        )}
        {page === "batch" && (
          <BatchResultsScreen basket={basket} onConfirm={confirm} onWant={want} onBack={() => setPage("style-library")} />
        )}
        {page === "recommend" && <AdvisorScreen onConfirm={confirm} />}
        {page === "want" && <WantListScreen wants={wants} orders={orders} onConfirm={confirm} />}
      </main>

      <div style={{ position: "fixed", top: 76, right: 24, zIndex: 20 }}>
        {toast && <Toast message={toast} actionLabel="查看" onAction={() => setPage("want")} />}
      </div>

      <Dialog open={!!preview} onClose={() => setPreview(null)}>
        {preview && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, padding: 28 }}>
            <div style={{ overflow: "hidden", minHeight: 300, borderRadius: 8 }}>
              <img src={preview.image} alt={preview.name} style={{ width: "100%", height: "100%", minHeight: 300, objectFit: "cover" }} />
            </div>
            <div>
              <p style={{ margin: "0 0 10px", color: "var(--coral)", fontSize: 12, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase" }}>Instant Try-On</p>
              <h2 style={{ margin: "0 0 8px" }}>{preview.name}</h2>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, color: "var(--muted)", fontSize: 13, fontWeight: 800 }}>
                <span>{preview.category}</span><span>·</span><span>热度 {preview.heat}</span>
                <span style={{ color: "var(--ink)" }}>¥{preview.price}</span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--ink-soft)" }}>{preview.definition}</p>
              <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
                <Button size="sm" variant="secondary" onClick={() => want(preview)}>加入想做</Button>
                <Button size="sm" variant="primary" onClick={() => confirm(preview)}>确认要做</Button>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);
