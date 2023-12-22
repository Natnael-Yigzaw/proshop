import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Badge,
  Container,
  Button,
  Menu,
  MenuItem,
  Grid,
  Tooltip,
} from "@mui/material";
import { ShoppingCart, AccountCircle } from "@mui/icons-material";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import { Link, useNavigate } from "react-router-dom";
import SearchBox from "../components/SearchBox";
import logo from "../assets/styles/logo.png";
import { useSelector, useDispatch } from "react-redux";
import { useLogoutMutation } from "../slices/usersApiSlice";
import { logout } from "../slices/authSlice";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems } = useSelector((state) => state.cart);
  const { userInfo } = useSelector((state) => state.auth);

  const [logoutApiCall] = useLogoutMutation();
  const [anchorEl, setAnchorEl] = useState(null);
  const [adminMenuAnchorEl, setAdminMenuAnchorEl] = useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleAdminMenu = (event) => {
    setAdminMenuAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setAdminMenuAnchorEl(null);
  };

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate("/login");
      handleClose();
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const renderUserMenu = () => (
    <>
      <Tooltip title={userInfo.name}>
        <IconButton
          onClick={handleMenu}
          sx={{ backgroundColor: "#E0E0E0", margin: "0 15px" }}
          aria-haspopup="true"
          aria-controls="menu-appbar"
        >
          <AccountCircle />
        </IconButton>
      </Tooltip>
      <Menu
        id="menu-appbar"
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        keepMounted
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <MenuItem onClick={handleClose}>
          <Link to="/profile" style={{ textDecoration: "none" }}>
            Profile
          </Link>
        </MenuItem>
        <MenuItem onClick={logoutHandler}>Logout</MenuItem>
      </Menu>
    </>
  );

  const renderAdminMenu = () => (
    <>
      <Tooltip title="Admin">
        <IconButton
          onClick={handleAdminMenu}
          sx={{ backgroundColor: "#E0E0E0" }}
        >
          <AdminPanelSettingsIcon />
        </IconButton>
      </Tooltip>
      <Menu
        id="admin-menu"
        anchorEl={adminMenuAnchorEl}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        keepMounted
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        open={Boolean(adminMenuAnchorEl)}
        onClose={handleClose}
      >
        <MenuItem onClick={handleClose}>
          <Link to="/admin/productlist" style={{ textDecoration: "none" }}>
            Products
          </Link>
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <Link to="/admin/orderlist" style={{ textDecoration: "none" }}>
            Orders
          </Link>
        </MenuItem>
        <MenuItem onClick={handleClose}>
          <Link to="/admin/userlist" style={{ textDecoration: "none" }}>
            Users
          </Link>
        </MenuItem>
      </Menu>
    </>
  );

  return (
    <AppBar position="sticky" sx={{ backgroundColor: "#FAFAFA" }}>
      <Container>
        <Toolbar>
          <Grid container alignItems="center">
            <Grid item>
              <Link to="/" style={{ textDecoration: "none" }}>
                <img src={logo} alt="ProShop" style={{ height: "80px" }} />
              </Link>
            </Grid>

            <Grid item style={{ flexGrow: 1 }}>
              <SearchBox />
            </Grid>

            <Grid item>
              <Tooltip title="Shopping Cart" arrow>
                <IconButton
                  component={Link}
                  to="/cart"
                  sx={{ backgroundColor: "#E0E0E0", margin: "0 5px" }}
                >
                  <Badge badgeContent={cartItems.length} color="error">
                    <ShoppingCart />
                  </Badge>
                </IconButton>
              </Tooltip>

              {userInfo ? (
                renderUserMenu()
              ) : (
                <Button
                  variant="contained"
                  component={Link}
                  to="/login"
                  sx={{ backgroundColor: "#37474F", margin: "0 15px" }}
                >
                  Sign In
                </Button>
              )}

              {userInfo && userInfo.isAdmin && renderAdminMenu()}
            </Grid>
          </Grid>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
