// Products.jsx
// /products
// Retrieves products from the Express REST API
import API_URL from '../config/api';
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

import {
    ProductsPage,
    ProductsGrid
} from '../styles/Products.styles';





const Products = () => {
    // Stores the products returned by the API
    const [products, setproducts] = useState([]);

    // Stores any error message
    const [error, setError] = useState('');

    // Fetch products when the page loads
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(
                    `${API_URL}/api/products`
                );

                if (!response.ok) {
                    throw new Error('Unable to retrieve products');
                }

                const data = await response.json();

                setproducts(data);
            } catch (error) {
                console.error('Error fetching products:', error);
                setError('Unable to load products. Please try again later.');
            }
        };

        fetchProducts();
    }, []);

    return (
        <ProductsPage>
            <h1>Products</h1>
            {error && <p>{error}</p>}

            {!error && products.length === 0 && (
                <p>Loading products...</p>
            )}

            <ProductsGrid>
                {products.map((product) => (
                    <ProductCard 
                        key={product.id}
                        id={product.id}
                        name={product.name}
                        price={product.price}
                        image={product.image}
                        stock={product.stock}
                    />
                ))}
            </ProductsGrid>
        </ProductsPage>
    );
};

export default Products;

