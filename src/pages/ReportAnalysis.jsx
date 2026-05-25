import { useState } from "react";

import * as pdfjsLib
from "pdfjs-dist";

import pdfWorker
from "pdfjs-dist/build/pdf.worker?url";

import { askAI }
from "../api/openrouter";

// FIX WORKER
pdfjsLib.GlobalWorkerOptions.workerSrc =
  pdfWorker;

function ReportAnalysis() {

  const [result, setResult] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handlePDF = async (e) => {

    try {

      setLoading(true);

      const file =
        e.target.files[0];

      if (!file) return;

      const reader =
        new FileReader();

      reader.onload =
        async function () {

        try {

          const typedarray =
            new Uint8Array(
              this.result
            );

          const pdf =
            await pdfjsLib
              .getDocument(
                typedarray
              ).promise;

          let text = "";

          for (
            let i = 1;
            i <= pdf.numPages;
            i++
          ) {

            const page =
              await pdf.getPage(i);

            const content =
              await page.getTextContent();

            const strings =
              content.items.map(
                (item) =>
                  item.str
              );

            text +=
              strings.join(" ");
          }

          console.log(
            "PDF TEXT:",
            text
          );

          const shortText =
            text.slice(0, 1000);

          const aiReply =
            await askAI(

              "Analyze this medical report in simple words:\n\n" +

              shortText
            );

          console.log(
            "AI REPLY:",
            aiReply
          );

          setResult(aiReply);

        } catch (error) {

          console.log(error);

          setResult(
            "Failed to analyze PDF"
          );
        }

        setLoading(false);
      };

      reader.readAsArrayBuffer(
        file
      );

    } catch (error) {

      console.log(error);

      setLoading(false);
    }
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
        fontFamily: "sans-serif",
      }}
    >

      <h1>
        AI Medical Report Analyzer
      </h1>

      <input
        type="file"
        accept=".pdf"
        onChange={handlePDF}
      />

      {loading && (
        <h2>
          Analyzing PDF...
        </h2>
      )}

      <div
        style={{
          marginTop: "30px",
          background: "#1e293b",
          padding: "20px",
          borderRadius: "20px",
        }}
      >

        <h2>
          AI Analysis
        </h2>

        <p
          style={{
            whiteSpace:
              "pre-wrap",
          }}
        >
          {result}
        </p>

      </div>

    </div>
  );
}

export default ReportAnalysis;