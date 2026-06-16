import { React, lazy } from "react";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import MainLayout from "../layouts/MainLaout.jsx";

const Home = lazy(() => import("../pages/Home.jsx"));
import ResumeAccess from "../components/resume/ResumeAccess.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path="resume-access" element={<ResumeAccess />} />
      <Route
        path="*"
        element={
          <h1 className="py-16 text-4xl text-center text-white">
            Coming Soon...
          </h1>
        }
      />
    </Route>,
  ),
);

export default router;
