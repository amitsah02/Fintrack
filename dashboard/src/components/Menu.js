import React, { useState } from "react";
import { Link } from "react-router-dom";
import ProfileMenu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useAuth } from "../data/hooks/useAuth";

const Menu = () => {
  const { user, logout } = useAuth();
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [profileAnchor, setProfileAnchor] = useState(null);
  const isProfileOpen = Boolean(profileAnchor);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const handleSignOut = () => {
    setProfileAnchor(null);
    logout();
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" style={{ width: "50px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleMenuClick(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => handleMenuClick(1)}
            >
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => handleMenuClick(2)}
            >
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => handleMenuClick(3)}
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="funds"
              onClick={() => handleMenuClick(4)}
            >
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
              onClick={() => handleMenuClick(6)}
            >
              <p className={selectedMenu === 6 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <hr />

        <button
          type="button"
          className="profile"
          id="profile-button"
          disabled={!user}
          aria-haspopup="menu"
          aria-expanded={isProfileOpen}
          aria-controls={isProfileOpen ? "profile-menu" : undefined}
          onClick={(event) => setProfileAnchor(event.currentTarget)}
        >
          <span className="avatar" aria-hidden="true">
            {user?.name?.[0]?.toUpperCase() || "U"}
          </span>
          <span className="username">{user?.name || "Guest"}</span>
        </button>
        <ProfileMenu
          anchorEl={profileAnchor}
          open={isProfileOpen}
          onClose={() => setProfileAnchor(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          MenuListProps={{ id: "profile-menu", "aria-labelledby": "profile-button" }}
        >
          <MenuItem onClick={handleSignOut}>Sign out</MenuItem>
        </ProfileMenu>
      </div>
    </div>
  );
};

export default Menu;
