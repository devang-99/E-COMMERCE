import { useSelector, useDispatch } from "react-redux";
import { useMemo, useState } from "react";
import { selectCurrentUser } from "../../../redux/selectors/userSelectors";
import TextField from "@mui/material/TextField";
import Pagination from "@mui/material/Pagination";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { deleteProduct } from "../../../redux/productSlice";
import "./SellerDashboard.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { increaseStock,decreaseStock } from "../../../redux/productSlice";


export default function SellerDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentUser = useSelector(selectCurrentUser);
  const users = useSelector(
  (state) => state.users.registeredUsers
);

  const products = useSelector(
    (state) => state.products.products
  );

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const ITEMS_PER_PAGE = 5;

  const sellerProducts = useMemo(() => {
    if (!currentUser) return [];
    return products.filter(
      (p) => p.sellerId === currentUser.id && p.isActive
    );
  }, [products, currentUser]);

  const searchedProducts = useMemo(() => {
    return sellerProducts.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [sellerProducts, search]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    return searchedProducts.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );
  }, [searchedProducts, page]);

  const sellerOrders = useMemo(() => {
  if (!currentUser) return [];

  const orders = [];

  users.forEach(user => {
    user.orders?.forEach(order => {
      const sellerItems = order.items.filter(
        item => item.sellerId === currentUser.id
      );

      if (sellerItems.length) {
        orders.push({
          orderId: order.orderId,
          user: user.username,
          items: sellerItems
        });
      }
    });
  });

  return orders;
}, [users, currentUser]);

const orderedProductIds = useMemo(() => {
  return sellerOrders.flatMap(order =>
    order.items.map(item => item.id)
  );
}, [sellerOrders]);


  if (!currentUser || currentUser.role !== "Seller") {
    return <h3>Unauthorized</h3>;
  }



  return (
    <div className="dashboard">
      <h1>Seller Dashboard</h1>

      <TextField
        label="Search your products"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        fullWidth
        sx={{ marginBottom: 3 }}
      />

      <Link to="/seller-dashboard/add-product">
  <Button
    variant="contained"
    sx={{ marginBottom: 3 }}
  >
    Add Product
  </Button>
</Link>

<h2>Orders for Your Products</h2>

{sellerOrders.length === 0 ? (
  <Typography color="text.secondary">
    No orders yet
  </Typography>
) : (
  sellerOrders.map(order => (
    <Card key={order.orderId} sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="subtitle1">
          Order #{order.orderId}
        </Typography>
        <Typography variant="body2">
          Customer: {order.user}
        </Typography>

        {order.items.map(item => (
          <Typography key={item.id} sx={{ ml: 2 }}>
            • {item.title} × {item.quantity}
          </Typography>
        ))}
      </CardContent>
    </Card>
  ))
)}


      <div className="grid">
        {paginatedProducts.map((product) => (
          <Card key={product.id}>
            <CardMedia
              component="img"
              height="180"
              image={product.thumbnail}
              alt={product.title}
            />

            <CardContent>
              <Typography variant="h6">{product.title}</Typography>
              <Typography variant="body2">
                Category: {product.category}
              </Typography>
              <Typography variant="body2">
                Price: ₹{product.price}
              </Typography>
              <Typography variant="body2">
                Stock: {product.stock}
              </Typography>
            </CardContent>

       <CardActions sx={{ justifyContent: "space-between" }}>
       <Button
  size="small"
  variant="outlined"
  onClick={() =>
    navigate(`/seller-dashboard/edit/${product.id}`)
  }
>
  Edit
</Button>

  <Button
    size="small"
    variant="outlined"
    onClick={() => dispatch(increaseStock(product.id))}
  >
    + Stock
  </Button>

  <Button
    size="small"
    variant="outlined"
    onClick={() => dispatch(decreaseStock(product.id))}
    disabled={product.stock === 0}
  >
    - Stock
  </Button>

<Button
  size="small"
  color="error"
  disabled={orderedProductIds.includes(product.id)}
  onClick={() => dispatch(deleteProduct(product.id))}
>
  Delete
</Button>

</CardActions>

          </Card>
        ))}
      </div>

      <Pagination
        count={Math.ceil(searchedProducts.length / ITEMS_PER_PAGE)}
        page={page}
        onChange={(e, value) => setPage(value)}
        sx={{
          marginTop: 4,
          display: "flex",
          justifyContent: "center"
        }}
      />
    </div>
  );
}
