import React, { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { payment } from "../../api/stripe";
import useEcomStore from "../../store/ecom-store";
import CheckoutForm from "../../components/CheckoutForm";

// const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK);
const stripePromise = loadStripe("pk_test_51T2DueK6h04uZSmVnqyFahijuaAwpYeALeXgYLOwgXl32B3xs6xoYMu3W3LRjwUAYNFd3cUkG4DbSmnQVn7byUgJ00SaQhmdsL");


const Payment = () => {
  const token = useEcomStore((s) => s.token);
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    payment(token)
      .then((res) => {
        console.log(res);
        setClientSecret(res.data.clientSecret);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const appearance = {    theme: "stripe",    };
  
  // Enable the skeleton loader UI for optimal loading.
  const loader = "auto";

  return (
    <div>
      {clientSecret && (
        <Elements
          options={{ clientSecret, appearance, loader }}
          stripe={stripePromise} >
          <CheckoutForm />
        </Elements>
      )}
    </div>
  );
};

export default Payment;

// const Payment = () => {
//   return (
//     <div>Payment</div>
//   )
// }
// export default Payment
