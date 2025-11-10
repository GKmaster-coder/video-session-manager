import axios from "axios";
import { useState } from "react";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 8000,
});

export default function Home() {
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [sessionUrl, setSessionUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const startSession = async () => {
    setError("");
    setCreating(true);
    setSessionUrl("");
    try {
      const res = await api.post("/session/create");
      const { data } = res.data || {};
      if (data?.userurl) {
        setSessionUrl(data.userurl);
      } else {
        setError("Failed to get session URL.");
      }
    } catch {
      setError("Failed to create session.");
    } finally {
      setCreating(false);
    }
  };

  const handleCopy = async () => {
    if (!sessionUrl) return;
    try {
      await navigator.clipboard.writeText(sessionUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Failed to copy link.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="bg-white/90 backdrop-blur-lg p-10 rounded-2xl shadow-2xl max-w-md w-full text-center border border-blue-200">
        <h1 className="text-3xl font-extrabold text-blue-700 mb-6">
          🎥 Live Session Control
        </h1>

        <button
          onClick={startSession}
          disabled={creating}
          className={`px-8 py-3 w-full rounded-lg font-semibold transition-all duration-300 ${
            creating
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg"
          }`}
        >
          {creating ? "Creating Session..." : "Start New Session"}
        </button>

        {error && <p className="mt-4 text-red-600 text-sm">{error}</p>}

        {sessionUrl && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg shadow-inner">
            <h2 className="text-blue-800 font-semibold text-lg mb-2">
              ✅ Session Created Successfully!
            </h2>
            <p className="text-gray-700 text-sm break-all mb-3">
              <strong>Session Link:</strong> {sessionUrl}
            </p>

            <div className="flex gap-3 justify-center">
              <button
                onClick={() => (window.location.href = sessionUrl)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-all"
              >
                Join Session
              </button>

              <button
                onClick={handleCopy}
                className="px-4 py-2 bg-gray-100 text-gray-800 rounded-md hover:bg-gray-200 transition-all flex items-center gap-2"
              >
                {copied ? (
                  <>
                    <span>✅</span> Copied
                  </>
                ) : (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 16h8M8 12h8m-6-8h6a2 2 0 012 2v12a2 2 0 01-2 2h-6M6 4H4a2 2 0 00-2 2v12a2 2 0 002 2h2"
                      />
                    </svg>
                    Copy Link
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        <p className="text-xs text-gray-400 mt-8">
          Powered by{" "}
          <span className="font-semibold text-blue-600">@GouravKashyap</span>
        </p>
      </div>
    </div>
  );
}
