import React, { useContext } from "react";
import "./CartItems.css";
import { ShopContext } from "../../Context/ShopContext";
import remove_icon from "../Assets/cart_cross_icon.png";

const CartItems = () => {
  const { getTotalCartAmount, all_product, cartItems, removeFromCart } = useContext(ShopContext);

  const subtotal = getTotalCartAmount();

  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {all_product
        .filter((e) => cartItems[e.id] > 0)
        .map((e) => (
          <div key={e.id}>
            <div className="cartitems-format cartitems-format-main">
              <img src={e.image} alt={e.name} className="carticon-product-icon" />
              <p>{e.name}</p>
              <p>Rs.{e.new_price}</p>
              <button className="cartitems-quantity">{cartItems[e.id]}</button>
              <p>Rs.{e.new_price * cartItems[e.id]}</p>
              <img
                className="cartitems-remove-icon"
                src={remove_icon}
                alt="Remove"
                onClick={() => cartItems[e.id] > 0 && removeFromCart(e.id)}
              />
            </div>
            <hr />
          </div>
        ))}

      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>
        </div>
        <div>
          <div className="cartitems-total-item">
            <p>SubTotal</p>
            <p>Rs.{subtotal}</p>
          </div>
          <hr />
          <div className="cartitems-total-item">
             <span style={{ marginRight: "80px" }}>Shipping Fee</span>
                <span>Free</span>
          </div>
          <hr />
          <div className="cartitems-total-item">
            <h3>Total</h3>
            <h3>Rs.{subtotal}</h3>
          </div>
        </div>
        <button>PROCEED TO CHECKOUT</button>
      </div>

      <div className="cartitems-promocode">
        <p>If you have a promo code, enter it here</p>
        <div className="cartitems-promobox">
          <input type="text" placeholder="Promo code" />
          <button>Submit</button>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
