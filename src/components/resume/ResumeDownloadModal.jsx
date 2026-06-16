import { useState } from "react";
import toast from "react-hot-toast";

import { sendResumeLoginLink } from "../../api/authService";

const ResumeDownloadModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendLink = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email");
      return;
    }

    try {
      setLoading(true);

      await sendResumeLoginLink(email);

      toast.success("Check your email for the download link.");

      setEmail("");
      onClose();
    } catch (error) {
      console.error(error);

      toast.error("Failed to send login link.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70">
      <div className="w-full max-w-md p-6 border rounded-2xl bg-slate-900 border-slate-700">
        <h2 className="text-2xl font-bold text-white">Resume Access</h2>

        <p className="mt-2 text-gray-400">
          Enter your email to receive a secure resume link.
        </p>

        <form onSubmit={handleSendLink} className="mt-6">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full px-4 py-3 text-white border rounded-xl bg-slate-800 border-slate-700"
          />

          <div className="flex gap-3 mt-5">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 text-white bg-blue-600 rounded-xl"
            >
              {loading ? "Sending..." : "Send Link"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 text-white border rounded-xl border-slate-600"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResumeDownloadModal;
