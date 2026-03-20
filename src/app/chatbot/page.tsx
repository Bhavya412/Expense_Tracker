"use client";

import React from "react";
import Chatbot from "../components/Chatbot";

const ChatbotPage: React.FC = () => {
  return (
    <main className="flex justify-center items-center min-h-screen bg-gray-100">
      <Chatbot />
    </main>
  );
};

export default ChatbotPage;
