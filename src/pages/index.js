import React, { useState, useEffect } from "react";
import Layout from "@/components/Layout"; 

export default function Home() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <Layout> 
      <div className="p-5 mb-4 bg-light rounded-3 shadow-sm text-center mt-4">
        <h1 className="display-5 fw-bold text-primary">Next.js labs</h1>
        <p className="fs-4 text-muted mt-3">
          Welcome to next js
        </p>
      </div>
    </Layout>
  );
}