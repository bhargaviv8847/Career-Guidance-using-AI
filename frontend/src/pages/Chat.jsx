// frontend/src/pages/Chat.jsx
import React, { useState, useRef, useEffect } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: 0, role: "system", text: "Hi! I'm CareerNavigator. Tell me what you need." }
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const sessionIdRef = useRef(`sess-${Math.random().toString(36).slice(2,9)}`);
  const containerRef = useRef(null);

  useEffect(() => {
    // scroll to bottom when new message added
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), role: "user", text };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setSending(true);

    try {
      const res = await fetch("http://127.0.0.1:5174/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, session: sessionIdRef.current })
      });

      const data = await res.json();
      const reply = (data && data.reply) ? data.reply : "Sorry, no reply from server.";
      const botMsg = { id: Date.now()+1, role: "bot", text: reply };
      setMessages(m => [...m, botMsg]);
    } catch (err) {
      const errMsg = { id: Date.now()+2, role: "bot", text: `Network error: ${err.message}` };
      setMessages(m => [...m, errMsg]);
    } finally {
      setSending(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={{fontWeight:700}}>CareerNavigator — AI Chat</div>
          <div style={{fontSize:12, color:"#666"}}>Interactive career guidance</div>
        </div>

        <div style={styles.messages} ref={containerRef}>
          {messages.map(m => (
            <div key={m.id} style={m.role === "user" ? styles.userMsg : styles.botMsg}>
              <div style={{fontSize:13, whiteSpace:"pre-wrap"}}>{m.text}</div>
            </div>
          ))}
        </div>

        <form onSubmit={onSubmit} style={styles.inputRow}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={sending ? "Waiting..." : "Type your question (e.g.,: 'Which career suits me?')"}
            style={styles.input}
            disabled={sending}
          />
          <button type="submit" style={styles.button} disabled={sending || !input.trim()}>
            {sending ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    padding: 20,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    minHeight: "70vh",
    background: "#f3f4f6"
  },
  card: {
    width: "100%",
    maxWidth: 820,
    borderRadius: 12,
    boxShadow: "0 6px 20px rgba(16,24,40,0.08)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    background: "#fff"
  },
  header: {
    padding: "18px 20px",
    borderBottom: "1px solid #eef2ff",
    background: "#fff"
  },
  messages: {
    padding: 20,
    minHeight: 360,
    maxHeight: 520,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: 12,
    background: "#fafafa"
  },
  userMsg: {
    alignSelf: "flex-end",
    background: "#4f46e5",
    color: "#fff",
    padding: "10px 14px",
    borderRadius: 12,
    maxWidth: "85%",
    boxShadow: "0 4px 12px rgba(79,70,229,0.12)"
  },
  botMsg: {
    alignSelf: "flex-start",
    background: "#fff",
    color: "#111827",
    padding: "10px 14px",
    borderRadius: 12,
    maxWidth: "85%",
    border: "1px solid #e6eefc"
  },
  inputRow: {
    display: "flex",
    gap: 10,
    padding: 16,
    borderTop: "1px solid #eee",
    background: "#fff"
  },
  input: {
    flex: 1,
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 14
  },
  button: {
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    padding: "10px 14px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600
  }
};
