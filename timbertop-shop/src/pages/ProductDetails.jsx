// ProductDetails.jsx
// /products/:id

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ProductDetailImage } from '../styles/Products.styles';


const ProductDetails = () => {

    const { id } = useParams();

    // product returned by api, starts as null until one is returned
    const [product, setProduct] = useState(null);

    const [error, setError] = useState('');

    useEffect(() => {
        // this function gets the selected product from api
        const fetchProduct = async () => {
            try {
                const response = await fetch(
                    `http://localhost:3000/api/products/${id}`
                );

                if (!response.ok) {
                    throw new Error('Unable to retrieve prodcust');
                }
                // convert the JSON res into a JavaScript object
                const data = await response.json();
                // store product in React state
                setProduct(data);

            } catch (error) {
                console.error('Error fetching product:', error);
                setError('Unable to load this product.');
            }
        };

        fetchProduct();
    }, [id]);
    // display error if request was unsuccessful
    if (error) {
        return (
            <main>
                <h1>Product Details</h1>
                <p>{error}</p>
            </main>
        );
    }


    // loading message
    if (!product) {

        return (
            <main>
                <h1>Product Details</h1>
                <p>Loading product...</p>
            </main>
        );
    }

    // when the product has been retrieved display it
    return (
        <main>
            <h1>{product.name}</h1>
            <ProductDetailImage
                src={product.image}
                alt={product.name}
            />

            <p>Price: ${product.price.toFixed(2)}</p>
            <p>Category: {product.category}</p>
            <p>Stock: {product.stock}</p>
        </main>
    );
};

export default ProductDetails;