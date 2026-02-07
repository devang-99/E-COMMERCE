import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateProduct } from "../../../redux/productSlice";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

export default function SellerEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const currentUser = useSelector(state => state.users.currentUser);
  const product = useSelector(state =>
    state.products.products.find(p => p.id === Number(id))
  );

  if (!product || product.sellerId !== currentUser.id) {
    return <h3>Unauthorized</h3>;
  }

  const handleSubmit = () => {
    dispatch(
      updateProduct({
        id: product.id,
        updates: {
          title: product.title,
          price: product.price,
          stock: product.stock
        }
      })
    );
    navigate("/seller-dashboard");
  };

  return (
    <div style={{ maxWidth: 400 }}>
      <h2>Edit Product</h2>

      <TextField
        label="Title"
        fullWidth
        value={product.title}
      />

      <TextField
        label="Price"
        type="number"
        fullWidth
        value={product.price}
      />

      <TextField
        label="Stock"
        type="number"
        fullWidth
        value={product.stock}
      />

      <Button sx={{ mt: 2 }} variant="contained" onClick={handleSubmit}>
        Save Changes
      </Button>
    </div>
  );
}
