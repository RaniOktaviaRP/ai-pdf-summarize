interface SummaryCardProps {
  summary: string;
}

export default function SummaryCard({ summary }: SummaryCardProps) {
  if (!summary) return null;

  return (
    <div className="mt-10 w-full max-w-3xl bg-slate-800/80 backdrop-blur-md border border-slate-700 rounded-2xl shadow-lg p-6 text-white animate-fade-in">
      <h2 className="text-2xl font-semibold mb-4 text-blue-400 text-center">
        🧠 Hasil Ringkasan AI
      </h2>
      <div className="max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
        <p className="whitespace-pre-line leading-relaxed text-slate-200 text-justify">
          {summary}
        </p>
      </div>
    </div>
  );
}
