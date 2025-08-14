import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  TextField,
  Divider,
} from "@mui/material";
import { getCartItems, updateCart, clearCart } from "../utils/Cart1";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    setCartItems(getCartItems());
  }, []);

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-3xl font-semibold text-center mb-8">Shopping Cart</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <Card key={item.id} className="flex items-center p-4 shadow-md">
              <CardMedia
  component="img"
  image={
    item.image?.startsWith("http")
      ? item.image
      : `http://localhost:8011${item.image}`
  }
  alt={item.name}
  sx={{ width: 100, height: 80, objectFit: "cover", marginRight: 2 }}
/>



              <CardContent className="flex-1">
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="body2" color="textSecondary">
                  Brand: {item.brand}
                </Typography>
                <Typography variant="body2">ID: {item.id}</Typography>
                <div className="flex items-center mt-2 space-x-2">
                  <Typography variant="body2">Quantity:</Typography>
                  <TextField
                    type="number"
                    size="small"
                    value={item.quantity}
                    onChange={(e) => {
                      const newQty = Math.max(1, parseInt(e.target.value) || 1);
                      const updated = cartItems.map((ci) =>
                        ci.id === item.id ? { ...ci, quantity: newQty } : ci
                      );
                      setCartItems(updated);
                      updateCart(updated);
                    }}
                    InputProps={{ inputProps: { min: 1 } }}
                    className="w-20"
                  />
                </div>
              </CardContent>
              <div className="text-right">
                <Typography variant="h6">
                  ₹{item.price * item.quantity}
                </Typography>
              </div>
            </Card>
          ))}
        </div>

        {/* Right: Summary */}
        <div className="bg-white p-6 rounded shadow-md h-fit">
          <Typography variant="h5" gutterBottom>
            Order Summary
          </Typography>
          <Divider className="my-4" />
          <div className="flex justify-between mb-2">
            <Typography>Total Price</Typography>
            <Typography>₹{totalPrice}</Typography>
          </div>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            className="mt-4"
            onClick={() => {
              alert("Order Placed!");
              clearCart();
              setCartItems([]);
            }}
          >
            Place Order
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
