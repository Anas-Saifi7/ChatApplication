// import React from "react";
// import "../styles/chat.css";
// import { FiSend, FiArrowLeft, FiLogOut } from "react-icons/fi";

// const ChatWindow = ({ user, onBack, isMobile, onLogout }) => {
//   if (!user) {
//     return (
//       <div className="chat-window">
//         <div className="empty-chat">
//           💬 Select a chat to start messaging
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="chat-window">
//       <div className="chat-header">
//   <div className="header-left">
//     {isMobile && (
//       <button className="back-btn" onClick={onBack}>
//         <FiArrowLeft />
//       </button>
//     )}

//     <div className="avatar">{user.name[0]}</div>

//     <div className="user-text">
//       <h4>{user.name}</h4>
//       <span>{user.online ? "Online" : "Offline"}</span>
//     </div>
//   </div>

//   <button className="logout-btn" onClick={onLogout}>
    
//        <FiLogOut />
//   </button>
// </div>


//       <div className="messages">
//         <div className="msg received">Hi! How are you?</div>
//         <div className="msg sent">I'm good, what about you?</div>
//       </div>

//       <div className="chat-input">
//         <input placeholder="Type a message..." />
//         <button>
//           <FiSend />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ChatWindow;

import React, { useState, useEffect, useRef } from "react";
import "../styles/chat.css";
import { FiSend, FiArrowLeft } from "react-icons/fi";
import io from "socket.io-client";

/* 🔌 SOCKET CONNECTION */
const socket = io("http://localhost:5000");

const ChatWindow = ({ user, onBack, isMobile, onLogout }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [seen, setSeen] = useState(false);

  const messagesEndRef = useRef(null);

  const myName = "anas"; // 🔴 later JWT/Auth se aayega

  /* 🔽 AUTO SCROLL */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  /* 📥 LOAD CHAT HISTORY */
  useEffect(() => {
    if (!user) return;

    fetch(`http://localhost:5000/api/messages/${myName}/${user.name}`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error(err));
  }, [user]);

  /* 🔐 JOIN PRIVATE ROOM */
  useEffect(() => {
    if (!user) return;

    socket.emit("joinRoom", {
      sender: myName,
      receiver: user.name,
    });
  }, [user]);

  /* 🔌 SOCKET LISTENERS */
  useEffect(() => {
    // receive message
    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
      setSeen(false);
    });

    // typing indicator
    socket.on("typing", () => setIsTyping(true));
    socket.on("stopTyping", () => setIsTyping(false));

    // seen indicator
    socket.on("messageSeen", () => setSeen(true));

    return () => {
      socket.off("receiveMessage");
      socket.off("typing");
      socket.off("stopTyping");
      socket.off("messageSeen");
    };
  }, []);

  /* 👁️ EMIT SEEN (jab messages change ho) */
  useEffect(() => {
    if (!user || messages.length === 0) return;

    socket.emit("messageSeen", {
      sender: myName,
      receiver: user.name,
    });
  }, [messages]);

  /* ✉ SEND MESSAGE */
  const sendMessage = async () => {
    if (!input.trim() || !user) return;

    const msgData = {
      sender: myName,
      receiver: user.name,
      text: input,
    };

    // optimistic UI
    setMessages((prev) => [...prev, msgData]);
    setInput("");
    setSeen(false);

    // save to DB
    await fetch("http://localhost:5000/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(msgData),
    });

    // emit socket
    socket.emit("sendMessage", msgData);
  };

  /* 🚫 NO CHAT SELECTED */
  if (!user) {
    return (
      <div className="chat-window">
        <div className="empty-chat">💬 Select a chat to start messaging</div>
      </div>
    );
  }

  return (
    <div className="chat-window">
      {/* ===== HEADER ===== */}
      <div className="chat-header">
        <div className="header-left">
          {isMobile && (
            <button className="back-btn" onClick={onBack}>
              <FiArrowLeft />
            </button>
          )}
          <div className="avatar">{user.name[0]}</div>
          <div className="user-text">
            <h4>{user.name}</h4>
            <span>{user.online ? "Online" : "Offline"}</span>
          </div>
        </div>

        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

      {/* ===== MESSAGES ===== */}
      <div className="messages">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`msg ${msg.sender === myName ? "sent" : "received"}`}
          >
            {msg.text}

            {/* Seen / Delivered */}
            {msg.sender === myName && i === messages.length - 1 && (
              <span className="seen-text">
                {seen ? "Seen" : "Delivered"}
              </span>
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="typing-indicator">
            {user.name} is typing...
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ===== INPUT ===== */}
      <div className="chat-input">
        <input
          value={input}
          onChange={(e) => {
            setInput(e.target.value);

            socket.emit("typing", {
              sender: myName,
              receiver: user.name,
            });

            setTimeout(() => {
              socket.emit("stopTyping", {
                sender: myName,
                receiver: user.name,
              });
            }, 800);
          }}
          placeholder="Type a message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>
          <FiSend />
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
