import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import "./ProductDetails.css";

import { addToCart } from "../../redux/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const product = useSelector(state =>
    state.products.products.find(p => p.id === Number(id))
  );

  const seller = useSelector(state =>
    state.users.registeredUsers.find(
      u => u.id === product?.sellerId
    )
  );



  if (!product || !product.isActive) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Product not found</h2>
        <Button variant="contained" onClick={() => navigate("/")}>
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="product-details">
      <Card className="details-card">
        <CardMedia
          component="img"
          height="350"
          image={product.thumbnail}
          alt={product.title}
        />

        <CardContent>
          <Typography variant="h4">{product.title}</Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Category: {product.category}
          </Typography>

          <Typography variant="h6" sx={{ mt: 2 }}>
            ₹{product.price}
          </Typography>

          <Typography sx={{ mt: 1 }} color="text.secondary">
            Seller: {seller ? seller.username : "Admin"}
          </Typography>


          <Typography sx={{ mt: 2 }}>
            {product.description}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Stock: {product.stock}
          </Typography>

          <div className="details-actions">
            <Button
              variant="contained"
              onClick={() => dispatch(addToCart(product))}
            >
              Add to Cart
            </Button>

            <Button
              variant="outlined"
              onClick={() => navigate(-1)}
            >
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
