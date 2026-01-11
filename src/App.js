import './App.css';
import Header from "./components/header/Header";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './pages/login/Login';
import Register from './pages/register/Register';
import UserDashboard from './pages/home/user/UserDashboard';
import SellerDashboard from './pages/home/seller/SellerDashboard';
import ProductDetails from './components/productDetails/ProductDetails';
import Cart from './components/cart/Cart';
import AdminDashboard from './pages/admin/AdminDashboard';
import AddProduct from './pages/home/seller/AddProduct';

function App() {
  return (
    <>
      <BrowserRouter>
      <Header /> 
      <Routes>
        <Route path='/' element={<UserDashboard/>}/>
        <Route path='/user-dashboard' element={<UserDashboard/>}/>
        <Route path='/seller-dashboard' element={<SellerDashboard/>}/>
        <Route path='/seller-dashboard/add-product' element={<AddProduct/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
