import { sendSignInLinkToEmail } from "firebase/auth";
import { auth } from "../services/firebaseConfig";

export const sendResumeLoginLink = async (email) => {
    console.log("Starting email send...");
  const actionCodeSettings = {
    url: `${window.location.origin}/resume-access`,
    handleCodeInApp: true,
  };

  await sendSignInLinkToEmail(auth, email, actionCodeSettings);
   console.log("SUCCESS");

  localStorage.setItem("emailForSignIn", email);
};
