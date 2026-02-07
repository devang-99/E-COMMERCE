import { createSlice } from "@reduxjs/toolkit";

const savedProducts = JSON.parse(localStorage.getItem("products"));

const initialProducts = savedProducts && savedProducts.length
  ? savedProducts
  : [
     {
    id: 1,
    title: "Men's Casual T-Shirt",
    description: "Comfortable cotton t-shirt for daily wear.",
    category: "fashion",
    price: 499,
    stock: 1,
    isActive: true,
    thumbnail: "https://www.cotstyle.com/cdn/shop/files/RN01_386117_S_Orange_2.jpg?v=1685428833"
  },
  {
    id: 2,
    title: "Women's Denim Jacket",
    description: "Stylish denim jacket perfect for all seasons.",
    category: "fashion",
    price: 1999,
    stock: 1,
    isActive: true,
    thumbnail: "https://rukminim2.flixcart.com/image/480/640/xif0q/jacket/y/1/n/l-no-rds-dn-w-145-blue-roadster-original-imah8s7kaqrzhbm7.jpeg?q=90"
  },
  {
    id: 3,
    title: "Running Sneakers",
    description: "Lightweight sneakers designed for comfort and speed.",
    category: "fashion",
    price: 2999,
    stock: 1,
    isActive: true,
    thumbnail: "https://www.skechers.in/on/demandware.static/-/Sites-skechers_india/default/dw93177f21/images/large/198739977561-5.jpg"
  },
  {
    id: 4,
    title: "Leather Handbag",
    description: "Premium leather handbag with spacious compartments.",
    category: "fashion",
    price: 3499,
    stock: 1,
    isActive: true,
    thumbnail: "https://www.soosi.co.in/cdn/shop/products/WhatsAppImage2021-09-29at14.51.04_2048x.jpg?v=1633017506"
  },
  {
    id: 5,
    title: "Men's Formal Shirt",
    description: "Slim-fit formal shirt suitable for office wear.",
    category: "fashion",
    price: 1299,
    stock: 1,
    isActive: true,
    thumbnail: "https://thefoomer.in/cdn/shop/products/jpeg-optimizer_PATP5270.jpg?v=1680164001"
  },
  {
    id: 6,
    title: "Women's Summer Dress",
    description: "Floral summer dress with breathable fabric.",
    category: "fashion",
    price: 1799,
    stock: 1,
    isActive: true,
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN_Udr9UJLpOyIPXQVr3bBRfvl9hGIUEl2Gg&s"
  },

  {
    id: 7,
    title: "Smartphone X12",
    description: "Latest smartphone with high-resolution camera.",
    category: "electronics",
    price: 69999,
    stock: 1,
    isActive: true,
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTze6ySZGjAG9zttYkSB_uvNkL5gh_3ILKgFQ&s"
  },
  {
    id: 8,
    title: "Wireless Headphones",
    description: "Noise-cancelling over-ear headphones.",
    category: "electronics",
    price: 8999,
    stock: 1,
    isActive: true,
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTze6ySZGjAG9zttYkSB_uvNkL5gh_3ILKgFQ&s"
  },
  {
    id: 9,
    title: "Laptop Pro 15",
    description: "High-performance laptop for professionals.",
    category: "electronics",
    price: 119999,
    stock: 1,
    isActive: true,
    thumbnail: "https://m.media-amazon.com/images/I/71yKxEaoVqL.jpg"
  },
  {
    id: 10,
    title: "Smart Watch",
    description: "Fitness tracking smartwatch with heart-rate monitor.",
    category: "electronics",
    price: 14999,
    stock: 1,
    isActive: true,
    thumbnail: "https://www.leafstudios.in/cdn/shop/files/1_1099cd20-7237-4bdf-a180-b7126de5ef3d_800x.png?v=1722230645"
  },
  {
    id: 11,
    title: "Bluetooth Speaker",
    description: "Portable speaker with deep bass sound.",
    category: "electronics",
    price: 4999,
    stock: 1,
    isActive: true,
    thumbnail: "https://avstore.in/cdn/shop/files/1.AVStore-JBL-PartyBox-Encore-Essential-Portable-Bluetooth-Speaker-With-Light-Display-Front-Angled-View-Hero.jpg?v=1682414405"
  },
  {
    id: 12,
    title: "Gaming Mouse",
    description: "Ergonomic mouse with customizable DPI.",
    category: "electronics",
    price: 2499,
    stock: 1,
    isActive: true,
    thumbnail: "https://m.media-amazon.com/images/I/71vm32j2InL._AC_UF1000,1000_QL80_.jpg"
  },

  {
    id: 13,
    title: "Organic Apples",
    description: "Fresh organic apples directly from farms.",
    category: "grocery",
    price: 199,
    stock: 1,
    isActive: true,
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9wsG-68QfkOkIR7Ysa_CFmpjBx1LbksAx1g&s"
  },
  {
    id: 14,
    title: "Whole Wheat Bread",
    description: "Healthy whole wheat bread baked fresh.",
    category: "grocery",
    price: 59,
    stock: 1,
    isActive: true,
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9wsG-68QfkOkIR7Ysa_CFmpjBx1LbksAx1g&s"
  },
  {
    id: 15,
    title: "Olive Oil",
    description: "Extra virgin olive oil for healthy cooking.",
    category: "grocery",
    price: 799,
    stock: 1,
    isActive: true,
    thumbnail: "https://www.tatasimplybetter.com/cdn/shop/files/DSC09606_2048x2048.jpg?v=1734608321"
  },
  {
    id: 16,
    title: "Basmati Rice",
    description: "Premium long-grain basmati rice.",
    category: "grocery",
    price: 999,
    stock: 1,
    isActive: true,
    thumbnail: "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/07/basmati-rice-recipe.jpg"
  },
  {
    id: 17,
    title: "Almonds Pack",
    description: "High-quality almonds rich in nutrients.",
    category: "grocery",
    price: 899,
    stock: 1,
    isActive: true,
    thumbnail: "https://media.avarya.in/product/content/27553-american-almonds-1a-american-badam-03.webp"
  },
  {
    id: 18,
    title: "Organic Honey",
    description: "Pure organic honey with natural sweetness.",
    category: "grocery",
    price: 499,
    stock: 1,
    isActive: true,
    thumbnail: "https://media.avarya.in/product/content/27553-american-almonds-1a-american-badam-03.webp"
  },

  {
    id: 19,
    title: "Sofa Cushion Set",
    description: "Soft cushions to enhance your living room.",
    category: "home",
    price: 1499,
    stock: 1,
    isActive: true,
    thumbnail: "https://media.avarya.in/product/content/27553-american-almonds-1a-american-badam-03.webp"
  },
  {
    id: 20,
    title: "LED Table Lamp",
    description: "Energy-efficient lamp with modern design.",
    category: "home",
    price: 1299,
    stock: 1,
    isActive: true,
    thumbnail: "https://media.avarya.in/product/content/27553-american-almonds-1a-american-badam-03.webp"
  }
    ];


const productSlice = createSlice({
  name: "products",
  initialState : {
  products: initialProducts
 
},
  reducers: {
  addProduct: (state, action) => {
    state.products.push({
      id: Date.now(),
      isActive: true,
      ...action.payload
    });

    localStorage.setItem(
      "products",
      JSON.stringify(state.products)
    );
  },

  updateProduct: (state, action) => {
    const { id, updates } = action.payload;
    const product = state.products.find(p => p.id === id);

    if (product) {
      Object.assign(product, updates);
      localStorage.setItem(
        "products",
        JSON.stringify(state.products)
      );
    }
  },

  deleteProduct: (state, action) => {
    const productId = action.payload;

    // 🔐 CHECK IF PRODUCT IS ORDERED
    const users =
      JSON.parse(localStorage.getItem("registeredUsers")) || [];

    const isOrdered = users.some(user =>
      user.orders?.some(order =>
        order.items.some(item => item.id === productId)
      )
    );

    // ❌ BLOCK DELETION IF ORDERED
    if (isOrdered) return;

    const product = state.products.find(
      p => p.id === productId
    );

    if (product) {
      product.isActive = false;
      localStorage.setItem(
        "products",
        JSON.stringify(state.products)
      );
    }
  },

  increaseStock: (state, action) => {
    const product = state.products.find(
      p => p.id === action.payload
    );

    if (product) {
      product.stock += 1;
      localStorage.setItem(
        "products",
        JSON.stringify(state.products)
      );
    }
  },

  decreaseStock: (state, action) => {
    const product = state.products.find(
      p => p.id === action.payload
    );

    if (product && product.stock > 0) {
      product.stock -= 1;
      localStorage.setItem(
        "products",
        JSON.stringify(state.products)
      );
    }
  }
}});
export const {addProduct,decreaseStock,increaseStock,deleteProduct, updateProduct,} = productSlice.actions;
export default productSlice.reducer;
