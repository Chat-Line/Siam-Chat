"use client";

import { FormEvent, KeyboardEvent, useMemo, useState } from "react";

type Message = {
  id: number;
  role: "agent" | "visitor";
  body: string;
  time: string;
  source?: string;
};

const conversations = [
  { name: "อรยา วัฒนกุล", preview: "เปลี่ยนที่อยู่จัดส่งได้ไหมคะ", time: "2 นาที", active: true },
  { name: "Jirawat S.", preview: "ต้องการใบกำกับภาษี", time: "8 นาที" },
  { name: "มิ้นท์", preview: "ขอเช็กสถานะคำสั่งซื้อค่ะ", time: "14 นาที" },
  { name: "Kanda Studio", preview: "แพ็กเกจ Pro ต่างกันอย่างไร", time: "31 นาที" },
];

const starterMessages: Message[] = [
  {
    id: 1,
    role: "visitor",
    body: "สวัสดีค่ะ พอดีเพิ่งสั่งสินค้าไปเมื่อเช้า แต่ใส่ที่อยู่จัดส่งผิด สามารถแก้ไขได้ไหมคะ",
    time: "10:42",
  },
  {
    id: 2,
    role: "agent",
    body: "สวัสดีค่ะคุณอรยา แก้ไขได้ค่ะ หากคำสั่งซื้อยังไม่เข้าสู่ขั้นตอนจัดส่ง กรุณาแจ้งเลขคำสั่งซื้อและที่อยู่ใหม่ได้เลยนะคะ",
    time: "10:42",
    source: "นโยบายการจัดส่ง · อัปเดต 12 ก.ค.",
  },
  {
    id: 3,
    role: "visitor",
    body: "เลขคำสั่งซื้อ SC-28491 ค่ะ",
    time: "10:43",
  },
];

const suggestions = ["เช็กสถานะคำสั่งซื้อ", "ขอใบกำกับภาษี", "แจ้งเปลี่ยนที่อยู่"];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>(starterMessages);
  const [draft, setDraft] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const lastMessageTime = useMemo(
    () => messages.at(-1)?.time ?? "ตอนนี้",
    [messages],
  );

  function submitMessage(event?: FormEvent) {
    event?.preventDefault();
    const clean = draft.trim();
    if (!clean || isThinking) return;

    const now = new Intl.DateTimeFormat("th-TH", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());

    setMessages((current) => [
      ...current,
      { id: Date.now(), role: "visitor", body: clean, time: now },
    ]);
    setDraft("");
    setIsThinking(true);

    window.setTimeout(() => {
      const reply = clean.includes("ภาษี")
        ? "ได้เลยค่ะ ใบกำกับภาษีจะส่งไปยังอีเมลที่ใช้สั่งซื้อภายใน 1 วันทำการ กรุณายืนยันชื่อบริษัทและเลขประจำตัวผู้เสียภาษีค่ะ"
        : clean.includes("สถานะ")
          ? "ยินดีตรวจสอบให้ค่ะ กรุณาส่งเลขคำสั่งซื้อที่ขึ้นต้นด้วย SC- แล้วฉันจะเช็กสถานะล่าสุดให้ทันที"
          : "รับข้อมูลแล้วค่ะ ทีมงานจะตรวจสอบและยืนยันการอัปเดตให้ภายใน 15 นาที หากมีรายละเอียดเพิ่มเติมส่งมาในแชตนี้ได้เลยนะคะ";

      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: "agent",
          body: reply,
          time: now,
          source: "ฐานความรู้ SiamChat",
        },
      ]);
      setIsThinking(false);
    }, 700);
  }

  function onComposerKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submitMessage();
    }
  }

  function startNewChat() {
    setMessages([]);
    setDraft("");
    setSidebarOpen(false);
  }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar--open" : ""}`} aria-label="เมนูหลัก">
        <div className="brand-row">
          <div className="brand-mark" aria-hidden="true">S</div>
          <div>
            <p className="brand-name">SiamChat</p>
            <p className="brand-subtitle">Support workspace</p>
          </div>
          <button className="icon-button close-sidebar" onClick={() => setSidebarOpen(false)} aria-label="ปิดเมนู">×</button>
        </div>

        <button className="new-chat" onClick={startNewChat}>
          <span aria-hidden="true">＋</span> เริ่มบทสนทนาใหม่
        </button>

        <nav className="primary-nav" aria-label="พื้นที่ทำงาน">
          <a className="nav-item nav-item--active" href="#inbox"><span aria-hidden="true">◉</span> กล่องข้อความ <b>12</b></a>
          <a className="nav-item" href="#knowledge"><span aria-hidden="true">◇</span> ฐานความรู้</a>
          <a className="nav-item" href="#analytics"><span aria-hidden="true">↗</span> รายงาน</a>
          <a className="nav-item" href="#settings"><span aria-hidden="true">⌁</span> ตั้งค่า</a>
        </nav>

        <div className="sidebar-section">
          <div className="section-heading"><span>ล่าสุด</span><button aria-label="ค้นหาบทสนทนา">⌕</button></div>
          <div className="conversation-list">
            {conversations.map((conversation) => (
              <button className={`conversation ${conversation.active ? "conversation--active" : ""}`} key={conversation.name}>
                <span className="avatar avatar--small">{conversation.name.charAt(0)}</span>
                <span className="conversation-copy">
                  <span className="conversation-top"><strong>{conversation.name}</strong><time>{conversation.time}</time></span>
                  <span>{conversation.preview}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="workspace-card">
          <div className="avatar avatar--team">SC</div>
          <div><strong>Siam Commerce</strong><span>แผน Growth</span></div>
          <button aria-label="เมนูพื้นที่ทำงาน">•••</button>
        </div>
      </aside>

      {sidebarOpen && <button className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} aria-label="ปิดเมนู" />}

      <section className="workspace" id="inbox">
        <header className="topbar">
          <div className="topbar-title">
            <button className="icon-button menu-button" onClick={() => setSidebarOpen(true)} aria-label="เปิดเมนู">☰</button>
            <div className="avatar">อ</div>
            <div>
              <h1>อรยา วัฒนกุล</h1>
              <p><span className="online-dot" /> ออนไลน์ · ตอบกลับล่าสุด {lastMessageTime}</p>
            </div>
          </div>
          <div className="topbar-actions">
            <button className="icon-button" aria-label="ค้นหา">⌕</button>
            <button className="icon-button" aria-label="ตัวเลือกเพิ่มเติม">•••</button>
            <button className="resolve-button"><span aria-hidden="true">✓</span> ปิดเคส</button>
          </div>
        </header>

        <div className="content-grid">
          <section className="chat-panel" aria-label="บทสนทนา">
            <div className="messages" aria-live="polite">
              <div className="date-divider"><span>วันนี้</span></div>
              <div className="ai-note"><span>✦</span> SiamChat กำลังตอบอัตโนมัติจากฐานความรู้ 24 รายการ</div>

              {messages.length === 0 ? (
                <div className="empty-state">
                  <span>✦</span>
                  <h2>เริ่มบทสนทนาใหม่</h2>
                  <p>เลือกคำถามแนะนำด้านล่าง หรือพิมพ์ข้อความเพื่อทดสอบผู้ช่วยของคุณ</p>
                </div>
              ) : messages.map((message) => (
                <article className={`message-row message-row--${message.role}`} key={message.id}>
                  {message.role === "agent" && <div className="agent-avatar">S</div>}
                  <div className="message-stack">
                    <div className="message-bubble">{message.body}</div>
                    {message.source && <button className="source-chip"><span>▱</span> {message.source}</button>}
                    <time>{message.time}{message.role === "agent" ? " · อ่านแล้ว" : ""}</time>
                  </div>
                </article>
              ))}

              {isThinking && (
                <div className="message-row message-row--agent">
                  <div className="agent-avatar">S</div>
                  <div className="typing" aria-label="SiamChat กำลังพิมพ์"><i /><i /><i /></div>
                </div>
              )}
            </div>

            <div className="composer-area">
              <div className="suggestion-row" aria-label="คำถามแนะนำ">
                {suggestions.map((suggestion) => (
                  <button key={suggestion} onClick={() => setDraft(suggestion)}>{suggestion}</button>
                ))}
              </div>
              <form className="composer" onSubmit={submitMessage}>
                <textarea
                  aria-label="พิมพ์ข้อความ"
                  placeholder="พิมพ์ข้อความ..."
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={onComposerKeyDown}
                  rows={1}
                />
                <div className="composer-footer">
                  <div>
                    <button type="button" className="tool-button" aria-label="แนบไฟล์">＋</button>
                    <button type="button" className="tool-button" aria-label="คำตอบสำเร็จรูป">⌘</button>
                  </div>
                  <div className="send-group">
                    <span>Enter เพื่อส่ง</span>
                    <button className="send-button" disabled={!draft.trim() || isThinking} aria-label="ส่งข้อความ">↑</button>
                  </div>
                </div>
              </form>
              <p className="ai-disclaimer">คำตอบสร้างโดย AI กรุณาตรวจสอบข้อมูลสำคัญก่อนส่ง</p>
            </div>
          </section>

          <aside className="details-panel" aria-label="รายละเอียดลูกค้า">
            <section className="customer-card">
              <div className="customer-heading">
                <div className="avatar avatar--large">อ</div>
                <div><h2>อรยา วัฒนกุล</h2><p>ลูกค้าตั้งแต่ ก.พ. 2024</p></div>
              </div>
              <dl className="customer-details">
                <div><dt>อีเมล</dt><dd>oraya.w@email.com</dd></div>
                <div><dt>โทรศัพท์</dt><dd>089-***-2841</dd></div>
                <div><dt>ภาษา</dt><dd>ไทย</dd></div>
              </dl>
            </section>

            <section className="insight-card">
              <div className="card-heading"><h3>ภาพรวมลูกค้า</h3><span className="live-label">LIVE</span></div>
              <div className="metrics-row">
                <div><strong>฿4,890</strong><span>ยอดซื้อรวม</span></div>
                <div><strong>6</strong><span>คำสั่งซื้อ</span></div>
                <div><strong>1</strong><span>เคสที่เปิด</span></div>
              </div>
            </section>

            <section className="order-card">
              <div className="card-heading"><h3>คำสั่งซื้อล่าสุด</h3><button>ดูทั้งหมด</button></div>
              <div className="order-head"><strong>#SC-28491</strong><span className="status-pill">กำลังเตรียม</span></div>
              <p className="order-date">20 ก.ค. 2026 · 2 รายการ</p>
              <div className="order-total"><span>ยอดรวม</span><strong>฿1,290</strong></div>
              <div className="progress-track"><span /></div>
              <div className="progress-labels"><span>รับออเดอร์</span><strong>เตรียมสินค้า</strong><span>จัดส่ง</span></div>
            </section>

            <section className="quality-card">
              <div><span className="spark">✦</span><div><strong>ความมั่นใจของ AI</strong><p>อ้างอิงข้อมูลล่าสุดครบถ้วน</p></div></div>
              <strong className="score">96%</strong>
            </section>
          </aside>
        </div>
      </section>
    </main>
  );
}
