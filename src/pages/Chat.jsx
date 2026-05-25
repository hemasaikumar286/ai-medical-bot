import { useState } from "react";

import { db } from "../firebase";

import {
  collection,
  addDoc,
} from "firebase/firestore";

import { askAI } from "../api/openrouter";

function Chat() {

  const [message, setMessage] =
    useState("");

  const [response, setResponse] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const sendMessage = async () => {

    if (!message) return;

    setLoading(true);

    try {

      // GET REAL AI RESPONSE
      const aiReply =
        await askAI(message);

      setResponse(aiReply);

      // SAVE TO FIREBASE
      await addDoc(
        collection(db, "chats"),
        {
          question: message,
          answer: aiReply,
          createdAt: new Date(),
        }
      );

      setMessage("");

    } catch (error) {

      console.log(error);

      setResponse(
        "AI request failed"
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div
      style={{
        background: "#0f172a",
        minHeight: "100vh",
        color: "white",
        padding: "40px",
        fontFamily: "sans-serif",
      }}
    >

      <h1
        style={{
          fontSize: "42px",
          marginBottom: "30px",
          color: "#06b6d4",
        }}
      >
        AI Medical Assistant
      </h1>

      <textarea
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        placeholder="Ask medical question..."
        style={{
          width: "100%",
          height: "140px",
          padding: "20px",
          borderRadius: "20px",
          background: "#1e293b",
          color: "white",
          border: "1px solid #334155",
          fontSize: "18px",
          outline: "none",
        }}
      />

      <button
        onClick={sendMessage}
        disabled={loading}
        style={{
          marginTop: "20px",
          padding: "15px 40px",
          borderRadius: "15px",
          background: "#06b6d4",
          border: "none",
          color: "white",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        {loading
          ? "Thinking..."
          : "Ask AI"}
      </button>

      <div
        style={{
          marginTop: "40px",
          background: "#1e293b",
          padding: "30px",
          borderRadius: "20px",
          border: "1px solid #334155",
        }}
      >

        <h2
          style={{
            marginBottom: "20px",
            color: "#06b6d4",
          }}
        >
          AI Response
        </h2>

        <p
          style={{
            lineHeight: "1.8",
            fontSize: "17px",
            color: "#e2e8f0",
            whiteSpace: "pre-wrap",
          }}
        >
          {response}
        </p>

      </div>

    </div>
  );
}

export default Chat;