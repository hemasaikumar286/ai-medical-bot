import {
  Activity,
  FileText,
  ImageIcon,
  MessageSquare,
  Brain,
  TrendingUp
} from "lucide-react";

export default function Dashboard({ setPage }) {

  return (
    <div className="p-8 bg-slate-950 min-h-screen text-white">

      {/* HERO */}

      <div className="rounded-3xl p-8 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600">

        <h1 className="text-4xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="mt-2 text-white/80">
          AI Healthcare Intelligence Dashboard
        </p>

      </div>

      {/* STATS */}

      <div className="grid md:grid-cols-4 gap-6 mt-8">

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
          <Activity size={35}/>
          <h2 className="mt-4 text-slate-400">
            Health Score
          </h2>
          <h1 className="text-3xl font-bold">
            92%
          </h1>
        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
          <FileText size={35}/>
          <h2 className="mt-4 text-slate-400">
            Reports Analysed
          </h2>
          <h1 className="text-3xl font-bold">
            14
          </h1>
        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
          <ImageIcon size={35}/>
          <h2 className="mt-4 text-slate-400">
            Images Processed
          </h2>
          <h1 className="text-3xl font-bold">
            8
          </h1>
        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
          <Brain size={35}/>
          <h2 className="mt-4 text-slate-400">
            AI Consultations
          </h2>
          <h1 className="text-3xl font-bold">
            26
          </h1>
        </div>

      </div>

      {/* QUICK ACTIONS */}

      <div className="mt-8">

        <h2 className="text-2xl font-bold mb-5">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <button
            onClick={() => setPage("chat")}
            className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-cyan-500 transition"
          >
            <MessageSquare size={40}/>
            <h3 className="mt-4 text-xl font-semibold">
              AI Chat
            </h3>
            <p className="text-slate-400 mt-2">
              Ask healthcare questions
            </p>
          </button>

          <button
            onClick={() => setPage("report")}
            className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-cyan-500 transition"
          >
            <FileText size={40}/>
            <h3 className="mt-4 text-xl font-semibold">
              Report Analysis
            </h3>
            <p className="text-slate-400 mt-2">
              Upload PDF reports
            </p>
          </button>

          <button
            onClick={() => setPage("image")}
            className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-cyan-500 transition"
          >
            <ImageIcon size={40}/>
            <h3 className="mt-4 text-xl font-semibold">
              Image Analysis
            </h3>
            <p className="text-slate-400 mt-2">
              Upload medical scans
            </p>
          </button>

        </div>

      </div>

      {/* ANALYTICS */}

      <div className="grid md:grid-cols-2 gap-6 mt-8">

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">

          <div className="flex items-center gap-3">
            <TrendingUp/>
            <h2 className="text-xl font-bold">
              AI Insights
            </h2>
          </div>

          <ul className="space-y-4 mt-5 text-slate-300">

            <li>
              • Cardiovascular health stable
            </li>

            <li>
              • Blood pressure improving
            </li>

            <li>
              • No major abnormalities detected
            </li>

            <li>
              • Continue healthy lifestyle
            </li>

          </ul>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">

          <h2 className="text-xl font-bold">
            Recent Activity
          </h2>

          <div className="space-y-4 mt-5">

            <div>
              PDF Report Analysed
            </div>

            <div>
              MRI Scan Processed
            </div>

            <div>
              AI Consultation Completed
            </div>

            <div>
              Dashboard Accessed
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}