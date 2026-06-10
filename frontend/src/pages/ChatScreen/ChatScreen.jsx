import React, { useState } from "react";
import "./ChatScreen.css";

function ChatScreen() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [messageInput, setMessageInput] = useState("");

  const [chats, setChats] = useState([
    {
      id: 1,
      name: "Ramesh Kumar",
      avatar: "👨",
      lastMessage: "Is the car still available for test drive?",
      time: "10:32 AM",
      unread: 2,
      online: true,
      car: "Mahindra XUV700",
      messages: [
        {
          id: 1,
          text: "Hi, I am interested in your Mahindra XUV700",
          sender: "user",
          time: "10:00 AM",
        },
        {
          id: 2,
          text: "Hello! Yes, the car is available. Would you like to schedule a test drive?",
          sender: "seller",
          time: "10:05 AM",
        },
        {
          id: 3,
          text: "Yes, when can I come?",
          sender: "user",
          time: "10:10 AM",
        },
        {
          id: 4,
          text: "You can come today between 2-6 PM. Our showroom is in Andheri East",
          sender: "seller",
          time: "10:15 AM",
        },
        {
          id: 5,
          text: "Is the car still available for test drive?",
          sender: "user",
          time: "10:30 AM",
        },
        {
          id: 6,
          text: "Yes, it's available. Please confirm your visiting time",
          sender: "seller",
          time: "10:32 AM",
        },
      ],
    },
    {
      id: 2,
      name: "Priya Sharma",
      avatar: "👩",
      lastMessage: "What is the final price?",
      time: "Yesterday",
      unread: 0,
      online: false,
      car: "Hyundai Creta",
      messages: [
        {
          id: 1,
          text: "Hi, I saw your Hyundai Creta listing",
          sender: "user",
          time: "Yesterday 3:00 PM",
        },
        {
          id: 2,
          text: "Yes, it's a 2022 model in excellent condition",
          sender: "seller",
          time: "Yesterday 3:05 PM",
        },
        {
          id: 3,
          text: "What is the final price?",
          sender: "user",
          time: "Yesterday 3:10 PM",
        },
      ],
    },
    {
      id: 3,
      name: "Amit Singh",
      avatar: "👨‍💼",
      lastMessage: "Can I get financing options?",
      time: "Yesterday",
      unread: 1,
      online: true,
      car: "Toyota Innova",
      messages: [
        {
          id: 1,
          text: "Interested in your Toyota Innova",
          sender: "user",
          time: "Yesterday 6:00 PM",
        },
        {
          id: 2,
          text: "Great choice! When would you like to see it?",
          sender: "seller",
          time: "Yesterday 6:10 PM",
        },
        {
          id: 3,
          text: "Can I get financing options?",
          sender: "user",
          time: "Yesterday 6:15 PM",
        },
      ],
    },
    {
      id: 4,
      name: "Neha Gupta",
      avatar: "👩‍🎓",
      lastMessage: "Thanks for your response!",
      time: "2 days ago",
      unread: 0,
      online: false,
      car: "Honda City",
      messages: [
        {
          id: 1,
          text: "Is the Honda City still available?",
          sender: "user",
          time: "2 days ago",
        },
        {
          id: 2,
          text: "Yes, it's available. Would you like to see it?",
          sender: "seller",
          time: "2 days ago",
        },
        {
          id: 3,
          text: "Thanks for your response!",
          sender: "user",
          time: "2 days ago",
        },
      ],
    },
    {
      id: 5,
      name: "Vikram Patel",
      avatar: "👨‍🔧",
      lastMessage: "Send me more photos",
      time: "2 days ago",
      unread: 0,
      online: false,
      car: "Maruti Suzuki Swift",
      messages: [
        {
          id: 1,
          text: "Send me more photos of the Swift",
          sender: "user",
          time: "2 days ago",
        },
        {
          id: 2,
          text: "Sure, sending you the photos now",
          sender: "seller",
          time: "2 days ago",
        },
      ],
    },
  ]);

  const handleSendMessage = () => {
    if (messageInput.trim() === "" || !selectedChat) return;

    const newMessage = {
      id: selectedChat.messages.length + 1,
      text: messageInput,
      sender: "user",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updatedChats = chats.map((chat) => {
      if (chat.id === selectedChat.id) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
          lastMessage: messageInput,
          time: newMessage.time,
        };
      }
      return chat;
    });

    setChats(updatedChats);
    setSelectedChat({
      ...selectedChat,
      messages: [...selectedChat.messages, newMessage],
      lastMessage: messageInput,
      time: newMessage.time,
    });
    setMessageInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-sidebar">
        <div className="sidebar-header">
          <div className="user-profile">
            <div className="user-avatar">🚗</div>
            <div className="user-info">
              <h3>CarDeals India</h3>
              <span>Online</span>
            </div>
          </div>
          <div className="search-bar">
            <input type="text" placeholder="🔍 Search conversations..." />
          </div>
        </div>

        <div className="chat-list">
          {chats.map((chat) => (
            <div
              key={chat.id}
              className={`chat-item ${
                selectedChat?.id === chat.id ? "active" : ""
              }`}
              onClick={() => setSelectedChat(chat)}
            >
              <div className="chat-avatar">
                <span className="avatar-emoji">{chat.avatar}</span>
                {chat.online && <span className="online-dot"></span>}
              </div>
              <div className="chat-preview">
                <div className="chat-name-row">
                  <h4>{chat.name}</h4>
                  <span className="chat-time">{chat.time}</span>
                </div>
                <div className="chat-message-row">
                  <p className="car-model">{chat.car}</p>
                  <p className="last-message">
                    {chat.lastMessage.substring(0, 35)}
                  </p>
                </div>
              </div>
              {chat.unread > 0 && (
                <div className="unread-badge">{chat.unread}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="chat-main">
        {selectedChat ? (
          <>
            <div className="chat-header">
              <div className="chat-header-info">
                <span className="header-avatar">{selectedChat.avatar}</span>
                <div>
                  <h3>{selectedChat.name}</h3>
                  <div className="car-detail-badge">
                    <span className="car-icon">🚙</span>
                    <span>{selectedChat.car}</span>
                  </div>
                </div>
              </div>
              <div className="header-actions">
                <button className="header-btn">📞</button>
                <button className="header-btn">📹</button>
                <button className="header-btn">🔍</button>
              </div>
            </div>

            <div className="messages-area">
              {selectedChat.messages.map((message) => (
                <div
                  key={message.id}
                  className={`message ${
                    message.sender === "user"
                      ? "message-sent"
                      : "message-received"
                  }`}
                >
                  <div className="message-bubble">
                    <p>{message.text}</p>
                    <span className="message-time">{message.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="message-input-area">
              <div className="attachment-options">
                <button className="attach-btn">📎</button>
                <button className="attach-btn">😊</button>
                <button className="attach-btn">📷</button>
              </div>
              <div className="input-wrapper">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
                <button className="send-btn" onClick={handleSendMessage}>
                  Send →
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="no-chat-selected">
            <div className="no-chat-content">
              <div className="no-chat-icon">💬</div>
              <h3>Select a conversation</h3>
              <p>Choose a chat from the sidebar to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatScreen;
