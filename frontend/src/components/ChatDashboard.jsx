import React from "react";
import "../styles/dashboard.css";
import { FiSearch } from "react-icons/fi";

const users = [
  { id: 1, name: "Sarah", msg: "How are you?", time: "1:00 PM", online: true },
  { id: 2, name: "John", msg: "Working on project", time: "12:30 PM", online: false },
  { id: 3, name: "Rahul", msg: "Let's meet today", time: "4:35 PM", online: true },
  { id: 4, name: "Emily", msg: "Sure!", time: "5:32 AM", online: false },
];


const ChatDashboard = ({ onSelectChat }) => {
  return (
    <div className="sidebar">
      <h3>Chats</h3>

      <div className="search-box">
        <FiSearch />
        <input placeholder="Search" />
      </div>

      <div className="chat-list">
        {users.map((u, id) => (
          <div
            className="chat-item"
            key={u.id}
            onClick={() => {
  console.log("Clicked user:", u);
  onSelectChat(u);
}}

          >
            <div className="avatar">
              {u.name[0]}
              {u.online && <span className="online-dot"></span>}
            </div>

            <div className="chat-info">
              <h4>{u.name}</h4>
              <p>{u.msg}</p>
            </div>

            <span className="time">{u.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatDashboard;
