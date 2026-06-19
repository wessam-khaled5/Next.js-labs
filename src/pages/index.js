import React, { useState, useEffect } from "react";

export default function Home() {
 
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="p-5 mb-4 bg-light rounded-3 shadow-sm text-center">
      <h1 className="display-5 fw-bold text-primary">Next.js</h1>
      <p className="fs-4 text-muted mt-3">
        Welcome to the complete Pages Router application showcase.
      </p>
    </div>
  );
}