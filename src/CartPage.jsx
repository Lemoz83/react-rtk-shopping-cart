import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearItem, removeItem } from "./redux/slice";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const cartSelector = useSelector((state) => state.cart.items);

  const dispatch = useDispatch();
  const navigation = useNavigate();
  //console.log(cartSelector);

  const [cartItem, setCartItem] = useState(cartSelector);

  function manageQuantity(id, qty) {
    // console.log(id, qty);
    let quantity = parseInt(qty) > 1 ? parseInt(qty) : 1;
    const cartItems = cartSelector.map((item) => {
      return item.id == id ? { ...item, quantity } : item;
    });
    // console.log(cartItems);
    setCartItem(cartItems);
  }

  useEffect(() => {
    setCartItem(cartSelector);
  }, [cartSelector]);

  function placeOrder() {
    localStorage.clear();
    dispatch(clearItem());
    alert("Your Order has been placed");
    navigation("/");
  }

  return (
    <>
      <div className="cart-card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2>My Cart</h2>
          <h3>{cartItem.length} Items</h3>
        </div>
        {cartItem.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.thumbnail} alt="Product" className="item-img" />
            <div className="item-details">
              <h3 className="item-title">{item.title}</h3>
              <h4 className="item-brand">{item.brand}</h4>
            </div>

            <div className="item-qty">
              <div>
                <p className="item-price" style={{ textAlign: "end" }}>
                  $
                  {(item.quantity
                    ? item.quantity * item.price
                    : item.price
                  ).toFixed(2)}
                </p>
                <div style={{ display: "flex", textAlign: "center" }}>
                  <label style={{ marginTop: "4px" }}>Qty:</label>
                  <input
                    type="number"
                    value={item.quantity ? item.quantity : 1}
                    onChange={(e) => manageQuantity(item.id, e.target.value)}
                  />
                  <button
                    className="remove-btn"
                    onClick={() => dispatch(removeItem(item))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {cartItem.length > 0 ? (
        <div
          className="cart-card"
          style={{ marginTop: "10px", marginBottom: "20px" }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h4>Total Price</h4>
            <p style={{ fontWeight: "700", color: "green" }}>
              $
              {cartItem
                .reduce(
                  (sum, item) =>
                    item.quantity
                      ? sum + item.quantity * item.price
                      : sum + item.price,
                  0
                )
                .toFixed(2)}
            </p>
          </div>
          <button className="add-btn" onClick={placeOrder}>
            Place Order
          </button>
        </div>
      ) : (
        <div
          className="cart-card"
          style={{ marginTop: "10px", marginBottom: "20px" }}
        >
          <p>No Items added to cart</p>
        </div>
      )}
    </>
  );
};

export default CartPage;
