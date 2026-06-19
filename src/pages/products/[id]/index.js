import React from 'react';
import Link from 'next/link';


export async function getStaticPaths() {
    const res = await fetch('https://dummyjson.com/products?limit=100');
    const data = await res.json();
    
    const paths = data.products.map((product) => ({
        params: { id: product.id.toString() },
    }));

    return { paths, fallback: false };
}


export async function getStaticProps({ params }) {
    try {
        const res = await fetch(`https://dummyjson.com/products/${params.id}`);
        const product = await res.json();

        if (!product || product.message) {
            return { notFound: true }; 
        }

        return { props: { product } };
    } catch (error) {
        return { notFound: true };
    }
}

const ProductDetails = ({ product }) => {
    return (
        <div className="container mt-4 mb-5">
            <Link href="/products" className="btn btn-outline-dark mb-4 fw-bold">← Back to Products</Link>
            
            <div className="row bg-white p-4 rounded shadow border">
                <div className="col-md-6 text-center bg-light rounded d-flex align-items-center justify-content-center" style={{ minHeight: '300px' }}>
                    <img src={product.thumbnail} alt={product.title} className="img-fluid p-2" style={{ maxHeight: '350px', objectFit: 'contain' }} />
                </div>
                <div className="col-md-6 d-flex flex-column justify-content-center ps-md-5">
                    <span className="text-uppercase text-success fw-bold small">{product.category}</span>
                    <h1 className="fw-bold text-dark my-2">{product.title}</h1>
                    <p className="text-secondary lead fs-6 mb-4">{product.description}</p>
                    
                    <div className="p-3 bg-light rounded border">
                        <div className="d-flex justify-content-between mb-2">
                            <span className="fw-bold text-muted">Price:</span>
                            <span className="text-success fw-bold fs-4">${product.price}</span>
                        </div>
                        <div className="d-flex justify-content-between">
                            <span className="fw-bold text-muted">Rating:</span>
                            <span className="text-warning fw-bold fs-5">⭐ {product.rating} / 5</span>
                        </div>
                    </div>
                    
                    <Link href={`/products/${product.id}/review-1`} className="btn btn-outline-primary mt-4 fw-bold">
                        View Product Reviews
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;