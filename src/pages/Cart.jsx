import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


function Cart() {

    // Get cart items from Redux store
    const cartItems = useSelector(
        (state) => state.cartItems
    );

    // Used to send actions to Redux
    const dispatch = useDispatch();

    // Used for page navigation
    const navigate = useNavigate();


    // Calculate total price
    const total = cartItems.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );


    // If cart is empty
    if (cartItems.length === 0) {

        return (

            <div className="cart-container">

                <h1>Your Cart is Empty</h1>

                <button
                    onClick={() => navigate("/products")}
                >
                    Continue Shopping
                </button>

            </div>

        );
    }


    return (

        <div className="cart-container">

            <h1>Shopping Cart</h1>


            {cartItems.map((item) => (

                <div
                    className="cart-item"
                    key={item.id}
                >

                    {/* Product information */}

                    <div className="cart-product">

                        <img
                            src={item.image}
                            alt={item.title}
                            width="100"
                        />

                        <div>

                            <h2>
                                {item.title}
                            </h2>

                            <p>
                                ₹{item.price}
                            </p>

                        </div>

                    </div>


                    {/* Quantity controls */}

                    <div className="quantity-controls">

                        <button
                            onClick={() =>
                                dispatch({
                                    type: "DECREASE_QUANTITY",
                                    payload: item.id
                                })
                            }
                        >
                            −
                        </button>


                        <span>
                            {item.quantity}
                        </span>


                        <button
                            onClick={() =>
                                dispatch({
                                    type: "INCREASE_QUANTITY",
                                    payload: item.id
                                })
                            }
                        >
                            +
                        </button>

                    </div>


                    {/* Item total */}

                    <div>

                        <p>
                            Item Total:
                        </p>

                        <strong>
                            ₹{(
                                item.price *
                                item.quantity
                            ).toFixed(2)}
                        </strong>

                    </div>


                    {/* Remove button */}

                    <button
                        onClick={() =>
                            dispatch({
                                type: "REMOVE_FROM_CART",
                                payload: item.id
                            })
                        }
                    >
                        Remove
                    </button>

                </div>

            ))}


            {/* Cart summary */}

            <div className="cart-summary">

                <h2>
                    Total: ₹{total.toFixed(2)}
                </h2>


                <button
                    onClick={() =>
                        dispatch({
                            type: "CLEAR_CART"
                        })
                    }
                >
                    Clear Cart
                </button>


                <button
                    onClick={() =>
                        navigate("/payment")
                    }
                >
                    Proceed to Payment
                </button>

            </div>

        </div>

    );
}


export default Cart;