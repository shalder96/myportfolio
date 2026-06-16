import { useEffect, useState } from "react";
import { isSignInWithEmailLink, signInWithEmailLink } from "firebase/auth";

import { auth } from "../../services/firebaseConfig";
import { trackResumeDownload } from "../../api/analyticService";

import resume from "../../assets/resume/resume.pdf";

const ResumeAccess = () => {
  const [status, setStatus] = useState("Verifying email...");

  useEffect(() => {
    const verifyUser = async () => {
      try {
        if (!isSignInWithEmailLink(auth, window.location.href)) {
          setStatus("Invalid or expired sign-in link.");
          return;
        }

        let email = localStorage.getItem("emailForSignIn");

        if (!email) {
          email = window.prompt("Please enter your email to continue:");

          if (!email) {
            setStatus("Email is required.");
            return;
          }
        }

        setStatus("Signing you in...");

        await signInWithEmailLink(auth, email, window.location.href);

        localStorage.removeItem("emailForSignIn");

        setStatus("Email verified. Downloading resume...");

        await trackResumeDownload();

        const link = document.createElement("a");

        link.href = resume;
        link.download = "Sourav-Halder-Resume.pdf";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setStatus("Resume downloaded successfully!");

        setTimeout(() => {
          window.location.href = "/";
        }, 2000);
      } catch (error) {
        console.error(error);

        setStatus("Verification failed. Please request a new link.");
      }
    };

    verifyUser();
  }, []);

  return (
    <section className="flex items-center justify-center min-h-screen px-4">
      <div className="w-full max-w-lg p-8 text-center border shadow-xl rounded-2xl bg-slate-900 border-slate-700">
        <h1 className="mb-4 text-3xl font-bold text-white">Resume Access</h1>

        <p className="text-lg text-gray-300">{status}</p>

        <div className="w-12 h-12 mx-auto mt-6 border-4 border-blue-500 rounded-full border-t-transparent animate-spin" />
      </div>
    </section>
  );
};

export default ResumeAccess;
