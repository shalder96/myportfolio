import { addDoc, collection, serverTimestamp } from "firebase/firestore";

import { db } from "../services/firebaseConfig";

/**
 * Track unique visitor
 */
export const trackVisitor = async () => {
  try {
    const visited = localStorage.getItem("portfolio_visited");

    if (visited) return;

    await addDoc(collection(db, "visitors"), {
      timestamp: serverTimestamp(),
      page: window.location.pathname,
      userAgent: navigator.userAgent,
    });

    localStorage.setItem("portfolio_visited", "true");
  } catch (error) {
    console.error("Visitor tracking error:", error);
  }
};

/**
 * Track resume download
 */
export const trackResumeDownload = async () => {
  try {
    await addDoc(collection(db, "resumeDownloads"), {
      timestamp: serverTimestamp(),
    });
  } catch (error) {
    console.error("Resume tracking error:", error);
  }
};

/**
 * Track project click
 */
export const trackProjectView = async (projectName) => {
  try {
    await addDoc(collection(db, "projectViews"), {
      projectName,
      timestamp: serverTimestamp(),
    });
  } catch (error) {
    console.error("Project tracking error:", error);
  }
};

/**
 * Save contact message
 */
export const saveContactMessage = async ({ name, email, message }) => {
  try {
    await addDoc(collection(db, "contactMessages"), {
      name,
      email,
      message,
      timestamp: serverTimestamp(),
      status: "new",
    });
  } catch (error) {
    console.error("Contact save error:", error);
  }
};
