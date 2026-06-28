import React from "react";
import styles from "./Header.module.css";
import logo from "../../assets/foodpanda_logo.svg";
import { color, motion } from "framer-motion";
import { HiOutlineSearch } from "react-icons/hi";
const Header = () => {
  const lists = [
    "Home",
    "About",
    "Newsroom",
    "Partners",
    "panda adds",
    "Contact",
    "Careers",
  ];

  return (
    <motion.header
      className={styles.header}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, type: "spring", stiffness: 120 }}
    >
      <nav className={styles.nav}>
        <section className={styles.logo}>
          <img src={logo} alt="logo" />
        </section>
        <section className={styles.section2}>
          <div>
            {lists.map((list, idx) => (
              <motion.a
              key={idx}
                className={styles.list}
                href="#"
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay:idx*0.1}}
                whileHover={{ color: "#ff2b85" }}
              >
                {list}
              </motion.a>
            ))}
            <motion.button
              className={styles.chooseLocationBtn}
              whileHover={{ backgroundColor: "#c7477cff" }}
              whileTap={{ scale: 0.95 }}
            >
              Choose location
            </motion.button>
          </div>
          <div>
            <HiOutlineSearch size={25} className={styles.icon} />
          </div>
        </section>
      </nav>
    </motion.header>
  );
};

export default Header;
