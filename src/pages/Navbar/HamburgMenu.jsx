import React, { useState } from "react";
import classes from "../../styles/css/home.module.css";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import { navLinks } from "../../lib/constants";

export default function HamburgMenu({ onOpen }) {
  const navigate = useNavigate();
  // State to track which dropdown is open
  const [openDropdown, setOpenDropdown] = useState(null);

  function handleClose(e) {
    e.preventDefault();
    onOpen(false);
  }

  function handleLinkClick(e, path) {
    e.preventDefault();
    onOpen(false);
    navigate(`/${path}`); // Added '/' to ensure absolute routing
  }

  function toggleDropdown(e, name) {
    e.preventDefault();
    e.stopPropagation();
    // Toggle the clicked menu, close if it's already open
    setOpenDropdown(openDropdown === name ? null : name);
  }

  return (
    <motion.section
      className={classes.hamburgContainer}
      variants={menuVars}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className={classes.hamburgTitle}>
        <h3>Menus</h3>
        <span onClick={handleClose} style={{ cursor: "pointer" }}>
          <CloseOutlinedIcon fontSize="large" />
        </span>
      </div>

      <motion.ul
        className={classes.hamburgLinksContainer}
        variants={containerVars}
        initial="initial"
        animate="animate"
        style={{ listStyle: "none", padding: 0 }}
      >
        {navLinks.map((link, index) => (
          <motion.li
            key={index}
            className={classes.hamburgLinks}
            variants={navVars}
            style={{ display: "flex", flexDirection: "column" }}
          >
            {/* Condition: If the link has children (sub-menu) */}
            {link.children ? (
              <div style={{ width: "100%" }}>
                {/* Clickable Header that toggles the dropdown */}
                <div
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
                  onClick={(e) => toggleDropdown(e, link.name)}
                >
                  <span>{link.name}</span>
                  {openDropdown === link.name ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                </div>

                {/* The smoothly animating Dropdown List */}
                <AnimatePresence>
                  {openDropdown === link.name && (
                    <motion.ul
                      variants={dropdownVars}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      style={{ 
                        overflow: "hidden", 
                        paddingLeft: "1.2rem", 
                        marginTop: "10px", 
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "15px"
                      }}
                    >
                      {link.children.map((child, childIndex) => (
                        <li
                          key={childIndex}
                          onClick={(e) => handleLinkClick(e, child.path)} 
                          style={{ cursor: "pointer", fontSize: "0.85em", opacity: 0.8 }}
                        >
                          {child.name}
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              /* Condition: Normal link without children */
              <span
                onClick={(e) => handleLinkClick(e, link.path)}
                style={{ cursor: "pointer", display: "block", width: "100%" }}
              >
                {link.name}
              </span>
            )}
          </motion.li>
        ))}
      </motion.ul>
    </motion.section>
  );
}

// --- FRAMER MOTION VARIANTS ---

const menuVars = {
  initial: { scaleY: 0 },
  animate: {
    scaleY: 1,
    transition: { duration: 0.5, ease: [0, 0.19, 0.48, 1] },
  },
  exit: {
    scaleY: 0,
    transition: { duration: 0.4, ease: [0, 1, 0.35, 1] },
  },
};

const navVars = {
  initial: { y: "30vh", opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7 },
  },
};

const containerVars = {
  initial: {
    opacity: 0,
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
  animate: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.3, staggerDirection: 1 },
  },
};

// NEW: Animation for the nested accordion dropdown
const dropdownVars = {
  initial: { height: 0, opacity: 0 },
  animate: { 
    height: "auto", 
    opacity: 1, 
    transition: { duration: 0.3, ease: "easeOut" } 
  },
  exit: { 
    height: 0, 
    opacity: 0, 
    transition: { duration: 0.2, ease: "easeIn" } 
  },
};