import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const parseCost = (costStr) =>
    Number(String(costStr).replace(/[^0-9.]/g, "")) || 0;

  const calculateTotalAmount = () => {
    return cartItems
      .reduce(
        (total, item) => total + parseCost(item.cost) * item.quantity,
        0
      )
      .toFixed(2);
  };

  const calculateItemTotal = (item) => {
    return (parseCost(item.cost) * item.quantity).toFixed(2);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({ name: item.name, quantity: item.quantity - 1 })
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckout = () => {
    alert("Checkout functionality coming soon!");
  };

  return (
    <div>
      <h2>Total Cart Amount: ${calculateTotalAmount()}</h2>
      {cartItems.length === 0 ? (
        <p>Your shopping cart is empty.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.name}>
            <img src={item.image} alt={item.name} width="120" />
            <h3>{item.name}</h3>
            <p>Unit Price: {item.cost}</p>
            <p>Subtotal: ${calculateItemTotal(item)}</p>
            <div>
              <button type="button" onClick={() => handleDecrement(item)}>
                -
              </button>
              <span>{item.quantity}</span>
              <button type="button" onClick={() => handleIncrement(item)}>
                +
              </button>
            </div>
            <button type="button" onClick={() => handleRemove(item)}>
              Delete
            </button>
          </div>
        ))
      )}
      <div>
        <button type="button" onClick={onContinueShopping}>
          Continue Shopping
        </button>
        <button type="button" onClick={handleCheckout}>
          Checkout
        </button>
      </div>
    </div>
  );
}

export default CartItem;
