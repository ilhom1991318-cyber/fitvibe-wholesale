import React from "react";
import HeaderBody from "./header-body";
import HeaderNavigation from "./header-navigation";

const Header = () => {
    return (
        <header className="sticky top-0 w-full z-100">
            <HeaderBody/>
            <HeaderNavigation/>
        </header>
    );
};

export default Header;
