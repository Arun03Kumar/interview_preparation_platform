import { useState } from "react";

import { sendMessage } from "../services/aiService";

function MockInterview() {
  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([]);

  const handleSend = async () => {
    if (!message) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setChat((prev) => [...prev, userMessage]);

    try {
      const response = await sendMessage(message);

      const botMessage = {
        sender: "bot",
        text: response.reply,
      };

      setChat((prev) => [...prev, botMessage]);

      setMessage("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="chat-container">
      <h2>AI Mock Interview</h2>

      <div className="chat-box">
        {chat.map((msg, index) => (
          <div key={index} className={msg.sender}>
            <p>
              <strong>{msg.sender}</strong>: {msg.text}
            </p>
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Ask interview question..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={handleSend}>Send</button>
    </div>
  );
}

export default MockInterview;
