// Category.jsx
import API_URL from '../config/api';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

import {
    ProductsPage,
    ProductsGrid
} from '../styles/Products.styles';

const Category = () => {
    const { category } = useParams();

    const [products, setProducts] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();

        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await fetch(
                    `${API_URL}/api/products`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error('Unable to retrieve products');
                }

                const data = await response.json();
                setProducts(data);

            } catch (error) {
                if (error.name !== 'AbortError') {
                    console.error('Error fetching products:', error);
                    setError('Unable to load category products.');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchProducts();

        return () => controller.abort();
    }, [category]);

    // Only display products matching the selected category
    const categoryProducts = products.filter(
        product => product.category?.toLowerCase() === category.toLowerCase()
    );

    return (
        <ProductsPage>
            <h1>{category}</h1>

            {loading && <p>Loading products...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (
                <>
                    {categoryProducts.length > 0 ? (
                        <ProductsGrid>
                            {categoryProducts.map(product => (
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
                    ) : (
                        <p>No products found in this category.</p>
                    )}
                </>
            )}
        </ProductsPage>
    );
};

export default Category;
