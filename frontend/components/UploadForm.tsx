"use client";

import { useState } from "react";
import { CloudArrowUpIcon, DocumentTextIcon } from "@heroicons/react/24/solid";

interface UploadFormProps {
  onSummary: (summary: string) => void;
}

export default function UploadForm({ onSummary }: UploadFormProps) {
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // ✅ Saat file dipilih
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);

    setTimeout(() => {
      if (file.type !== "application/pdf") {
        alert("File harus berformat PDF (.pdf)");
        e.target.value = "";
        setSelectedFile(null);
        setLoading(false);
        return;
      }

      const maxSizeMB = 10;
      if (file.size > maxSizeMB * 1024 * 1024) {
        alert(`Ukuran file melebihi ${maxSizeMB}MB`);
        e.target.value = "";
        setSelectedFile(null);
        setLoading(false);
        return;
      }

      setSelectedFile(file);
      setLoading(false);
    }, 400);
  };

  // ✅ Saat klik tombol unggah dan ringkas
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedFile) return alert("Pilih file PDF terlebih dahulu!");

    const formData = new FormData();
    formData.append("file", selectedFile);

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/summarize`, {
        method: "POST",
        body: formData,
      });

      if (!navigator.onLine) {
        throw new Error("Koneksi internet terputus.");
      }
      if (!res.ok) throw new Error("Gagal memproses ringkasan.");

      const data = await res.json();
      onSummary(data.summary);
    } catch (err: any) {
      alert(err.message || "Terjadi kesalahan saat memproses file.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-6 w-full max-w-3xl bg-slate-800/80 backdrop-blur-lg p-10 rounded-2xl border border-slate-700 shadow-2xl transition-all duration-300"
      >
        <h2 className="text-3xl font-extrabold text-center text-white">
          💡 Asisten Ringkasan AI
        </h2>
        <p className="text-sm text-slate-400 text-center -mt-2 mb-3">
          Unggah dokumen PDF untuk diringkas otomatis secara cepat dan akurat.
        </p>

        {/* AREA UPLOAD */}
        <div className="relative w-full flex flex-col items-center border-2 border-dashed border-slate-600 rounded-2xl p-8 hover:border-blue-500 hover:bg-slate-700/30 transition-all duration-300 bg-slate-900/40">
          {/* ✅ Overlay loading */}
          {loading && (
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl z-20">
              <svg
                className="animate-spin h-6 w-6 text-blue-400 mb-2"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 
                  0 0 5.373 0 12h4z"
                ></path>
              </svg>
              <span className="text-blue-300 text-sm">Memproses file...</span>
            </div>
          )}

          {/* ✅ Jika belum ada file */}
          {!selectedFile && !loading && (
            <label
              htmlFor="file"
              className="flex flex-col items-center justify-center text-center cursor-pointer"
            >
              <CloudArrowUpIcon className="h-12 w-12 text-blue-400 mb-3 animate-pulse" />
              <span className="text-blue-400 font-semibold hover:text-blue-300">
                Pilih File PDF
              </span>
              <p className="text-xs text-slate-500 mt-2">
                Maksimum 10MB — hanya file .pdf
              </p>
            </label>
          )}

          {/* ✅ Jika file sudah dipilih */}
          {selectedFile && !loading && (
            <div className="flex flex-col items-center gap-2 text-center">
              <DocumentTextIcon className="h-10 w-10 text-green-400" />
              <p className="text-white font-medium break-words max-w-xs">
                {selectedFile.name}
              </p>
              <p className="text-xs text-slate-400">
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
              </p>
              <p className="text-green-400 text-sm mt-1">✅ File siap diunggah</p>
              <label
                htmlFor="file"
                className="text-xs text-blue-400 underline cursor-pointer hover:text-blue-300 mt-2"
              >
                Ganti file
              </label>
            </div>
          )}

          {/* Input file (hidden tapi tetap aktif) */}
          <input
            id="file"
            name="file"
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* Tombol submit */}
        <button
          disabled={loading || !selectedFile}
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 rounded-lg shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 
                  0 0 5.373 0 12h4z"
                ></path>
              </svg>
              <span>Memproses...</span>
            </>
          ) : (
            "Unggah & Ringkas"
          )}
        </button>

        <p className="text-xs text-slate-500 mt-3 text-center">
          Pastikan koneksi internet stabil selama proses berlangsung.
        </p>
      </form>
    </div>
  );
}
