
import { useCart } from "../context/CartContext";

const Checkout = () => {

    const { cart, clearCart } = useCart();

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const handlePlaceOrder = () => {

        alert("Order placed successfully!");

        clearCart();

    };

    return (

        <div className="border rounded-lg p-5 mt-6">

            <h2 className="text-xl font-bold mb-4">
                Checkout
            </h2>

            {cart.length === 0 ? (

                <p>Your cart is empty.</p>

            ) : (

                <>

                    {cart.map((item) => (

                        <div
                            key={item.id}
                            className="flex justify-between border-b py-3"
                        >

                            <p>{item.title} × {item.quantity}</p>

                            <p>
                                ${(item.price * item.quantity).toFixed(2)}
                            </p>

                        </div>

                    ))}

                    <h3 className="font-bold text-xl mt-4">
                        Total: ${total.toFixed(2)}
                    </h3>

                    <button
                        onClick={handlePlaceOrder}
                        className="bg-gray-700 text-white px-5 py-2 rounded mt-4"
                    >
                        Place Order
                    </button>

                </>

            )}

        </div>

    );

};

export default Checkout;
