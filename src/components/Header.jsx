import React, { useState } from "react";
import "./styles/Header.scss";
import { Close, MenuBookOutlined } from "@mui/icons-material";

const Header = () => {
  const [active, setActive] = useState(false);

  const toggleMenu = () => setActive(!active);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActive(false); // close menu on click
    }
  };

  return (
    <header className="header">
      <div className="header_logo">
        <h1>Sabu Bhuju</h1>
      </div>

      <nav className={active ? "nav active" : "nav"}>
        <ul>
          <div className="closed">
            <Close className="close" onClick={toggleMenu} />
          </div>
          <li onClick={() => scrollToSection("main")}>Home</li>
          <li onClick={() => scrollToSection("section")}>About</li>
          <li onClick={() => scrollToSection("main")}>Portfolio</li>
          <li onClick={() => scrollToSection("section")}>Blog</li>
          <li onClick={() => scrollToSection("contact")}>Contact</li>
        </ul>
      </nav>

      <div className="changer">
        <MenuBookOutlined className="menu" onClick={toggleMenu} />
      </div>
    </header>
  );
};

export default Header;
