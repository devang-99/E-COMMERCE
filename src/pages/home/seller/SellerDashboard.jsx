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
import { increaseStock,decreaseStock } from "../../../redux/productSlice";


export default function SellerDashboard() {
  const dispatch = useDispatch();

  const currentUser = useSelector(selectCurrentUser);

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
