import { useState } from "react";
import { signOut } from "firebase/auth";
import LanguageSwitcher
from "./LanguageSwitcher";
import {
  Bell,
  Search,
  User,
  LogOut,
  Settings
} from "lucide-react";

import { auth } from "../firebase";

export default function Topbar({ setLoggedIn }) {

  const [showMenu,setShowMenu] =
    useState(false);

  const [showNotifications,setShowNotifications] =
    useState(false);

  const user = auth.currentUser;

  const logout = async () => {

    await signOut(auth);

    if(setLoggedIn){
      setLoggedIn(false);
    }

    window.location.reload();
  };

  return (

    <div className="h-20 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8">

      {/* SEARCH */}

      <div className="relative w-[350px]">

        <Search
          size={18}
          className="absolute left-4 top-4 text-slate-400"
        />

        <input
          placeholder="Search reports, scans, AI chat..."
          className="w-full bg-slate-800 text-white rounded-xl py-3 pl-12 pr-4 outline-none border border-slate-700"
        />

      </div>

      {/* RIGHT */}

      <div className="flex items-center gap-5">

        {/* BELL */}

        <div className="relative">

          <button
            onClick={() =>
              setShowNotifications(
                !showNotifications
              )
            }
            className="bg-slate-800 p-3 rounded-xl hover:bg-slate-700"
          >
            <Bell size={20}/>
          </button>

          {showNotifications && (

            <div className="absolute right-0 mt-3 w-80 bg-slate-900 border border-slate-700 rounded-2xl p-4 z-50">

              <h2 className="font-bold mb-4">
                Notifications
              </h2>

              <div className="space-y-3 text-sm">

                <div className="bg-slate-800 p-3 rounded-xl">
                  PDF analysis completed
                </div>

                <div className="bg-slate-800 p-3 rounded-xl">
                  New AI recommendation available
                </div>

                <div className="bg-slate-800 p-3 rounded-xl">
                  Medical image processed
                </div>

              </div>

            </div>

          )}

        </div>

        {/* PROFILE */}

        <div className="relative">

          <button
            onClick={() =>
              setShowMenu(!showMenu)
            }
            className="flex items-center gap-3 bg-slate-800 px-4 py-2 rounded-xl hover:bg-slate-700"
          >

            <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">

              <User size={18}/>
            </div>

            <div className="text-left">

              <div className="font-semibold">

                {
                  user?.displayName ||
                  "Medical User"
                }

              </div>

              <div className="text-xs text-slate-400">

                {
                  user?.email
                }

              </div>

            </div>

          </button>

          {showMenu && (

            <div className="absolute right-0 mt-3 w-56 bg-slate-900 border border-slate-700 rounded-2xl p-2 z-50">

              <button
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800"
              >
                <User size={18}/>
                Profile
              </button>

              <button
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800"
              >
                <Settings size={18}/>
                Settings
              </button>

              <button
                onClick={logout}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-500/20 text-red-400"
              >
                <LogOut size={18}/>
                Logout
              </button>

            </div>

          )}

        </div>
<LanguageSwitcher />
      </div>

    </div>
  );
}