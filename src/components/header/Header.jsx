import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import "./Header.css";
import { logoutUser } from "../../redux/registerSlice";

export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentUser = useSelector(state => state.users.currentUser);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <header className="app-header">
      <h2 className="logo" onClick={() => navigate("/")}>
        MyShop
      </h2>

      <div className="header-right">
        {currentUser ? (
          <>
            <span className="username" style={{fontSize:"20px"}}>
              👤 {currentUser.username}
            </span>

          <Button
  variant="outlined"
  size="small"
  color="inherit"
  onClick={handleLogout}
  sx={{
    borderColor: "white",
    color: "white"
  }}
>
  Logout
</Button>
          </>
        ) : (
          <Button
            variant="contained"
            size="small"
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
        )}
      </div>
    </header>
  );
}
