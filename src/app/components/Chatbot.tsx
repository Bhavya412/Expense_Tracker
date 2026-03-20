"use client";

import React, { useState, useRef, useEffect } from "react";
import { RefreshCw, X, Send, Paperclip } from "lucide-react";

interface Message {
  type: "bot" | "user";
  text: string;
}

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { type: "bot", text: "Hi, There MSME BOT here to help you" },
  ]);
  const [input, setInput] = useState<string>("");

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Current date
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  // Send message
  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { type: "user", text: input }]);
    setInput("");

    // Simulated bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "Sorry, I don't understand that yet." },
      ]);
    }, 500);
  };

  // Reset chat
  const handleReset = () => {
    setMessages([{ type: "bot", text: "Hi, There MSME BOT here to help you" }]);
    setInput("");
  };

  // Handle file upload
  const handleUpload = () => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.onchange = (e: any) => {
      const file = e.target.files[0];
      if (file) {
        setMessages((prev) => [
          ...prev,
          { type: "user", text: `Uploaded file: ${file.name}` },
        ]);
      }
    };
    fileInput.click();
  };

  return (
    <div className="w-[400px] h-[600px] bg-[#F4F5F7] flex flex-col rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#F4F5F7] border-b border-black">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <img
              src="/images/MSME-logo.png"
              alt="MSME 360 Bot"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-black font-bold text-lg">MSME BOT</h2>
        </div>
        <div className="flex items-center space-x-2">
          <RefreshCw className="text-black cursor-pointer" onClick={handleReset} />
          <X className="text-black cursor-pointer" />
        </div>
      </div>

      {/* Chat Body */}
      <div className="flex-1 p-4 overflow-y-auto flex flex-col space-y-4">
        {/* Date */}
        <div className="flex items-center justify-center text-gray-400 text-sm">
          <hr className="flex-1 border-t border-black/20" />
          <span className="px-2">{formattedDate}</span>
          <hr className="flex-1 border-t border-black/20" />
        </div>

        {/* Messages */}
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.type === "bot" ? "flex-row" : "flex-row-reverse"
            } items-start space-x-2`}
          >
            {/* Avatar */}
            {msg.type === "bot" ? (
              <div className="w-8 h-8 rounded-full overflow-hidden">
                <img
                  src="/images/MSME-logo.png"
                  alt="MSME 360 Bot"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#E0D7F7] flex items-center justify-center text-[#2D2D5F]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5.121 17.804A4 4 0 018 15h8a4 4 0 012.879 2.804M12 12a4 4 0 100-8 4 4 0 000 8z"
                  />
                </svg>
              </div>
            )}

            {/* Message Bubble */}
            <div className="p-3 rounded-xl max-w-[70%] bg-white text-black">
              {msg.text}
            </div>
          </div>
        ))}

        <div ref={chatEndRef}></div>
      </div>

      {/* Input Footer with Upload Icon */}
      <div className="px-4 py-3 border-t border-black/20 bg-[#F4F5F7]">
        <div className="flex items-center space-x-2">
          {/* Upload Icon */}
          <button
            onClick={handleUpload}
            className="p-3 bg-white rounded-full border border-black/20 flex items-center justify-center hover:bg-gray-100"
          >
            <Paperclip className="text-[#2D2D5F]" />
          </button>

          {/* Text Input */}
          <input
            type="text"
            className="flex-1 p-3 rounded-full border border-black/20 focus:outline-none placeholder:text-gray-500 text-black"
            placeholder="send message"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />

          {/* Send Button */}
          <button
            className="p-3 bg-[#2D2D5F] rounded-full text-white flex items-center justify-center"
            onClick={handleSend}
          >
            <Send />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
