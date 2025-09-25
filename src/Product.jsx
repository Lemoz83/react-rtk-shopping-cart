import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./redux/slice";
import { fetchProduct } from "./redux/productSlice";

const Product = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProduct());
  }, []);

  const productSelector = useSelector((state) => state.products.items);
  //console.log(productSelector);

  const cartSelector = useSelector((state) => state.cart.items);
  console.log(cartSelector.length);

  return (
    <>
      <div className="container">
        {productSelector.map((item) => (
          <div key={item.id} className="card" style={{ cursor: "pointer" }}>
            <img src={item.thumbnail} alt="Product" />
            <h3>{item.title}</h3>
            <h4>{item.brand}</h4>
            <p>{item.description.substring(0, 30)}...</p>
            <div className="price">${item.price}</div>
            <div className="price">Rating: {item.rating}/5</div>
            {cartSelector.find((cartItem) => cartItem.id === item.id) ? (
              <button
                className="remove-btn"
                onClick={() => dispatch(removeItem(item))}
              >
                Remove from Cart
              </button>
            ) : (
              <button
                className="add-btn"
                onClick={() => dispatch(addItem(item))}
              >
                Add to Cart
              </button>
            )}
          </div>
        ))}
      </div>
      {/* <div className="product-container">

        <div className="product-image">
          <img
            src="https://www.boat-lifestyle.com/cdn/shop/products/main2_b66dce6b-710d-49cb-9d1c-2bc8c9c0ab15_600x.png?v=1645698328"
            alt="Sample Product"
          />
        </div>


        <div className="product-details">
          <h2 className="product-title">Cool Headphones</h2>
          <p className="product-desc">
            High-quality wireless headphones with noise cancellation and long
            battery life.
          </p>
          <p className="product-price">$99.99</p>


          <button className="add-btn" onClick={() => dispatch(addItem())}>
            Add to Cart 🛒
          </button>

          <button className="remove-btn" onClick={() => dispatch(removeItem())}>
            Remove from Cart 🛒
          </button>
        </div>
      </div> */}
    </>
  );
};

export default Product;
//===============================================

// 👉 Explanation:

// useDispatch lets you send actions to Redux.

// dispatch(addItem()) → triggers the addItem reducer in the slice.

// This updates state → React re-renders → Cart shows updated count.
