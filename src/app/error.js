'use client'; 

import { useEffect } from 'react';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("App Router Error Caught:", error);
  }, [error]);

  return (
    <div className="w-100 text-center py-5" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#fff', zIndex: 9999 }}>
      <div className="container mt-5">
        <h1 className="alert alert-danger fw-bold">Critical Error Caught!</h1>
        <p className="text-muted">The app layout navbar has been blocked for interface safety.</p>
        <button className="btn btn-dark px-4 mt-3" onClick={() => reset()}>Try Again</button>
      </div>
    </div>
  );
}