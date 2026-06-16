import { Suspense, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";
import Loading from "../components/common/Loading";
import ScrollToTop from "../components/common/ScrollToTop";
import ScrollToTopButton from "../components/fabuttons/ScrollToTopButton";
import FloatingActionButton from "../components/fabuttons/FloatingActionButton";

import { trackVisitor } from "../api/analyticService";

const MainLayout = () => {
  useEffect(() => {
    trackVisitor();
  }, []);

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#0f172a",
            color: "#fff",
            border: "1px solid #334155",
          },
        }}
      />
      <Header />
      <ScrollToTop />
      <main className="">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
        <ScrollToTopButton />
        <FloatingActionButton />
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
