import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Image,
  User,
  LogOut,
  HeartPulse
} from "lucide-react";

import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Sidebar({ setPage }) {

  const logout = async () => {
    try {
      await signOut(auth);
      window.location.reload();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-72 bg-slate-900 border-r border-slate-800 text-white flex flex-col">

      {/* Logo */}
      <div className="p-6 border-b border-slate-800">

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">

            <HeartPulse size={24} />

          </div>

          <div>
            <h1 className="text-2xl font-bold">
              MedAI Pro
            </h1>

            <p className="text-xs text-slate-400">
              AI Healthcare Platform
            </p>
          </div>

        </div>

      </div>

      {/* Menu */}
      <div className="flex-1 p-4 space-y-3">

        <button
          onClick={() => setPage("dashboard")}
          className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-slate-800 transition"
        >
          <LayoutDashboard />
          Dashboard
        </button>

        <button
          onClick={() => setPage("chat")}
          className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-slate-800 transition"
        >
          <MessageSquare />
          AI Chat
        </button>

        <button
          onClick={() => setPage("report")}
          className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-slate-800 transition"
        >
          <FileText />
          Medical Reports
        </button>

        <button
          onClick={() => setPage("image")}
          className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-slate-800 transition"
        >
          <Image />
          Image Analysis
        </button>

        <button
          onClick={() => setPage("profile")}
          className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-slate-800 transition"
        >
          <User />
          Profile
        </button>

      </div>

      {/* User Section */}

      <div className="p-5 border-t border-slate-800">

        <div className="bg-slate-800 rounded-xl p-4 mb-4">

          <p className="font-semibold truncate">
            {auth.currentUser?.email}
          </p>

          <p className="text-green-400 text-sm">
            Premium Account
          </p>

        </div>

        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 transition p-3 rounded-xl"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </div>
  );
}