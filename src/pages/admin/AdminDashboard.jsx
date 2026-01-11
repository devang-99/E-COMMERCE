import { useSelector, useDispatch } from "react-redux";
import { useMemo } from "react";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import "./AdminDashboard.css";

import { selectAllUsers } from "../../redux/selectors/userSelectors";
import { toggleBlockUser } from "../../redux/registerSlice";

export default function AdminDashboard() {
  const dispatch = useDispatch();

  const users = useSelector(selectAllUsers);
  const products = useSelector(
    (state) => state.products.products
  );

  /* ======================
     GROUP PRODUCTS BY SELLER
     ====================== */
  const productsBySeller = useMemo(() => {
    const map = {};

    products.forEach((product) => {
      if (!product.sellerId) return;

      if (!map[product.sellerId]) {
        map[product.sellerId] = [];
      }

      map[product.sellerId].push(product.title);
    });

    return map;
  }, [products]);

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <div className="admin-grid">
        {users.map((user) => (
          <Card key={user.id} className="admin-card">
            <CardContent>

              <Typography variant="h6">
                {user.username}
              </Typography>

              <Typography>Email: {user.email}</Typography>
              <Typography>Role: {user.role}</Typography>

              <Typography
                color={user.isBlocked ? "error" : "success.main"}
              >
                Status: {user.isBlocked ? "Blocked" : "Active"}
              </Typography>

              {user.role !== "admin" && (
                <Button
                  variant="outlined"
                  color={user.isBlocked ? "success" : "error"}
                  sx={{ mt: 1 }}
                  onClick={() =>
                    dispatch(toggleBlockUser(user.id))
                  }
                >
                  {user.isBlocked ? "Unblock" : "Block"}
                </Button>
              )}

            
              {user.role === "User" && (
                <>
                  <Typography
                    variant="subtitle1"
                    sx={{ mt: 2 }}
                  >
                    Orders:
                  </Typography>

                  {user.orders.length ? (
                    user.orders.map((order) => (
                      <Typography
                        key={order.orderId}
                        variant="body2"
                        sx={{ ml: 1 }}
                      >
                        • Order #{order.orderId} — ₹{order.total}
                      </Typography>
                    ))
                  ) : (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      No orders placed
                    </Typography>
                  )}
                </>
              )}

              {/* ======================
                  SELLER PRODUCTS
                 ====================== */}
              {user.role === "Seller" && (
                <>
                  <Typography
                    variant="subtitle1"
                    sx={{ mt: 2 }}
                  >
                    Products:
                  </Typography>

                  {productsBySeller[user.id]?.length ? (
                    productsBySeller[user.id].map(
                      (title, index) => (
                        <Typography
                          key={index}
                          variant="body2"
                          sx={{ ml: 1 }}
                        >
                          • {title}
                        </Typography>
                      )
                    )
                  ) : (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      No products added
                    </Typography>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
