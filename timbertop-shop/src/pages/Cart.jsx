// Cart.jsx


import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { ShopButton } from '../styles/Home.styles';

const Cart = () => {
    const { cart, updateQuantity, removeFromCart } = useCart();

    // Calculate the total price of all items
    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <main>
            <h1>Your Shopping Cart</h1>

            {cart.length === 0 ? (
                <p>Your cart is currently empty.</p>
            ) : (
                <>
                    {cart.map((item) => (
                        <div key={item.id}>
                            <img
                                src={item.image}
                                alt={item.name}
                                width="100"
                            />

                            <h2>{item.name}</h2>
                            <p>Price: ${item.price.toFixed(2)}</p>
                            
                            <div>
                                <p>Quantity: {item.quantity}</p>

                                <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    disabled={item.quantity <= 1}
                                >
                                    -
                                </button>

                                <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    disabled={item.quantity >= item.stock}
                                >
                                    +
                                </button>

                                {item.quantity >= item.stock && (
                                    <p role="status">
                                        You've reached the available stock limit.
                                    </p>
                                )}


                            </div>

                            <p>
                                Subtotal: $
                                {(item.price * item.quantity).toFixed(2)}
                            </p>

                            <button onClick={() => removeFromCart(item.id)}>
                                Remove
                            </button>


                        </div>
                    ))}

                    <h2>Total: ${total.toFixed(2)}</h2>
                </>
            )}
            <ShopButton to="/products">
                ← Continue Shopping
            </ShopButton>
        </main>
    );
};

export default Cart;
