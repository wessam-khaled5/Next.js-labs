import { useSession, signIn, signOut } from "next-auth/react";
import React, { useState, useEffect } from "react";
import Layout from "@/components/Layout";

export async function getServerSideProps() {
  try {
    const res = await fetch("https://dummyjson.com/quotes/random");
    const quoteData = await res.json();
    return { props: { serverQuote: quoteData.quote || "Welcome back to your dashboard!" } };
  } catch {
    return { props: { serverQuote: "Stay focused and build amazing things!" } };
  }
}

export default function ManageProducts({ serverQuote }) {
  const { data: session } = useSession();
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ id: "", title: "", price: "", brand: "" });
  const [isEditing, setIsEditing] = useState(false);

  
  const fetchProducts = async () => {
    const res = await fetch("/api/crud/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
    
    if (typeof window !== "undefined" && serverQuote) {
      alert(`[SSR Notification Toast]: ${serverQuote}`);
    }
  }, [serverQuote]);

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = isEditing ? "PUT" : "POST";
    await fetch("/api/crud/products", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    setFormData({ id: "", title: "", price: "", brand: "" });
    setIsEditing(false);
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await fetch("/api/crud/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    fetchProducts();
  };

  
  const displayedProducts = session ? products : products.slice(0, 3);

  return (
    <Layout>
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Pages Router Dashboard</h2>
        {!session ? (
          <div>
            <span className="text-danger me-3 fw-bold">No Session (🔒 Mode)</span>
            <button className="btn btn-primary btn-sm" onClick={() => signIn()}>Sign In</button>
          </div>
        ) : (
          <div>
            <span className="text-success me-3 fw-bold">Hello, {session.user.name || session.user.email} (🔓 All Cruds Open)</span>
            <button className="btn className btn-danger btn-sm" onClick={() => signOut()}>Sign Out</button>
          </div>
        )}
      </div>

     
      {session && (
        <form onSubmit={handleSubmit} className="card p-4 bg-light mb-4 shadow-sm">
          <h5 className="fw-bold">{isEditing ? "📝 Edit Product" : "➕ Add New Product"}</h5>
          <div className="row g-3 mt-1">
            <div className="col-md-4">
              <input type="text" placeholder="Title" className="form-control" value={formData.title} required onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </div>
            <div className="col-md-3">
              <input type="number" placeholder="Price" className="form-control" value={formData.price} required onChange={(e) => setFormData({ ...formData, price: e.target.value })} />
            </div>
            <div className="col-md-3">
              <input type="text" placeholder="Brand" className="form-control" value={formData.brand} required onChange={(e) => setFormData({ ...formData, brand: e.target.value })} />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-success w-100">{isEditing ? "Update" : "Save"}</button>
            </div>
          </div>
        </form>
      )}

      
      <table className="table table-bordered table-striped shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Title</th>
            <th>Price</th>
            <th>Brand</th>
            {session && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {displayedProducts.map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>${p.price}</td>
              <td>{p.brand}</td>
              {session && (
                <td>
                  <button className="btn btn-warning btn-sm me-2 fw-bold" onClick={() => { setFormData(p); setIsEditing(true); }}>Edit</button>
                  <button className="btn btn-danger btn-sm fw-bold" onClick={() => handleDelete(p.id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
</Layout>
  );

  
}