"use client";

import { useState, useEffect, useRef } from "react";
import "./Chatbot.css"; // <-- THIS LINE IS VERY IMPORTANT

const Chatbot = () => {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: string; parts: { text: string }[] }[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setLoading(true);
    const userMessage = { role: "user", parts: [{ text: message }] };

    setChatHistory(prev => [...prev, userMessage]);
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
      
      setChatHistory(prev => [...prev, { role: "model", parts: [{ text: "" }] }]);

      const typeChunk = (chunk: string) => {
        return new Promise<void>(resolve => {
          const sanitizedChunk = chunk.replace(/undefined|null/gi, '');
          let i = 0;
          const type = () => {
            if (i < sanitizedChunk.length) {
              const char = sanitizedChunk[i];
              setChatHistory(prev => {
                return prev.map((chatItem, index) => {
                  if (index === prev.length - 1 && chatItem.role === 'model') {
                    return {
                      ...chatItem,
                      parts: [{ text: chatItem.parts[0].text + char }],
                    };
                  }
                  return chatItem;
                });
              });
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
      setChatHistory(prev => [...prev, { role: "model", parts: [{ text: "Sorry, something went wrong." }] }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-container">
      <button className="chatbot-button" onClick={() => setIsOpen(!isOpen)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" className="bi bi-robot" viewBox="0 0 16 16">
          <path d="M6 12.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5ZM.905 5.125A.5.5 0 0 1 1.5 4h13a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-7ZM3 8.062a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5ZM1.5 3a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.5-.5h-13ZM1.5 2a.5.5 0 0 0-.5.5v.5a.5.5 0 0 0 1 0v-.5a.5.5 0 0 0-.5-.5ZM14.5 2a.5.5 0 0 0-.5.5v.5a.5.5 0 0 0 1 0v-.5a.5.5 0 0 0-.5-.5ZM1.5 13a.5.5 0 0 0-.5.5v.5a.5.5 0 0 0 1 0v-.5a.5.5 0 0 0-.5-.5ZM14.5 13a.5.5 0 0 0-.5.5v.5a.5.5 0 0 0 1 0v-.5a.5.5 0 0 0-.5-.5Z"/>
        </svg>
      </button>
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">AI Assistant</div>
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
            <button type="submit" className="chatbot-send-button" disabled={loading}>
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
