import React, { useState, useRef, useEffect } from "react";
import "./App.css";
import {
  FaPlus,FaSearch,FaRegCommentDots,FaRegFolder,FaRegStar,FaCode,FaSlidersH,FaMicrophone,FaPen,FaGraduationCap,FaMugHot,FaRegLightbulb,
} from "react-icons/fa";

export default function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const chatRef = useRef(null);
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);
  async function askAI() {
    if (!message.trim()) return;
    const userMessage = {
      text: message,
      sender: "user",
    };
    setMessages((prev) => [
      ...prev,
      userMessage,
      { text: "Thinking...", sender: "ai" },
    ]);
    const currentMessage = message;
    setMessage("");
    try {
      const response = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: currentMessage,
        }),
      });
      const data = await response.json();
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          text: data.reply || "No response",
          sender: "ai",
        };
        return updated;
      });
    } catch (err) {
      console.log(err);
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          text: "Error connecting to AI",
          sender: "ai",
        };
        return updated;
      });
    }
  }
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      askAI();
    }
  }
  return (
    <div className="app">
      {/* SIDEBAR */}
      <div className="sidebar">
        <div>
          <div className="logo">Claude</div>
          <div className="menu">
            <button className="menu-btn">
              <FaPlus /> New chat
            </button>
            <button className="menu-btn">
              <FaSearch /> Search
            </button>
            <button className="menu-btn">
              <FaRegCommentDots /> Chats
            </button>
            <button className="menu-btn">
              <FaRegFolder /> Projects
            </button>
            <button className="menu-btn">
              <FaRegStar /> Artifacts
            </button>
            <button className="menu-btn">
              <FaCode /> Code
            </button>
            <button className="menu-btn">
              <FaSlidersH /> Customize
            </button>
          </div>
        </div>
        <div className="bottom-user">
          <div className="avatar">S</div>
    <div>
            <div className="user-name">sami</div>
            <div className="user-plan">Free plan</div>
          </div>
        </div>
      </div>
      {/* MAIN */}
      <div className="main">
        <div className="top-bar">
          <div className="plan">
            Free plan · <span className="upgrade">Upgrade</span>
          </div>
        </div>
        <div className="hero">
          <h1 className="hero-title">
            <span className="star">✺</span> Evening, sami
          </h1>
        </div>
        {/* CHAT AREA */}
        <div ref={chatRef} className="chat-area">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={
                msg.sender === "user"
                  ? "message-row user-row"
                  : "message-row ai-row"
              }
            >
              <div
                className={
                  msg.sender === "user"
                    ? "bubble user-bubble"
                    : "bubble ai-bubble"
                }
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>
        {/* CHAT BOX */}
        <div className="chat-box">
          <input
            type="text"
            placeholder="How can I help you today?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            className="input"
          />
          <div className="chat-bottom">
            <div className="left-tools">
              <div className="icon-btn">
                <FaPlus />
              </div>
              <div className="model">vidIQ</div>
              <div className="model">Sonnet 4.6 ▼</div>
            </div>
            <div className="voice">
              <FaMicrophone />
            </div>
          </div>
        </div>
        {/* QUICK ACTIONS */}
        <div className="quick-actions">
          <button className="quick-btn">
            <FaCode /> Code
          </button>
          <button className="quick-btn">
            <FaPen /> Write
          </button>
          <button className="quick-btn">
            <FaGraduationCap /> Learn
          </button>
          <button className="quick-btn">
            <FaMugHot /> Life stuff
          </button>
<button className="quick-btn">
            <FaRegLightbulb /> Claude’s choice
          </button>
        </div>
      </div>
    </div>
  );
}