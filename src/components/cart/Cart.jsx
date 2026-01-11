import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import DeleteIcon from "@mui/icons-material/Delete";
import "./Cart.css";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} from "../../redux/cartSlice";

import {
  addOrderToUser,
  updateUserAddress
} from "../../redux/registerSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector(state => state.cart.items);
  const currentUser = useSelector(state => state.users.currentUser);

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [address, setAddress] = useState(currentUser?.address || "");
  const [phone, setPhone] = useState(currentUser?.phone || "");

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

 const placeOrder = () => {
  if (!currentUser) {
    alert("Please login to place an order");
    navigate("/login");
    return;
  }

  if (!currentUser.address || !currentUser.phone) {
    setShowAddressForm(true);
    return;
  }

  confirmAndPlaceOrder(currentUser.address, currentUser.phone);
};


  const confirmAndPlaceOrder = (finalAddress, finalPhone) => {
    dispatch(
      addOrderToUser({
        userId: currentUser.id,
        order: {
          orderId: Date.now(),
          items: cartItems,
          total: totalAmount,
          address: finalAddress,
          phone: finalPhone,
          date: new Date().toISOString()
        }
      })
    );

    dispatch(clearCart());
    alert("Order placed successfully!");
    navigate("/user-dashboard");
  };

  const saveAddressAndPlaceOrder = () => {
    if (!address || !phone) {
      alert("Please fill address and phone");
      return;
    }

    dispatch(
      updateUserAddress({
        userId: currentUser.id,
        address,
        phone
      })
    );

    confirmAndPlaceOrder(address, phone);
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your cart is empty 🛒</h2>
        <Button variant="contained" onClick={() => navigate("/")}>
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      <div className="cart-list">
        {cartItems.map(item => (
          <Card key={item.id} className="cart-card">
            <CardMedia
              component="img"
              image={item.thumbnail}
              alt={item.title}
              className="cart-image"
            />

            <CardContent className="cart-content">
              <Typography variant="h6">{item.title}</Typography>
              <Typography>₹{item.price}</Typography>

              <div className="cart-quantity">
                <Button onClick={() => dispatch(decreaseQuantity(item.id))}>−</Button>
                <span>{item.quantity}</span>
                <Button onClick={() => dispatch(increaseQuantity(item.id))}>+</Button>
              </div>
            </CardContent>

            <IconButton onClick={() => dispatch(removeFromCart(item.id))}>
              <DeleteIcon />
            </IconButton>
          </Card>
        ))}
      </div>

      <div className="cart-summary">
        <Typography variant="h6">Total: ₹{totalAmount}</Typography>

        <Button variant="contained" color="success" onClick={placeOrder}>
          Place Order
        </Button>
      </div>

    
      {showAddressForm && (
        <div className="address-form">
          <h3>Delivery Details</h3>

          <TextField
            label="Address"
            fullWidth
            multiline
            rows={3}
            value={address}
            onChange={e => setAddress(e.target.value)}
          />

          <TextField
            label="Phone Number"
            fullWidth
            value={phone}
            onChange={e => setPhone(e.target.value)}
          />

          <Button variant="contained" onClick={saveAddressAndPlaceOrder}>
            Confirm & Place Order
          </Button>
        </div>
      )}
    </div>
  );
}
