"use client";

import { useState } from "react";
import UploadForm from "@/components/UploadForm";
import SummaryCard from "@/components/SummaryCard";

export default function Page() {
  const [summary, setSummary] = useState("");

  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 py-10 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="text-center mb-10 animate-fade-in">
        <h1 className="text-4xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
          AI PDF Summarizer
        </h1>
        <p className="text-slate-300 max-w-md mx-auto">
          Unggah file PDF-mu dan biarkan AI merangkum isinya dengan cepat dan akurat ✨
        </p>
      </div>

      <UploadForm onSummary={setSummary} />

      {summary && (
        <div className="w-full flex justify-center">
          <SummaryCard summary={summary} />
        </div>
      )}
    </main>
  );
}
