import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center m-5 p-5">
        404 - Page Not Found
      </h1>
      <Link to="/">
        <button className="btn btn-primary">Go back to Home</button>
      </Link>
    </div>
  );
};

export default ErrorPage;
