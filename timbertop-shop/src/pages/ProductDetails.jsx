// ProductDetails.jsx
// /products/:id
import API_URL from '../config/api';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ProductDetailImage } from '../styles/Products.styles';
import { ShopButton } from '../styles/Home.styles';
import { useCart } from '../context/CartContext';
import { AddToCartButton } from '../styles/Home.styles';

const ProductDetails = () => {

    const { id } = useParams();
    const [message, setMessage] = useState('');

    // product returned by api, starts as null until one is returned
    const [product, setProduct] = useState(null);

    const [error, setError] = useState('');
    const { cart, addToCart } = useCart();

    useEffect(() => {
        // this function gets the selected product from api
        const fetchProduct = async () => {
            try {
                const response = await fetch(
                    fetch(`${API_URL}/api/products/${id}`)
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
            <AddToCartButton
                onClick={() => {
                    const cartItem = cart.find((item) => item.id === product.id);
                    const currentQuantity = cartItem ? cartItem.quantity : 0;

                    if (currentQuantity >= product.stock) {
                        setMessage('Sorry, there is no more stock available.');
                        return;
                    }

                    addToCart(product);
                    setMessage(
                        `${product.name} added to cart! You now have ${currentQuantity + 1} in your cart.`
                    );
                }}
                disabled={product.stock <= 0}
            >
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </AddToCartButton>
            {message && (
                <p role="status">
                    {message}
                </p>
            )}
            <ShopButton to="/products">
                ← Return to Shop
            </ShopButton>
        </main>
    );
};

export default ProductDetails;