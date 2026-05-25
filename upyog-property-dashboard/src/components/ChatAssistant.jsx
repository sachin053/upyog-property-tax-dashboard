import { useState } from "react";
import { askGemini } from "../api";

const ChatAssistant = ({ summary }) => {
  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) return;

    const userMessage = {
      type: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const response = await askGemini(
        question,
        summary
      );

      const botMessage = {
        type: "bot",
        text: response,
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: "Error fetching AI response",
        },
      ]);
    }

    setQuestion("");

    setLoading(false);
  };

  return (
    <div className="chat-container">
      <h2>AI Chat Assistant</h2>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={
              msg.type === "user"
                ? "user-msg"
                : "bot-msg"
            }
          >
            <div className="message">
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="bot-msg">
            <div className="message">
              Thinking...
            </div>
          </div>
        )}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Ask something..."
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
        />

        <button onClick={handleAsk}>
          Ask
        </button>
      </div>
    </div>
  );
};

export default ChatAssistant;