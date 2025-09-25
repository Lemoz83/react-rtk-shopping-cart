import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Cart = () => {
  const cartSelector = useSelector((state) => state.cart.items);
  //console.log(cartSelector.length);

  return (
    <>
      <div className="cart">
        <Link to={"/cart"}>
          Cart 🛒
          <span className="cart-count">
            {cartSelector.length > 0 ? cartSelector.length : 0}
          </span>
        </Link>
      </div>
    </>
  );
};

export default Cart;

// 👉 Explanation:

// useSelector lets you read data from Redux store.

// Here we read state.cart.value.
