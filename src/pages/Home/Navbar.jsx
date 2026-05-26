import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import classes from "../../styles/css/navbar.module.css";
import MenuIcon from "@mui/icons-material/Menu";
import HamburgMenu from "../Navbar/HamburgMenu";
import { navLinks } from "../../lib/constants";
import Button from "../../components/Button";
import NavList from "../Navbar/Navlist";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function handleClick() {
    setIsOpen(true);
  }

  return (
    <>
      <nav className={classes.navContainer}>
        <div>
          <Link to="/">
            <img src="./logo.jpg" alt="" className={classes.logo} />
          </Link>
        </div>

        <div className={classes.navList}>
          <ul>
            {navLinks.map((item) => (
              <NavList item={item} />
            ))}
          </ul>
        </div>

        <div className={classes.navCall}>
          <Button>Contact now</Button>
        </div>

        <div className={classes.menuIcon} onClick={handleClick}>
          <MenuIcon fontSize="large" />
        </div>
        {isOpen && <HamburgMenu onOpen={setIsOpen} />}
      </nav>
    </>
  );
}
