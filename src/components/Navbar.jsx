import { HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between px-8 py-5 border-b border-gray-800 bg-black/70 backdrop-blur-lg sticky top-0 z-50"
    >

      {/* Logo */}
      <div className="flex items-center gap-3">

        <HeartPulse
          className="text-cyan-400"
          size={32}
        />

        <h1 className="text-2xl font-bold text-white">
          MedAI
        </h1>

      </div>

      {/* Navigation */}
      <ul className="flex gap-8 text-gray-300 items-center">

        <a href="/">
          <li className="hover:text-cyan-400 cursor-pointer transition duration-300">
            Home
          </li>
        </a>

        <a href="/chat">
          <li className="hover:text-cyan-400 cursor-pointer transition duration-300">
            AI Chat
          </li>
        </a>

        <a href="/report">
          <li className="hover:text-cyan-400 cursor-pointer transition duration-300">
            Reports
          </li>
        </a>

        <a href="/scanner">
          <li className="hover:text-cyan-400 cursor-pointer transition duration-300">
            Scanner
          </li>
        </a>

        <a href="/dashboard">
          <li className="hover:text-cyan-400 cursor-pointer transition duration-300">
            Dashboard
          </li>
        </a>

      </ul>

    </motion.nav>
  );
}

export default Navbar;