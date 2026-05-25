import { useTranslation } from "react-i18next";
import {
  Activity,
  FileText,
  ImageIcon,
  MessageSquare,
  Brain,
  TrendingUp
} from "lucide-react";

export default function Dashboard({ setPage }) {

  const { t } = useTranslation();

  return (
    <div className="p-8 bg-slate-950 min-h-screen text-white">

      {/* HERO */}
      <div className="rounded-3xl p-8 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600">

        <h1 className="text-4xl font-bold">
          {t("welcome")}
        </h1>

        <p className="mt-2 text-white/80">
          {t("dashboard")}
        </p>

      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-4 gap-6 mt-8">

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
          <Activity size={35} />
          <h2 className="mt-4 text-slate-400">
            {t("healthScore")}
          </h2>
          <h1 className="text-3xl font-bold">92%</h1>
        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
          <FileText size={35} />
          <h2 className="mt-4 text-slate-400">
            {t("reports")}
          </h2>
          <h1 className="text-3xl font-bold">14</h1>
        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
          <ImageIcon size={35} />
          <h2 className="mt-4 text-slate-400">
            {t("images")}
          </h2>
          <h1 className="text-3xl font-bold">8</h1>
        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
          <Brain size={35} />
          <h2 className="mt-4 text-slate-400">
            {t("aiConsultations")}
          </h2>
          <h1 className="text-3xl font-bold">26</h1>
        </div>

      </div>

      {/* QUICK ACTIONS */}
      <div className="mt-8">

        <h2 className="text-2xl font-bold mb-5">
          {t("quickActions")}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <button
            onClick={() => setPage("chat")}
            className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-cyan-500 transition"
          >
            <MessageSquare size={40} />
            <h3 className="mt-4 text-xl font-semibold">
              {t("chat")}
            </h3>
            <p className="text-slate-400 mt-2">
              {t("askQuestions")}
            </p>
          </button>

          <button
            onClick={() => setPage("report")}
            className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-cyan-500 transition"
          >
            <FileText size={40} />
            <h3 className="mt-4 text-xl font-semibold">
              {t("reports")}
            </h3>
            <p className="text-slate-400 mt-2">
              {t("uploadReports")}
            </p>
          </button>

          <button
            onClick={() => setPage("image")}
            className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-cyan-500 transition"
          >
            <ImageIcon size={40} />
            <h3 className="mt-4 text-xl font-semibold">
              {t("images")}
            </h3>
            <p className="text-slate-400 mt-2">
              {t("uploadScans")}
            </p>
          </button>

        </div>

      </div>

      {/* ANALYTICS */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">

          <div className="flex items-center gap-3">
            <TrendingUp />
            <h2 className="text-xl font-bold">
              {t("aiInsights")}
            </h2>
          </div>

          <ul className="space-y-4 mt-5 text-slate-300">

            <li>{t("insight1")}</li>
            <li>{t("insight2")}</li>
            <li>{t("insight3")}</li>
            <li>{t("insight4")}</li>

          </ul>

        </div>

        <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">

          <h2 className="text-xl font-bold">
            {t("recentActivity")}
          </h2>

          <div className="space-y-4 mt-5">

            <div>{t("pdfAnalyzed")}</div>
            <div>{t("mriProcessed")}</div>
            <div>{t("aiCompleted")}</div>
            <div>{t("dashboardOpened")}</div>

          </div>

        </div>

      </div>

    </div>
  );
}