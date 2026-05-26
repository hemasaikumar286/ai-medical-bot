import { useState, useRef, useEffect } from "react";

import { askAI } from "../services/openrouter";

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
          "👋 Welcome to MedAI Assistant. Ask me about symptoms, medicines, reports, health tips or medical information."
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

    const userText = input;

    setMessages(prev => [
      ...prev,
      {
        sender: "user",
        text: userText
      }
    ]);

    setInput("");

    setLoading(true);

    try {

      const aiReply =
        await askAI(userText);

      setMessages(prev => [
        ...prev,
        {
          sender: "ai",
          text: aiReply
        }
      ]);

    } catch (error) {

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

    <div className="min-h-screen bg-slate-950 text-white flex flex-col">

      {/* HEADER */}

      <div className="border-b border-slate-800 p-6 flex items-center gap-3">

        <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">

          <Sparkles size={22} />

        </div>

        <div>

          <h1 className="text-2xl font-bold">

            MedAI Assistant

          </h1>

          <p className="text-slate-400">

            AI Powered Medical Chat

          </p>

        </div>

      </div>

      {/* CHAT AREA */}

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
              className={`max-w-3xl rounded-3xl px-5 py-4 shadow-xl ${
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

                <span className="animate-bounce">
                  ●
                </span>

                <span className="animate-bounce delay-150">
                  ●
                </span>

                <span className="animate-bounce delay-300">
                  ●
                </span>

              </div>

            </div>

          </div>

        )}

        <div ref={bottomRef}></div>

      </div>

      {/* INPUT */}

      <div className="border-t border-slate-800 p-5">

        <div className="max-w-6xl mx-auto flex gap-3">

          <input
            value={input}
            onChange={(e) =>
              setInput(e.target.value)
            }
            onKeyDown={handleKeyDown}
            placeholder="Ask any medical question..."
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