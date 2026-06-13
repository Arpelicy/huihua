// AdvisorScreen — 智能助手: AI chat + memory + shop picks sidebar.
const { ChatBubble, Panel, Button, UploadBox, Badge } = window.DesignSystem_65361f;

function AdvisorScreen({ onConfirm }) {
  const [messages, setMessages] = React.useState([
    { kind: "ai", text: "我会根据你的手部照片、肤色倾向、甲床长度、使用场景和店内款式库来推荐。你可以直接说：想要显白、不要太夸张、预算 200 左右。" },
  ]);
  const [input, setInput] = React.useState("");
  const picks = window.NAIL_DATA.slice(0, 3);

  function send(text) {
    const t = (text || input).trim();
    if (!t) return;
    setMessages((m) => [
      ...m,
      { kind: "user", text: t },
      { kind: "ai", text: "收到～根据你的需求，我先从店里挑了几款显白又稳的，右侧「当前可推荐」里可以直接加入我想做。" },
    ]);
    setInput("");
  }

  const prompts = ["通勤显白", "可爱但稳", "猫眼预算", "黄皮冰透"];

  return (
    <section style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 340px", gap: 22, alignItems: "stretch" }}>
      <div style={{ display: "flex", flexDirection: "column", padding: 24, border: "1px solid var(--line)", borderRadius: 8, background: "rgba(255,255,255,0.9)", boxShadow: "var(--shadow-lg)", minHeight: 640 }}>
        <p style={{ margin: "0 0 8px", color: "var(--coral)", fontSize: 12, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase" }}>AI Nail Advisor</p>
        <h1 style={{ margin: "0 0 10px", fontSize: 38 }}>智能助手</h1>
        <p style={{ maxWidth: 760, margin: "0 0 18px", color: "var(--ink-soft)" }}>上传手部照片，再像聊天一样告诉它预算、场景、风格和顾虑，它会从店内款式库帮你选。</p>

        <div style={{ display: "flex", flex: 1, flexDirection: "column", gap: 14, minHeight: 300, margin: "0 0 16px", padding: 18, overflowY: "auto", border: "1px solid var(--line)", borderRadius: 8, background: "linear-gradient(180deg, rgba(255,250,248,0.76), rgba(247,250,247,0.88)), #fff" }}>
          {messages.map((m, i) => (
            <ChatBubble key={i} kind={m.kind}>{m.text}</ChatBubble>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
          {prompts.map((p) => (
            <button key={p} onClick={() => send(p)}
              style={{ minHeight: 34, padding: "0 12px", border: "1px solid var(--line)", borderRadius: 8, color: "var(--muted)", background: "#fff", fontWeight: 700, cursor: "pointer" }}>{p}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "150px minmax(0,1fr) auto", gap: 10, alignItems: "stretch" }}>
          <UploadBox variant="hand" guideSrc="assets/hand-guide-outline.png" />
          <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={2}
            placeholder="告诉 AI：场景、预算、喜欢/不喜欢、甲型、肤色顾虑..."
            style={{ minHeight: 116, resize: "vertical", padding: 12, border: "1px solid var(--line)", borderRadius: 8, color: "var(--ink)", background: "#fff", font: "inherit", lineHeight: 1.55 }} />
          <Button variant="emphasis" onClick={() => send()}>发送</Button>
        </div>
      </div>

      <aside style={{ display: "grid", alignContent: "start", gap: 16 }}>
        <Panel pad={18}>
          <p style={{ margin: "0 0 8px", color: "var(--coral)", fontSize: 12, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase" }}>Memory Draft</p>
          <h2 style={{ margin: "0 0 12px" }}>本次对话记忆</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {["待提取：肤色倾向", "待提取：甲型/甲床", "待提取：预算", "待提取：禁忌偏好"].map((t) => (
              <span key={t} style={{ padding: "7px 9px", borderRadius: 7, color: "#5d4f52", background: "var(--coral-tint)", fontSize: 12, fontWeight: 800 }}>{t}</span>
            ))}
          </div>
        </Panel>
        <Panel pad={18}>
          <p style={{ margin: "0 0 8px", color: "var(--coral)", fontSize: 12, fontWeight: 800, letterSpacing: ".05em", textTransform: "uppercase" }}>Shop Picks</p>
          <h2 style={{ margin: "0 0 12px" }}>当前可推荐</h2>
          <div style={{ display: "grid", gap: 10 }}>
            {picks.map((p) => (
              <article key={p.id} style={{ display: "grid", gridTemplateColumns: "64px minmax(0,1fr)", gap: 10, padding: 8, border: "1px solid var(--line)", borderRadius: 8, background: "var(--panel-warm)" }}>
                <img src={p.image} alt={p.name} style={{ width: 64, height: 64, borderRadius: 7, objectFit: "cover" }} />
                <div>
                  <h3 style={{ margin: "0 0 4px", fontSize: 14 }}>{p.name}</h3>
                  <p style={{ margin: "0 0 6px", fontSize: 12, lineHeight: 1.45, color: "var(--muted)" }}>{p.category} · 热度 {p.heat} · ¥{p.price}</p>
                  <Badge variant="tint">AI 优先推荐</Badge>
                </div>
              </article>
            ))}
          </div>
        </Panel>
      </aside>
    </section>
  );
}
window.AdvisorScreen = AdvisorScreen;
