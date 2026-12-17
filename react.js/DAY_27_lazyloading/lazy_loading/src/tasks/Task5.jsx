
import { useState, useEffect, useMemo, lazy, Suspense } from "react";

import { useCart } from "../context/CartContext";

const CheckOut = lazy(() => import("./CheckOUt"))

const Task5 = () => {

    const [products, setProducts] = useState([])
    const [search, setSearch] = useState("")
    const [loading, setLoading] = useState(true)
    const [showCheckout, setShowCheckout] = useState(false)

    const { cart, addToCart,updateQuantity,removeFromCart } = useCart()

    useEffect(() => {

        const fetchProducts = async () => {

            try {

                const response = await fetch(
                    "https://dummyjson.com/products?limit=100"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();

                setProducts(data.products);

            } catch (error) {

                console.log(error);

            } finally {

                setLoading(false);

            }

        };

        fetchProducts();

    }, []);

    const filteredProducts = useMemo(() => {

        return products.filter((product) => product.title.toLowerCase().includes(search.toLowerCase()) )

    }, [products, search]);

    const cartTotal = useMemo(() => {

        return cart.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );

    }, [cart]);

    return (

        <div>

            <h1 className="text-2xl font-bold mb-5">
                Shopping Cart
            </h1>

            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border p-2 rounded w-64 mb-6"
            />

            <h2 className="text-xl font-bold mb-4">
                Available Products
            </h2>

            {loading ? (

                <p>Loading products...</p>

            ) : filteredProducts.length === 0 ? (

                <p>No products found.</p>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">

                    {filteredProducts.map((product) => (

                        <div
                            key={product.id}
                            className="border rounded-lg p-4"
                        >

                            <img
                                src={product.thumbnail}
                                alt={product.title}
                                className="w-full h-40 object-contain"
                            />

                            <h3 className="font-semibold mt-3">
                                {product.title}
                            </h3>

                            <p className="font-bold mt-2">
                                ${product.price}
                            </p>

                            <button
                                onClick={() => {
                                    addToCart(product);
                                    setShowCheckout(false);
                                }}
                                className="bg-gray-700 text-white px-4 py-2 rounded mt-3"
                            >
                                Add to Cart
                            </button>

                        </div>

                    ))}

                </div>

            )}

            <div className="mt-10">

                <h2 className="text-xl font-bold mb-4">
                    Your Cart ({cart.length} products)
                </h2>

                {cart.length === 0 ? (<p>Your cart is empty.</p> ) : (  <div className="space-y-4">

                        {cart.map((item) => (

                            <div
                                key={item.id}
                                className="border rounded-lg p-4 flex justify-between items-center flex-wrap gap-4">

                                <div>

                                    <h3 className="font-bold">{item.title}</h3>

                                    <p> ${item.price} × {item.quantity}</p>

                                </div>

                                <div className="flex items-center gap-3">

                                    <button
                                        onClick={() =>
                                            updateQuantity(
                                                item.id,
                                                item.quantity - 1
                                            )
                                        }
                                        className="border px-3 py-1 rounded"
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() =>
                                            updateQuantity(
                                                item.id,
                                                item.quantity + 1
                                            )
                                        }
                                        className="border px-3 py-1 rounded"
                                    >
                                        +
                                    </button>

                                    <button
                                        onClick={() => {
                                            removeFromCart(item.id);
                                            setShowCheckout(false);
                                        }}
                                        className="bg-red-600 text-white px-3 py-2 rounded"
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

                <h2 className="text-xl font-bold mt-5">
                    Cart Total: ${cartTotal.toFixed(2)}
                </h2>

                <button
                    onClick={() => setShowCheckout(true)}
                    disabled={cart.length === 0}
                    className="bg-gray-700 text-white px-5 py-2 rounded mt-4 disabled:opacity-40"
                >
                    Checkout
                </button>

                {showCheckout && (

                    <Suspense fallback={<p>Loading checkout...</p>}>

                        <CheckOUt />

                    </Suspense>

                )}

            </div>

        </div>

    );

};

export default Task5;
