import React, { useState, useRef, useEffect } from "react";

export default function AIAdvisor() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [history, setHistory] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [chatStarted, setChatStarted] = useState(false);
  const session = useRef(Math.random().toString(36).slice(2, 10));

  // ✅ Load and sort chats by latest first on mount
  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem("aiChatHistory") || "[]");
    const sorted = savedHistory.sort((a, b) => b.id - a.id);
    setHistory(sorted);
  }, []);

  // ✅ Save history to localStorage every time it changes
  useEffect(() => {
    const sorted = [...history].sort((a, b) => b.id - a.id);
    localStorage.setItem("aiChatHistory", JSON.stringify(sorted));
  }, [history]);

  // ✅ Save unfinished chat when page refreshes
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (messages.length > 0) {
        if (activeChat) {
          const updatedHistory = history.map((h) =>
            h.id === activeChat ? { ...h, messages } : h
          );
          localStorage.setItem("aiChatHistory", JSON.stringify(updatedHistory));
        } else {
          const newChat = {
            id: Date.now(),
            title: messages[0]?.content?.slice(0, 40) || "New Chat",
            messages,
          };
          const updatedHistory = [newChat, ...history];
          localStorage.setItem("aiChatHistory", JSON.stringify(updatedHistory));
        }
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [messages, activeChat, history]);

  async function sendMessage() {
    const text = input.trim();
    if (!text) return;

    // ✅ When user first searches, move bar to bottom
    if (!chatStarted) {
      setChatStarted(true);
      setTimeout(() => {
        const chatArea = document.querySelector(".messages-area");
        if (chatArea) chatArea.scrollTop = chatArea.scrollHeight;
      }, 300);
    }

    const userMsg = { role: "user", content: text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setTyping(true);

    try {
   const res = await fetch("http://127.0.0.1:5174/api/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ message: text, session: session.current }),
});



    

      const data = await res.json();
      const reply = data.reply || "⚠️ Unable to get a reply.";
      const newMessages = [...updatedMessages, { role: "assistant", content: reply }];
      setMessages(newMessages);

      // ✅ Save & sort history instantly
      let updatedHistory;
      if (!activeChat) {
        const newChat = {
          id: Date.now(),
          title: text.slice(0, 40) + "...",
          messages: newMessages,
        };
        updatedHistory = [newChat, ...history];
        setHistory(updatedHistory);
        setActiveChat(newChat.id);
      } else {
        updatedHistory = history.map((h) =>
          h.id === activeChat ? { ...h, messages: newMessages } : h
        );
        setHistory(updatedHistory);
      }

      updatedHistory.sort((a, b) => b.id - a.id);
      localStorage.setItem("aiChatHistory", JSON.stringify(updatedHistory));
    } catch (e) {
      const errorMsg = { role: "assistant", content: "⚠️ Unable to reach AI. Try again." };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setTyping(false);
    }
  }

  const handleNewChat = () => {
    setMessages([]);
    setActiveChat(null);
    setChatStarted(false);
  };

  const loadChat = (id) => {
    const chat = history.find((h) => h.id === id);
    if (chat) {
      setMessages(chat.messages);
      setActiveChat(id);
      setChatStarted(true);
    }
  };

  return (
    <div className="aiadvisor-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h3>💬 Chats</h3>
          <button onClick={handleNewChat} className="btn small">+ New</button>
        </div>

        <div className="chat-history">
          {history.length === 0 ? (
            <p className="muted">No previous chats</p>
          ) : (
            history.map((h) => (
              <button
                key={h.id}
                onClick={() => loadChat(h.id)}
                className={`chat-item ${activeChat === h.id ? "active" : ""}`}
              >
                {h.title}
              </button>
            ))
          )}
        </div>

        <div className="sidebar-footer">
          <p>Built with ❤️ for Career Guidance AI</p>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className={`chat-main ${chatStarted ? "started" : "landing"}`}>
        {!chatStarted ? (
          <div className="welcome">
            <h1>What’s on your mind today?</h1>
            <p className="muted">
              Explore careers, courses, and growth opportunities — powered by AI.
            </p>
            <div className="input-row center">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Search careers, skills, or ask anything..."
              />
              <button onClick={sendMessage}>Search</button>
            </div>
          </div>
        ) : (
          <div className="chat-window">
            <div className="messages-area">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`msg ${m.role}`}
                  dangerouslySetInnerHTML={{
                    __html: m.content
                      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                      .replace(/#### (.*?)(?=\n|$)/g, "<h4>$1</h4>")
                      .replace(/### (.*?)(?=\n|$)/g, "<h3>$1</h3>")
                      .replace(/## (.*?)(?=\n|$)/g, "<h2>$1</h2>")
                      .replace(/# (.*?)(?=\n|$)/g, "<h1>$1</h1>")
                      .replace(/\n\d+\.\s/g, "<br><strong>•</strong> ")
                      .replace(/\n-/g, "<br>•")
                      .replace(/\n/g, "<br>")
                  }}
                ></div>
              ))}
              {typing && <div className="typing">AI is typing…</div>}
            </div>

            <div className="input-row bottom">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type your message..."
              />
              <button onClick={sendMessage}>Send</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
