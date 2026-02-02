import { useState } from "react";
import { ChatInput } from "./components/ChatInput";
import ChatMessages from "./components/ChatMessages";
import "./App.css";

function App() {
  const array = useState([
    {
      message: "hello chatbot",
      sender: "user",
      id: "id1",
    },
    {
      message: "Hi, how can i help you today?",
      sender: "chatbot",
      id: "id2",
    },
    {
      message: "Whats todays date?",
      sender: "user",
      id: "id3",
    },
    {
      message: "Today is 1/26/2026",
      sender: "chatbot",
      id: "id4",
    },
  ]);
  // another way to write the chatmessage and setchatmessage
  // const [chatMessages, setChatMessages] = array;
  const chatMessages = array[0];
  const setChatMessages = array[1];

  return (
    <div className="chatbot-container">
      <ChatMessages chatMessages={chatMessages} />{" "}
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
