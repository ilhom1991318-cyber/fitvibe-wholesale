import React from "react";
import HeaderTop from "./header-top";
import HeaderBody from "./header-body";
import HeaderNavigation from "./header-navigation";

const Header = () => {
  return (
    <header>
      <HeaderTop />
      <HeaderBody />
      <HeaderNavigation />
    </header>
  );
};

export default Header;
