import React from "react";
import Link from "next/link";

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark shadow mb-4">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" href="/">
          NextLab
        </Link>
       
        <div className="navbar-nav ms-auto">
          <Link className="nav-link mx-2" href="/">Home</Link>
          <Link className="nav-link mx-2" href="/about">About</Link>
          <Link className="nav-link mx-2" href="/products">Products</Link>
          <Link className="nav-link mx-2" href="/blog">Blog</Link>
          <Link className="nav-link mx-2" href="/docs">Docs</Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;