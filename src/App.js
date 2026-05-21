import React, { useState, useRef, useEffect } from "react";
import "./App.css";
import {
  FaPlus,FaSearch,FaRegCommentDots,FaRegFolder,FaRegStar,FaCode,FaSlidersH,FaMicrophone,FaPen,FaGraduationCap,FaMugHot,FaRegLightbulb,
} from "react-icons/fa";
export default function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const chatRef = useRef(null);
  /* ================= MENU DATA ================= */
  const menuItems = [
    { icon: <FaPlus />, text: "New chat" },
    { icon: <FaSearch />, text: "Search" },
    { icon: <FaRegCommentDots />, text: "Chats" },
    { icon: <FaRegFolder />, text: "Projects" },
    { icon: <FaRegStar />, text: "Artifacts" },
    { icon: <FaCode />, text: "Code" },
    { icon: <FaSlidersH />, text: "Customize" },
  ];
  const quickActions = [
    { icon: <FaCode />, text: "Code" },
    { icon: <FaPen />, text: "Write" },
    { icon: <FaGraduationCap />, text: "Learn" },
    { icon: <FaMugHot />, text: "Life stuff" },
    { icon: <FaRegLightbulb />, text: "Claude’s choice" },
  ];
  /* ================= AUTO SCROLL ================= */
  useEffect(() => {
    chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);
  /* ================= HELPERS ================= */
  function updateLastAIMessage(text) {
    setMessages((prev) => {
      const updated = [...prev];
      updated[updated.length - 1] = {
        text,
        sender: "ai",
      };
      return updated;
    });
  }
  /* ================= AI CHAT ================= */
  async function askAI() {
    if (!message.trim()) return;
    const currentMessage = message;
    setMessages((prev) => [
      ...prev,
      { text: currentMessage, sender: "user" },
      { text: "Thinking...", sender: "ai" },
    ]);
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
      updateLastAIMessage(data.reply || "No response");
    } catch (err) {
      console.log(err);
   updateLastAIMessage("Error connecting to AI");
    }
  }
  /* ================= ENTER KEY ================= */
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
            {menuItems.map((item, index) => (
              <button key={index} className="menu-btn">
                {item.icon}
                {item.text}
              </button>
            ))}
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
          {messages.map((msg, index) => {
            const isUser = msg.sender === "user";

            return (
              <div
                key={index}
                className={`message-row ${
                  isUser ? "user-row" : "ai-row"
                }`}
              >
                <div
                  className={`bubble ${
                    isUser
                      ? "user-bubble"
                      : "ai-bubble"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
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
              <div className="model">
                Sonnet 4.6 ▼
              </div>
            </div>
            <div className="voice">
              <FaMicrophone />
            </div>
          </div>
        </div>
        {/* QUICK ACTIONS */}
        <div className="quick-actions">
          {quickActions.map((item, index) => (
            <button key={index} className="quick-btn">
              {item.icon}
              {item.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}