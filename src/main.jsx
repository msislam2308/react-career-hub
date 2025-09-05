import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Header from "./componenets/Header.jsx";
import Root from "./componenets/Root.jsx";
import Home from "./componenets/Home.jsx";
import Jobs from "./componenets/Jobs.jsx";
import Blogs from "./componenets/Blogs.jsx";
import About from "./componenets/About.jsx";
import Contact from "./componenets/Contact.jsx";
// import AppliedJobs from "./components/AppliedJobs/AppliedJobs";
import ErrorPage from "./componenets/ErrorPage.jsx";
// import JObDetails from "./components/JobDetails/JObDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/jobs",
        element: <Jobs></Jobs>,
      },
      {
        path: "/about",
        element: <About></About>,
      },
      {
        path: "/contact",
        element: <Contact></Contact>,
      },
      {
        path: "/blogs",
        element: <Blogs></Blogs>,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
