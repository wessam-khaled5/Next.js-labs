import "bootstrap/dist/css/bootstrap.min.css";
import Link from "next/link";

export const metadata = {
  title: "App Router Domain - Lab 2",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
      
        <nav className="navbar navbar-expand navbar-light bg-light border-bottom mb-4 shadow-sm">
          <div className="container">
            <Link className="navbar-brand fw-bold text-success" href="/app-products">AppRouter Space</Link>
            <div className="navbar-nav ms-auto">
              <Link className="nav-link mx-2" href="/manage-products">Go to Pages Dashboard</Link>
              <Link className="nav-link mx-2" href="/">Go to Home (Lab1)</Link>
            </div>
          </div>
        </nav>
        <div className="container">{children}</div>
      </body>
    </html>
  );
}