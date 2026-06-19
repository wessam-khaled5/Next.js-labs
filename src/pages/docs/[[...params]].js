import React from "react";
import { useRouter } from "next/router";

export default function Docs() {
  const router = useRouter();
  const { params = [] } = router.query;

  return (
    <div className="container">
      <h1 className="fw-bold text-info">Documentation System</h1>
      <p className="lead">Current Catch-All Parameters Chain:</p>
      <div className="alert bg-dark text-white font-monospace">
        URL Path: /docs/{params.join("/")}
      </div>
    </div>
  );
}