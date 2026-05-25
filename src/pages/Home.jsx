import Navbar from "../components/Navbar";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

function Home() {
  return (
    <div className="bg-black min-h-screen overflow-hidden">

      <Navbar />

      <div className="relative flex flex-col items-center justify-center text-center px-6 pt-28">

        {/* Glow Effect */}
        <div className="absolute w-96 h-96 bg-cyan-500/20 blur-[120px] rounded-full top-20"></div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-7xl font-bold text-white leading-tight max-w-5xl"
        >
          AI Powered
          <span className="text-cyan-400"> Medical Diagnosis</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 mt-8 text-lg max-w-2xl"
        >
          Analyze symptoms, medical reports, and health images
          using advanced artificial intelligence technology.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Button className="mt-10 bg-cyan-500 hover:bg-cyan-600 text-white px-10 py-7 rounded-2xl text-lg shadow-lg shadow-cyan-500/30">
            Start AI Diagnosis
          </Button>
        </motion.div>

        {/* Premium Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-24 bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 max-w-4xl shadow-2xl"
        >
          <div className="grid md:grid-cols-3 gap-8">

            <div>
              <h2 className="text-cyan-400 text-3xl font-bold">98%</h2>
              <p className="text-gray-400 mt-2">
                AI Analysis Accuracy
              </p>
            </div>

            <div>
              <h2 className="text-cyan-400 text-3xl font-bold">24/7</h2>
              <p className="text-gray-400 mt-2">
                Smart Health Assistance
              </p>
            </div>

            <div>
              <h2 className="text-cyan-400 text-3xl font-bold">10K+</h2>
              <p className="text-gray-400 mt-2">
                Reports Analyzed
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </div>
  );
}

export default Home;