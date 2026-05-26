import { useState, useRef, useEffect } from "react";

import { askAI } from "../api/openrouter";

import {
  Send,
  Bot,
  User,
  Sparkles
} from "lucide-react";

export default function Chat() {

  const [input, setInput] = useState("");

  const [loading, setLoading] =
    useState(false);

  const [messages, setMessages] =
    useState([
      {
        sender: "ai",
        text:
          "👋 Welcome to MedAI Assistant. Ask me anything about health, reports, medicines, symptoms, fitness or wellness."
      }
    ]);

  const bottomRef = useRef(null);

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });

  }, [messages]);

  const handleSend = async () => {

    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      text: input
    };

    setMessages(prev => [
      ...prev,
      userMessage
    ]);

    const prompt = input;

    setInput("");

    setLoading(true);

    try {

      const aiReply =
        await askAI(prompt);

      console.log(
        "AI REPLY:",
        aiReply
      );

      setMessages(prev => [
        ...prev,
        {
          sender: "ai",
          text:
            aiReply ||
            "No response received."
        }
      ]);

    } catch (error) {

      console.error(error);

      setMessages(prev => [
        ...prev,
        {
          sender: "ai",
          text:
            "❌ Failed to get AI response."
        }
      ]);

    } finally {

      setLoading(false);

    }
  };

  const handleKeyDown = (e) => {

    if (e.key === "Enter") {

      handleSend();

    }
  };

  return (

    <div className="h-screen flex flex-col bg-slate-950 text-white">

      {/* HEADER */}

      <div className="border-b border-slate-800 p-6 flex items-center gap-4">

        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">

          <Sparkles size={26} />

        </div>

        <div>

          <h1 className="text-2xl font-bold">

            MedAI Assistant

          </h1>

          <p className="text-slate-400">

            AI Powered Healthcare Chat

          </p>

        </div>

      </div>

      {/* MESSAGES */}

      <div className="flex-1 overflow-y-auto p-6 space-y-5">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`flex ${
              msg.sender === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >

            <div
              className={`max-w-3xl px-5 py-4 rounded-3xl shadow-lg ${
                msg.sender === "user"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600"
                  : "bg-slate-900 border border-slate-800"
              }`}
            >

              <div className="flex gap-3">

                {msg.sender === "ai" ? (

                  <Bot
                    size={22}
                    className="mt-1 text-cyan-400"
                  />

                ) : (

                  <User
                    size={22}
                    className="mt-1"
                  />

                )}

                <div className="whitespace-pre-wrap leading-relaxed">

                  {msg.text}

                </div>

              </div>

            </div>

          </div>

        ))}

        {loading && (

          <div className="flex justify-start">

            <div className="bg-slate-900 border border-slate-800 rounded-3xl px-5 py-4">

              <div className="flex gap-2">

                <span className="animate-pulse">
                  ●
                </span>

                <span className="animate-pulse">
                  ●
                </span>

                <span className="animate-pulse">
                  ●
                </span>

              </div>

            </div>

          </div>

        )}

        <div ref={bottomRef}></div>

      </div>

      {/* INPUT AREA */}

      <div className="border-t border-slate-800 p-5">

        <div className="flex gap-3">

          <input
            value={input}
            onChange={(e)=>
              setInput(
                e.target.value
              )
            }
            onKeyDown={
              handleKeyDown
            }
            placeholder="Ask a medical question..."
            className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4 outline-none focus:border-cyan-500"
          />

          <button
            onClick={handleSend}
            disabled={loading}
            className="px-6 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition-all"
          >

            <Send size={20} />

          </button>

        </div>

      </div>

    </div>
  );
}