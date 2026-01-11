import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import debounce from "lodash/debounce";
import TextField from "@mui/material/TextField";
import Pagination from "@mui/material/Pagination";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Badge from "@mui/material/Badge";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import "./UserDashboard.css";

import { selectActiveProducts } from "../../../redux/selectors/productSelectors";
import { addToCart } from "../../../redux/cartSlice";

export default function UserDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const products = useSelector(selectActiveProducts);
  const cartCount = useSelector(state =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [page, setPage] = useState(1);

  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    setFilteredProducts(products);
    setPage(1);
  }, [products]);

  const debouncedSearch = useMemo(
    () =>
      debounce((value, products) => {
        const result = products.filter(product =>
          product.title.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredProducts(result);
        setPage(1);
      }, 500),
    []
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setSearch(value);

    if (!value.trim()) {
      debouncedSearch.cancel();
      setFilteredProducts(products);
      setPage(1);
      return;
    }

    debouncedSearch(value, products);
  };

  useEffect(() => {
    return () => debouncedSearch.cancel();
  }, [debouncedSearch]);

  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <TextField
          label="Search products"
          value={search}
          onChange={handleChange}
          fullWidth
        // sx={{ marginBottom: 3 , marginTop:3}}
        />
        <Badge badgeContent={cartCount} color="primary">
          <ShoppingCartIcon
            fontSize="large"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/cart")}
          />
        </Badge>

        <Button
          variant="outlined"
          onClick={() => navigate("/my-orders")}
        >
          My Orders
        </Button>

      </div>



      <div className="grid">
        {paginatedProducts.map(product => (
          <Card key={product.id}>
            <CardMedia
              component="img"
              height="180"
              image={product.thumbnail}
              alt={product.title}
            />



            <CardContent>
              <Typography variant="h6">{product.title}</Typography>
              <Typography variant="body2" color="text.secondary">
                {product.category}
              </Typography>
              <Typography variant="body2">₹{product.price}</Typography>
            </CardContent>


            <CardActions sx={{ justifyContent: "space-between" }}>
              <Button
                size="small"
                variant="outlined"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                View Details
              </Button>

              <Button
                size="small"
                variant="contained"
                onClick={() => dispatch(addToCart(product))}
              >
                Add to Cart
              </Button>
            </CardActions>
          </Card>
        ))}
      </div>

      <Pagination
        count={Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE))}
        page={page}
        onChange={(e, value) => setPage(value)}
        sx={{ mt: 4, display: "flex", justifyContent: "center" }}
      />
    </div>
  );
}
