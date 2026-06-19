import React, { useState, useMemo, useDeferredValue } from 'react';
import Link from 'next/link';


export async function getStaticProps() {
    try {
        const res = await fetch('https://dummyjson.com/products?limit=100');
        const data = await res.json();
        return {
            props: {
                products: data.products || [],
            },
        };
    } catch (error) {
        return { props: { products: [] } };
    }
}

const ProductsPage = ({ products }) => {
    
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBrand, setSelectedBrand] = useState('');
    const [sortBy, setSortBy] = useState(''); 

    
    const deferredSearchTerm = useDeferredValue(searchTerm);

   
    const brands = useMemo(() => {
        const allBrands = products.map(p => p.brand).filter(Boolean);
        return [...new Set(allBrands)];
    }, [products]);

    
    const filteredAndSortedProducts = useMemo(() => {
        let result = [...products];

     
        if (deferredSearchTerm) {
            result = result.filter(product =>
                product.title.toLowerCase().includes(deferredSearchTerm.toLowerCase())
            );
        }

        
        if (selectedBrand) {
            result = result.filter(product => product.brand === selectedBrand);
        }

       
        if (sortBy === 'price') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [products, deferredSearchTerm, selectedBrand, sortBy]);

    return (
        <div className="container mt-2">
            <h1 className="mb-4 text-center fw-bold text-dark">Products Directory (SSG)</h1>

            
            <div className="row g-3 mb-4 bg-light p-3 rounded border shadow-sm">
                <div className="col-md-4">
                    <label className="form-label fw-bold text-secondary">Search Products</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search by title..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="col-md-4">
                    <label className="form-label fw-bold text-secondary">Filter by Brand</label>
                    <select className="form-select" value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
                        <option value="">All Brands</option>
                        {brands.map(brand => (
                            <option key={brand} value={brand}>{brand}</option>
                        ))}
                    </select>
                </div>

                <div className="col-md-4">
                    <label className="form-label fw-bold text-secondary">Sort By</label>
                    <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="">Default</option>
                        <option value="price">Price: Low to High</option>
                        <option value="rating">Highest Rating</option>
                    </select>
                </div>
            </div>

           
            <div className="row row-cols-1 row-cols-md-3 g-4 mb-5">
                {filteredAndSortedProducts.map(product => (
                    <div className="col" key={product.id}>
                        <div className="card h-100 shadow-sm border-0">
                            <img src={product.thumbnail} className="card-img-top p-3" alt={product.title} style={{ height: '200px', objectFit: 'contain', backgroundColor: '#fafafa' }} />
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title fw-bold text-truncate">{product.title}</h5>
                                <p className="text-muted small mb-2">Brand: {product.brand || 'Generic'}</p>
                                <div className="d-flex justify-content-between align-items-center mt-auto">
                                    <span className="badge bg-success fs-6">${product.price}</span>
                                    <span className="text-warning fw-bold">⭐ {product.rating}</span>
                                </div>
                                <Link href={`/products/${product.id}`} className="btn btn-dark w-100 mt-3 py-2 fw-bold">
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductsPage;