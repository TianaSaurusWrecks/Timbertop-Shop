// ProductCard.jsx
// reusable stateless functional component used to display products
// Product information is recieved through props

import { useState } from 'react';
import { useCart } from '../context/CartContext';

import {
    // Your existing styled components...
    ViewDetailsButton
} from '../styles/Home.styles';

import {
    ProductCardContainer,
    ProductImage,
    ProductInfo,
    ProductName,
    ProductPrice,
    AddToCartButton,
    CartMessage
} from '../styles/Home.styles';

const ProductCard = ({ id, image, name, price, stock }) => {
    const { cart, addToCart } = useCart();
    const [message, setMessage] = useState('');

    return (
        <ProductCardContainer>
            <ProductImage src={image} alt={name} />

            <ProductInfo>
                <ProductName>{name}</ProductName>
                <ProductPrice>${price.toFixed(2)}</ProductPrice>
              
            </ProductInfo>

            <ViewDetailsButton to={`/products/${id}`}>
                View Details
            </ViewDetailsButton>
            
        <AddToCartButton
            disabled={stock <= 0}
            onClick={() => {
                const cartItem = cart.find((item) => item.id === id);
                const currentQuantity = cartItem ? cartItem.quantity : 0;

                if (currentQuantity >= stock) {
                    setMessage('Sorry, there is no more stock available.');
                    return;
                }

                addToCart({ id, name, price, image, stock });
                setMessage(`${name} added to cart!`);
            }}

        >
            {stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
            
        </AddToCartButton>

        {message && (
            <CartMessage role="status">
                {message}
            </CartMessage>
        )}


        </ProductCardContainer>
    );
};

export default ProductCard;
