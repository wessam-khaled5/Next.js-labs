import React from "react";
import Link from "next/link";

export default function BlogIndex() {
  return (
    <div className="container">
      <h1 className="fw-bold mb-4">Blog Main Page</h1>
      <div className="list-group col-md-4">
        <Link href="/blog/first" className="list-group-item list-group-item-action">Go to First Blog</Link>
        <Link href="/blog/second" className="list-group-item list-group-item-action">Go to Second Blog</Link>
      </div>
    </div>
  );
}