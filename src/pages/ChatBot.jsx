import Sidebar from "../components/Sidebar";
import ChatUI from "../components/ChatUI";

function ChatBot() {
  return (
    <div className="flex bg-black">

      <Sidebar />

      <div className="flex-1">
        <ChatUI />
      </div>

    </div>
  );
}

export default ChatBot;