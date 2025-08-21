import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Header.module.scss';

type Props = {
  setIsMenuOpened?: (isMenuOpened: boolean) => void;
};

const setClassName = ({ isActive }: { isActive: boolean }) =>
  isActive ? `${styles.nav__item} ${styles['nav__item--active']}` : styles.nav__item;

export const Navbar: React.FC<Props> = ({ setIsMenuOpened }) => {
  return (
    <nav className={styles.nav}>
      {/*eslint-disable-next-line */}
      <NavLink to="/" className={setClassName} onClick={() => setIsMenuOpened?.(false)}>
        Home
      </NavLink>
      {/*eslint-disable-next-line */}
      <NavLink to="/phones" className={setClassName} onClick={() => setIsMenuOpened?.(false)}>
        Phones
      </NavLink>
      {/*eslint-disable-next-line */}
      <NavLink to="/tablets" className={setClassName} onClick={() => setIsMenuOpened?.(false)}>
        Tablets
      </NavLink>
      {/*eslint-disable-next-line */}
      <NavLink to="/accessories" className={setClassName} onClick={() => setIsMenuOpened?.(false)}>
        Accessories
      </NavLink>
    </nav>
  );
};
