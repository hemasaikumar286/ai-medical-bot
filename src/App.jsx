import { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";
import ReportAnalysis from "./pages/ReportAnalysis";
import ImageAnalysis from "./pages/ImageAnalysis";
import Profile from "./pages/Profile";

export default function App() {

  const [loggedIn, setLoggedIn] = useState(false);

  const [showRegister, setShowRegister] =
    useState(false);

  const [page, setPage] =
    useState("dashboard");

  const renderPage = () => {

    switch (page) {

      case "chat":
        return <Chat />;

      case "report":
        return <ReportAnalysis />;

      case "image":
        return <ImageAnalysis />;

      case "profile":
        return <Profile />;

      default:
        return (
          <Dashboard
            setPage={setPage}
          />
        );
    }
  };

  // LOGIN / REGISTER

  if (!loggedIn) {

    return showRegister ? (

      <Register
        setShowRegister={setShowRegister}
        setLoggedIn={setLoggedIn}
      />

    ) : (

      <Login
        setShowRegister={setShowRegister}
        setLoggedIn={setLoggedIn}
      />

    );
  }

  // MAIN APP

  return (

    <div className="flex h-screen bg-slate-950 text-white">

      <Sidebar
        setPage={setPage}
      />

      <div className="flex-1 flex flex-col">

        <Topbar
          setLoggedIn={setLoggedIn}
          setPage={setPage}
        />

        <main className="flex-1 overflow-y-auto">

          {renderPage()}

        </main>

      </div>

    </div>

  );
}