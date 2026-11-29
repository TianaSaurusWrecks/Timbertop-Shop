// CartContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';

// create a context to sahre cart data across components
const CartContext = createContext();

// provides cart state and functions to the application
export const CartProvider = ({ children }) => {

    // store the products currently in the cart
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');

        return savedCart ? JSON.parse(savedCart) : [];
    });

    // save the cart whenever it changes
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    // add a product to the cart
    const addToCart = (product) => {
        setCart((currentCart) => {
            const existingProduct = currentCart.find(
                (item) => item.id === product.id
            );

            // increase quantity if the product is already in the cart
            if (existingProduct) {
                return currentCart.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
                );
            }

            // otherwise add the product with quantity 1
            return [
                ...currentCart,
                { ...product, quantity: 1 }
            ];
        });
    };


   
    // Change the quantity of a product in the cart
    const updateQuantity = (id, quantity) => {
        setCart((currentCart) => {
            const product = currentCart.find(
                (item) => item.id === id
            );

            if (!product || quantity < 1) {
                return currentCart;
            }

            // Do not allow the quantity to exceed available stock
            if (quantity > product.stock) {
                return currentCart;
            }

            return currentCart.map((item) =>
                item.id === id
                    ? { ...item, quantity }
                    : item
            );
        });
    };


    // Remove a product from the cart
    const removeFromCart = (id) => {
        setCart((currentCart) =>
            currentCart.filter((item) => item.id !== id)
        );
    };




    // make the cart and add function available to components
    return (
        <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart }}>
            {children}
        </CartContext.Provider>
    );
};

// custom hook for accessing the cart
export const useCart = () => useContext(CartContext);