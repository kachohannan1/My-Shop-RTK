import { useState,useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearItems, removeItem } from "./redux/slice";
import { useNavigate } from "react-router";

export default function CartList() {
  const cartSelecter = useSelector((state) => state.cart.items);
  const [cartItems, setCartItems] = useState(cartSelecter);
  const dispatch = useDispatch();
  const navigate=useNavigate();

  const manageQuantity = (id, q) => {
    let quantity = parseInt(q) > 1 ? parseInt(q) : 1;
    const cartTempItems = cartItems.map((item) =>
      item.id === id ? { ...item, quantity } : item
    );
    setCartItems(cartTempItems);
  };

  const handleProcessedCheckout=()=>{
    localStorage.clear();
    dispatch(clearItems());
    alert("Order is Checkout")
    navigate("/");
  }

  useEffect(() => {
  setCartItems(cartSelecter);
}, [cartSelecter]);

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your Cart Items</h2>
        <span className="total-item">
          {cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0)} items
        </span>
      </div>

      {cartItems.length > 0 ? (
        cartItems.map((item) => (
          <div key={item.id} className="cart-item">
            <div className="item-info">
              <img src={item.thumbnail} alt={item.title} />
              <div className="item-details">
                <h4>{item.title}</h4>
                <p>{item.brand}</p>
              </div>
            </div>

            <div className="item-actions">
              <input
                type="number"
                min={1}
                value={item.quantity || 1}
                onChange={(e) => manageQuantity(item.id, e.target.value)}
              />
              <span className="price">
                ${(item.quantity ? item.price * item.quantity : item.price).toFixed(2)}
              </span>
              <button
                className="btn"
                onClick={() => dispatch(removeItem({id:item.id}))}
              >
                Remove from Cart
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>No items in cart</p>
      )}

      <div className="cart-footer">
        Grand Total :{" "}
        {cartItems.reduce(
          (sum, item) => sum + item.price * (item.quantity || 1),
          0
        )}
      </div>

      <div className="checkout">
        <button onClick={handleProcessedCheckout} className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  );
}
