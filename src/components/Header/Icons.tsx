import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Header.module.scss';
import heart from '../../images/icons/heart.png';
import cart from '../../images/icons/cart.png';
import { useData } from '../../context/DataContext';

export const Icons: React.FC = () => {
  const { productsInFavs, productsInCart } = useData();

  return (
    <div className={styles.icons}>
      <NavLink
        to="/favorites"
        className={({ isActive }) =>
          isActive ? `${styles.icons__icon} ${styles['icons__icon--active']}` : styles.icons__icon
        }
      >
        <img src={heart} alt="favorites" />
        {productsInFavs.length > 0 && (
          <span className={styles.icons__badge}>{productsInFavs.length}</span>
        )}
      </NavLink>

      <NavLink
        to="/cart"
        className={({ isActive }) =>
          isActive ? `${styles.icons__icon} ${styles['icons__icon--active']}` : styles.icons__icon
        }
      >
        <img src={cart} alt="cart" />
        {productsInCart.length > 0 && (
          <span className={styles.icons__badge}>{productsInCart.length}</span>
        )}
      </NavLink>
    </div>
  );
};
