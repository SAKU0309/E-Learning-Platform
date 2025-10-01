import React from "react";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <div className="header-logo">E-Learn</div>
      <div className="header-user">
        <img src="https://i.pravatar.cc/40" alt="User" />
        <span>Maya</span>
      </div>
    </div>
  );
};

export default Header;
