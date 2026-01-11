import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../../../redux/productSlice";
import { selectCurrentUser } from "../../../redux/selectors/userSelectors";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();



  const currentUser = useSelector(selectCurrentUser);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    stock: "",
    thumbnail: ""
  });


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, thumbnail: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!form.thumbnail) {
      alert("Please upload product image");
      return;
    }

    dispatch(
      addProduct({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        sellerId: currentUser.id
      })
    );

    navigate("/seller-dashboard");
  };




  if (!currentUser || currentUser.role !== "Seller") {
    return <h3>Unauthorized</h3>;
  }



  return (
    <div style={{ maxWidth: 400 }}>
      <h2>Add Product</h2>

      <TextField
        name="title"
        label="Title"
        fullWidth
        value={form.title}
        onChange={handleChange}
      />

      <TextField
        name="description"
        label="Description"
        fullWidth
        value={form.description}
        onChange={handleChange}
      />

      <TextField
        name="category"
        label="Category"
        fullWidth
        value={form.category}
        onChange={handleChange}
      />

      <TextField
        name="price"
        label="Price"
        type="number"
        fullWidth
        value={form.price}
        onChange={handleChange}
      />

      <TextField
        name="stock"
        label="Stock"
        type="number"
        fullWidth
        value={form.stock}
        onChange={handleChange}
      />

      <input type="file" accept="image/*" onChange={handleImage} />

      <Button variant="contained" sx={{ mt: 2 }} onClick={handleSubmit}>
        Add Product
      </Button>
    </div>
  );
}
