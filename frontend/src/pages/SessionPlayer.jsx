import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 8000,
});

export default function SessionPlayer() {
  const { unique_id } = useParams();
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const joinSession = async () => {
      if (!unique_id) {
        setError("Invalid session URL.");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const checkRes = await api.get(`/session/${unique_id}`);
        if (!checkRes.data?.data) {
          setError("Session not found or expired.");
          return;
        }
        const joinRes = await api.post(`/session/${unique_id}/join`);
        setSession(joinRes.data?.data ?? checkRes.data?.data);
      } catch {
        setError("Failed to join session. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    joinSession();
  }, [unique_id]);

  const handleCopy = async () => {
    if (!session?.unique_id) return;
    try {
      await navigator.clipboard.writeText(session.unique_id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Failed to copy Session ID.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-blue-50 via-white to-blue-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">
            Joining live session...
          </p>
        </div>
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-50 via-white to-red-100">
        <div className="text-center bg-white/90 backdrop-blur-md p-10 rounded-2xl shadow-2xl border border-red-200 max-w-md">
          <div className="text-red-500 text-6xl mb-4">❌</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Unable to Join Session
          </h2>
          <p className="text-gray-600 mb-4">{error || "Session not found"}</p>
          <a
            href="/"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
          >
            Return Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-start py-8 px-4">
      <div className="w-full max-w-5xl bg-[#0d1117] rounded-2xl shadow-2xl overflow-hidden border border-gray-800">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center px-6 py-4 border-b border-gray-800 bg-[#111827]">
          <h1 className="text-2xl font-bold text-blue-500">🎥 Live Session</h1>

          <div className="flex items-center gap-3 mt-2 sm:mt-0">
            <span className="text-sm text-gray-300">Session ID:</span>
            <div className="flex items-center bg-gray-800 px-3 py-1 rounded-md">
              <span className="text-gray-200 text-sm">{session.unique_id}</span>
              <button
                onClick={handleCopy}
                className="ml-2 text-blue-400 hover:text-blue-300 transition-all"
                title="Copy Session ID"
              >
                {copied ? "✅" : (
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
                )}
              </button>
            </div>
            <span className="ml-3 bg-blue-600 px-2 py-1 text-xs font-semibold rounded-full shadow-sm">
              LIVE
            </span>
          </div>
        </div>

        {/* Video Player */}
        <div className="relative bg-black">
          <video
            controls
            autoPlay
            className="w-full h-auto max-h-[70vh] rounded-b-2xl"
          >
            <source
              src="https://www.w3schools.com/html/mov_bbb.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Info Section */}
        <div className="p-6 bg-[#111827] border-t border-gray-800">
          <h3 className="text-lg font-semibold text-blue-400 mb-2">
            You are watching a live session
          </h3>
          <p className="text-gray-300 text-sm">
            Use the player controls to pause, adjust volume, or enter fullscreen.
            Avoid refreshing during the live session.
          </p>
        </div>
      </div>

      <p className="text-gray-500 text-xs mt-6">
        Powered by{" "}
        <span className="font-semibold text-blue-500">@GouravKashyap</span>
      </p>
    </div>
  );
}
