import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

export default function MyOrders() {
  const navigate = useNavigate();

  const currentUser = useSelector(state => state.users.currentUser);

  if (!currentUser) {
    return <h3>Please login to view orders</h3>;
  }

  const orders = currentUser.orders || [];

  if (orders.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <h2>No orders placed yet</h2>
        <Button variant="contained" onClick={() => navigate("/")}>
          Start Shopping
        </Button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: "auto" }}>
      <h1>My Orders</h1>

      {orders.map(order => (
        <Card key={order.orderId} sx={{ marginBottom: 3 }}>
          <CardContent>
            <Typography variant="h6">
              Order ID: {order.orderId}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Date: {new Date(order.date).toLocaleString()}
            </Typography>

            <Typography sx={{ mt: 1 }}>
              Total: ₹{order.total}
            </Typography>

            <Typography sx={{ mt: 1 }}>
              Address: {order.address}
            </Typography>

            <Typography sx={{ mt: 2 }} variant="subtitle1">
              Items:
            </Typography>

            {order.items.map(item => (
              <Typography key={item.id} sx={{ ml: 2 }}>
                • {item.title} × {item.quantity}
              </Typography>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
