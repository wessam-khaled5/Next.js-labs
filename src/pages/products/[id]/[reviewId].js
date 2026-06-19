import React from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function ProductReview() {
  const router = useRouter();
  const { id, reviewId } = router.query; 
  return (
    <div className="container mt-4 text-center">
      <div className="card p-5 shadow border-0 bg-light">
        <h2 className="fw-bold text-danger mb-3">Nested Dynamic Review Page</h2>
        <p className="fs-5 text-secondary">
          Displaying <span className="text-dark fw-bold">{reviewId}</span> for Product ID: <span className="text-dark fw-bold">{id}</span>
        </p>
        <div className="mt-4">
          <Link href={`/products/${id}`} className="btn btn-dark btn-sm">
            ← Return to Product Details
          </Link>
        </div>
      </div>
    </div>
  );
}