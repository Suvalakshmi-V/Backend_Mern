
import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cart, setCart] = useState([]);

    const addToCart = (product) => {

        setCart((prevCart) => {

            const existingProduct = prevCart.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {

                return prevCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );

            }

            return [...prevCart, { ...product, quantity: 1 }];

        });

    };

    const updateQuantity = (id, quantity) => {

        if (quantity < 1) return;

        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id
                    ? { ...item, quantity }
                    : item
            )
        );

    };

    const removeFromCart = (id) => {

        setCart((prevCart) =>
            prevCart.filter((item) => item.id !== id)
        );

    };

    const clearCart = () => {

        setCart([]);

    };

    const cartCount = useMemo(() => {

        return cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

    }, [cart]);

    return (

        <CartContext.Provider
            value={{
                cart,
                cartCount,
                addToCart,
                updateQuantity,
                removeFromCart,
                clearCart
            }}
        >
            {children}
        </CartContext.Provider>

    );

};

export const useCart = () => useContext(CartContext);
