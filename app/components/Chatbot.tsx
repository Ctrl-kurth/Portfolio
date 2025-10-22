'use client';

import { useState, useEffect, useRef } from "react";
import "./Chatbot.css";

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onClose }) => {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<
    { role: string; parts: { text: string }[] }[]
  >([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [chatHistory, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);

    const userMessage = { role: "user", parts: [{ text: message }] };
    setChatHistory((prev) => [...prev, userMessage]);

    const currentMessage = message;
    setMessage("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: currentMessage }),
      });

      if (!response.body) throw new Error("Response body is null");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      setChatHistory((prev) => [
        ...prev,
        { role: "model", parts: [{ text: "" }] },
      ]);

      const typeChunk = (chunk: string) => {
        return new Promise<void>((resolve) => {
          const sanitizedChunk = chunk.replace(/undefined|null/gi, "");
          let i = 0;

          const type = () => {
            if (i < sanitizedChunk.length) {
              const char = sanitizedChunk[i];
              setChatHistory((prev) =>
                prev.map((chatItem, index) => {
                  if (
                    index === prev.length - 1 &&
                    chatItem.role === "model"
                  ) {
                    return {
                      ...chatItem,
                      parts: [
                        { text: chatItem.parts[0].text + char },
                      ],
                    };
                  }
                  return chatItem;
                })
              );
              i++;
              setTimeout(type, 30);
            } else {
              resolve();
            }
          };
          type();
        });
      };

      const processStream = async () => {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          const chunkText = decoder.decode(value, { stream: true });
          await typeChunk(chunkText);
        }
      };

      await processStream();
    } catch (error) {
      console.error("Error fetching response:", error);
      setChatHistory((prev) => [
        ...prev,
        { role: "model", parts: [{ text: "Sorry, something went wrong." }] },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="chatbot-container">
      <div className="chatbot-window">
        <div className="chatbot-header relative flex items-center justify-center bg-gray-900 text-white font-semibold p-3">
          Chat with Kurth AI
          <button onClick={onClose} className="chatbot-close-button">
            ✖
          </button>
        </div>

        <div className="chatbot-messages">
          {chatHistory.map((chatItem, index) => (
            <div key={index} className={`message ${chatItem.role}`}>
              {chatItem.parts[0].text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="chatbot-input-container">
          <input
            type="text"
            className="chatbot-input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            disabled={loading}
          />
          <button
            type="submit"
            className="chatbot-send-button"
            disabled={loading}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;
