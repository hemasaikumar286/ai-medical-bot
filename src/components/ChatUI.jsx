import { useState } from "react";
import { SendHorizonal } from "lucide-react";
import { sendMessageToAI } from "../api/openrouter";

function ChatUI() {
  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([
    {
      role: "assistant",
      content:
        "Hello 👋 I am your AI Medical Assistant. Describe your symptoms.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message) return;

    const userMessage = {
      role: "user",
      content: message,
    };

    setChat((prev) => [...prev, userMessage]);

    setLoading(true);

    const aiReply = await sendMessageToAI(message);

    const assistantMessage = {
      role: "assistant",
      content: aiReply,
    };

    setChat((prev) => [...prev, assistantMessage]);

    setMessage("");

    setLoading(false);
  };

  return (
    <div className="flex flex-col h-screen bg-[#050816] text-white">

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-8 space-y-6">

        {chat.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-xl p-5 rounded-3xl ${
                msg.role === "user"
                  ? "bg-cyan-500"
                  : "bg-cyan-500/10 border border-cyan-500/20"
              }`}
            >
              <p>{msg.content}</p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="bg-cyan-500/10 border border-cyan-500/20 p-5 rounded-3xl max-w-xs">
            AI is typing...
          </div>
        )}

      </div>

      {/* Input */}
      <div className="p-5 border-t border-gray-800 bg-black">

        <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-4">

          <input
            type="text"
            placeholder="Describe your symptoms..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="bg-transparent outline-none flex-1 text-white"
          />

          <button
            onClick={handleSend}
            className="bg-cyan-500 hover:bg-cyan-600 p-3 rounded-xl transition"
          >
            <SendHorizonal size={20} />
          </button>

        </div>

      </div>
    </div>
  );
}

export default ChatUI;