import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "./context/useAuth";
import { logout } from "./firebase/auth";

export default function App() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div>
      <nav className="navbar">
        <div>
          <Link to="/">🏠 Home</Link>
        </div>
        <div>
          {user ? (
            <>
              <Link to="/shop">Shop</Link>
              <Link to="/products">Products</Link>
              <Link to="/cart">Cart</Link>
              <Link to="/orders">Orders</Link>
              <Link to="/profile">Profile</Link>
              <Link to="/seed">Seed</Link> 
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </nav>

      <div className="container">
        <Outlet />
      </div>
    </div>
  );
}
