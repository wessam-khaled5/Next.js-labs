import React from "react";
import NavBar from "@/components/NavBar"; 

const Layout = ({ children }) => {
  return (
    <>
      <NavBar />
      <main className="container">{children}</main>
    </>
  );
};

export default Layout;