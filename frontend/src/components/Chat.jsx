
import { useState } from "react";
import { sendMessage } from "../services/api";
import "./Chat.css";

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! 👋 I'm Fundora AI. Tell me about your startup and funding requirements, and I'll help you explore potential funding opportunities in India."
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Read the saved startup profile
  const getStartupProfile = () => {
    try {
      const savedProfile = localStorage.getItem("fundoraStartupProfile");
      return savedProfile ? JSON.parse(savedProfile) : null;
    } catch (error) {
      console.error("Unable to read startup profile:", error);
      return null;
    }
  };

  async function handleSend(e) {
    e.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: question }
    ]);

    setInput("");
    setLoading(true);

    try {
      const profile = getStartupProfile();

      const reply = await sendMessage(question, profile);

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: reply }
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            "Sorry, I couldn't connect to IBM Granite. Please check that your backend is running and try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chat-container">
      <header className="chat-header">
        <div className="chat-logo">✦</div>
        <div>
          <h2>Fundora AI</h2>
          <p>IBM Granite-powered funding assistant</p>
        </div>
        <span className="online-status">● Online</span>
      </header>

      <div className="chat-messages">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`message ${message.role}`}
          >
            <div className="message-label">
              {message.role === "assistant"
                ? "FUNDORA AI"
                : "YOU"}
            </div>

            <div className="message-content">
              {message.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="message assistant">
            <div className="message-label">FUNDORA AI</div>
            <div className="message-content">
              Thinking... ✨
            </div>
          </div>
        )}
      </div>

      <form className="chat-input-area" onSubmit={handleSend}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Fundora AI about startup funding..."
          disabled={loading}
        />

        <button type="submit" disabled={loading || !input.trim()}>
          Send ↗
        </button>
      </form>

      <p className="chat-disclaimer">
        AI-generated guidance. Verify funding details with official sources.
      </p>
    </div>
  );
}
