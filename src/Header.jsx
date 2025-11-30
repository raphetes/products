import React from "react";
import { NavLink, Routes, Route } from "react-router-dom";
import styles from "./Header.module.css";

const Header = () => {
  return (
    <nav className={styles.nav}>
      <NavLink className={styles.navLink} to="">
        Produtos
      </NavLink>
      <NavLink className={styles.navLink} to="contato">
        Contato
      </NavLink>
    </nav>
  );
};

export default Header;
