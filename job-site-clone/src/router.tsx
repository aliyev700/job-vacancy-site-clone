import { createBrowserRouter } from "react-router-dom";
import Layout from "../src/layout";
import Home from "../src/features/pages/Home";
import JobDetail from "./features/pages/JobDetail";
import ApplyJob from "../src/features/pages/Apply";
import AppliedJobs from "../src/features/pages/AppliedJobs";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "jobs/:id",
        element: <JobDetail />,
      },
      {
        path: "apply/:id",
        element: <ApplyJob />,
      },
      {
        path: "applied-jobs",
        element: <AppliedJobs />,
      },
    ],
  },
]);