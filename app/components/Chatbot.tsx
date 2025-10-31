'use client';

import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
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
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initial welcome message with suggestions
  const initialMessage = {
    role: "model",
    parts: [{
      text: "Hi! I'm Kurth's AI assistant. I can help you learn about Kurth's work or answer your web development questions."
    }]
  };

  // Suggested questions
  const suggestions = [
    "View Kurth's projects",
    "What's his tech stack?",
    "Help with React",
    "Explain Next.js",
    "CSS tips & tricks",
    "Get in touch"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Initialize chat with welcome message
  useEffect(() => {
    if (isOpen && chatHistory.length === 0) {
      setChatHistory([initialMessage]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [chatHistory, isOpen]);

  // Handle mobile viewport adjustments - only lock scroll on mobile
  useEffect(() => {
    if (isOpen && typeof window !== 'undefined') {
      const isMobile = window.innerWidth <= 768;
      
      if (isMobile) {
        // Prevent body scroll on mobile when chatbot is open
        document.body.classList.add('modal-open');
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
        document.body.style.height = '100%';
        
        return () => {
          document.body.classList.remove('modal-open');
          document.body.style.overflow = '';
          document.body.style.position = '';
          document.body.style.width = '';
          document.body.style.height = '';
        };
      }
    }
  }, [isOpen]);

  const handleSuggestionClick = (suggestion: string) => {
    setMessage(suggestion);
    setShowSuggestions(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setShowSuggestions(false);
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
        <div className="chatbot-header">
          <div className="header-content">
            <span className="header-title">Kurth AI</span>
            <span className="status-badge">
              <span className="status-dot"></span>
              Online
            </span>
          </div>
          <button onClick={onClose} className="chatbot-close-button">
            ✕
          </button>
        </div>

        <div className="chatbot-messages">
          {chatHistory.map((chatItem, index) => (
            <div key={index} className={`message ${chatItem.role}`}>
              {chatItem.role === "model" ? (
                <ReactMarkdown
                  components={{
                    p: ({ children }) => <p className="markdown-p">{children}</p>,
                    strong: ({ children }) => <strong className="markdown-strong">{children}</strong>,
                    em: ({ children }) => <em className="markdown-em">{children}</em>,
                    ul: ({ children }) => <ul className="markdown-ul">{children}</ul>,
                    ol: ({ children }) => <ol className="markdown-ol">{children}</ol>,
                    li: ({ children }) => <li className="markdown-li">{children}</li>,
                    code: ({ children }) => <code className="markdown-code">{children}</code>,
                    pre: ({ children }) => <pre className="markdown-pre">{children}</pre>,
                    h1: ({ children }) => <h1 className="markdown-h1">{children}</h1>,
                    h2: ({ children }) => <h2 className="markdown-h2">{children}</h2>,
                    h3: ({ children }) => <h3 className="markdown-h3">{children}</h3>,
                  }}
                >
                  {chatItem.parts[0].text}
                </ReactMarkdown>
              ) : (
                chatItem.parts[0].text
              )}
            </div>
          ))}
          
          {showSuggestions && chatHistory.length === 1 && (
            <div className="suggestions-container">
              <p className="suggestions-label">Suggested</p>
              <div className="suggestions-grid">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="suggestion-button"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="chatbot-input-container">
          <input
            ref={inputRef}
            type="text"
            className="chatbot-input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask anything..."
            disabled={loading}
            maxLength={1000}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
          />
          <button
            type="submit"
            className="chatbot-send-button"
            disabled={loading || !message.trim()}
          >
            {loading ? (
              <svg className="spinner" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.25"/>
                <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" opacity="0.75"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M3 10L17 10M17 10L11 4M17 10L11 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chatbot;
