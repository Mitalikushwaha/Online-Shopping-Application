import { useState } from "react";

import { useForm } from "react-hook-form";

import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";

import { useDispatch, useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";


function Payment() {

    const dispatch = useDispatch();

    const navigate = useNavigate();


    // Get cart items from Redux
    const cartItems = useSelector(
        (state) => state.cartItems
    );


    // Currently selected payment method
    const [paymentMethod, setPaymentMethod] =
        useState("upi");


    // Calculate total
    const total = cartItems.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );


    // -----------------------------
    // ZOD VALIDATION SCHEMA
    // -----------------------------

    const schema = z.discriminatedUnion(
        "paymentMethod",
        [

            // UPI
            z.object({

                paymentMethod:
                    z.literal("upi"),

                upiId:
                    z.string()
                        .min(
                            5,
                            "Please enter a valid UPI ID"
                        )

            }),


            // Wallet
            z.object({

                paymentMethod:
                    z.literal("wallet"),

                wallet:
                    z.string()
                        .min(
                            1,
                            "Please select a wallet"
                        )

            }),


            // Card
            z.object({

                paymentMethod:
                    z.literal("card"),

                cardNumber:
                    z.string()
                        .regex(
                            /^[0-9]{16}$/,
                            "Card number must contain 16 digits"
                        ),

                expiry:
                    z.string()
                        .regex(
                            /^(0[1-9]|1[0-2])\/\d{2}$/,
                            "Use MM/YY format"
                        ),

                cvv:
                    z.string()
                        .regex(
                            /^[0-9]{3}$/,
                            "CVV must contain 3 digits"
                        )

            })

        ]
    );


    // -----------------------------
    // REACT HOOK FORM
    // -----------------------------

    const {

        register,

        handleSubmit,

        formState: {
            errors
        }

    } = useForm({

        resolver: zodResolver(schema),

        defaultValues: {

            paymentMethod: "upi"

        }

    });


    // -----------------------------
    // SUBMIT PAYMENT
    // -----------------------------

    const onSubmit = (data) => {

        console.log("Payment Data:", data);


        alert(
            `Payment successful!\nAmount: ₹${total.toFixed(2)}`
        );


        // Clear cart after payment
        dispatch({
            type: "CLEAR_CART"
        });


        // Go back to Home
        navigate("/");

    };


    // -----------------------------
    // EMPTY CART
    // -----------------------------

    if (cartItems.length === 0) {

        return (

            <div className="payment-container">

                <h1>
                    No items to pay for
                </h1>


                <button
                    onClick={() =>
                        navigate("/products")
                    }
                >
                    Go to Products
                </button>

            </div>

        );
    }


    // -----------------------------
    // PAYMENT UI
    // -----------------------------

    return (

        <div className="payment-container">

            <h1>
                Payment
            </h1>


            <h2>
                Total Amount:
                ₹{total.toFixed(2)}
            </h2>


            <form
                onSubmit={handleSubmit(onSubmit)}
            >


                {/* PAYMENT METHODS */}

                <h3>
                    Select Payment Method
                </h3>


                <div className="payment-methods">

                    <button
                        type="button"
                        onClick={() =>
                            setPaymentMethod("upi")
                        }
                    >
                        UPI
                    </button>


                    <button
                        type="button"
                        onClick={() =>
                            setPaymentMethod("wallet")
                        }
                    >
                        Wallet
                    </button>


                    <button
                        type="button"
                        onClick={() =>
                            setPaymentMethod("card")
                        }
                    >
                        Card
                    </button>

                </div>


                {/* PAYMENT METHOD */}

                <input
                    type="hidden"
                    value={paymentMethod}
                    {...register("paymentMethod")}
                />


                {/* ======================
                    UPI
                ====================== */}

                {paymentMethod === "upi" && (

                    <div>

                        <h3>
                            UPI Payment
                        </h3>


                        <label>
                            UPI ID
                        </label>


                        <input
                            type="text"
                            placeholder="example@upi"
                            {...register("upiId")}
                        />


                        {errors.upiId && (

                            <p className="error">
                                {errors.upiId.message}
                            </p>

                        )}

                    </div>

                )}


                {/* ======================
                    WALLET
                ====================== */}

                {paymentMethod === "wallet" && (

                    <div>

                        <h3>
                            Wallet Payment
                        </h3>


                        <label>
                            Select Wallet
                        </label>


                        <select
                            {...register("wallet")}
                        >

                            <option value="">
                                Select Wallet
                            </option>

                            <option value="Paytm">
                                Paytm
                            </option>

                            <option value="PhonePe">
                                PhonePe
                            </option>

                            <option value="Amazon Pay">
                                Amazon Pay
                            </option>

                        </select>


                        {errors.wallet && (

                            <p className="error">
                                {errors.wallet.message}
                            </p>

                        )}

                    </div>

                )}


                {/* ======================
                    CARD
                ====================== */}

                {paymentMethod === "card" && (

                    <div>

                        <h3>
                            Card Payment
                        </h3>


                        <label>
                            Card Number
                        </label>


                        <input
                            type="text"
                            placeholder="16 digit card number"
                            maxLength="16"
                            {...register("cardNumber")}
                        />


                        {errors.cardNumber && (

                            <p className="error">
                                {errors.cardNumber.message}
                            </p>

                        )}


                        <label>
                            Expiry
                        </label>


                        <input
                            type="text"
                            placeholder="MM/YY"
                            {...register("expiry")}
                        />


                        {errors.expiry && (

                            <p className="error">
                                {errors.expiry.message}
                            </p>

                        )}


                        <label>
                            CVV
                        </label>


                        <input
                            type="password"
                            placeholder="3 digit CVV"
                            maxLength="3"
                            {...register("cvv")}
                        />


                        {errors.cvv && (

                            <p className="error">
                                {errors.cvv.message}
                            </p>

                        )}

                    </div>

                )}


                {/* SUBMIT */}

                <button
                    type="submit"
                >
                    Pay ₹{total.toFixed(2)}
                </button>


            </form>

        </div>

    );
}


export default Payment;