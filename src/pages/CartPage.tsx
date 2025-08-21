import React, { useEffect, useState } from 'react';
import styles from './modules/CartPage.module.scss';
import { useData } from '../context/DataContext';
import closeIcon from '../images/icons/CloseGray.png';
import minusIcon from '../images/icons/Minus.png';
import plusIcon from '../images/icons/Plus.png';
import arrowBack from '../images/icons/arrowRight.png';
import clsx from 'clsx';
import { Product } from '../types/Product';
import { useNavigate } from 'react-router-dom';

export const CartPage: React.FC = () => {
  //eslint-disable-next-line
  const { productsInCart, setProductsInCart, countMassive, setCountMassive } = useData();

  const [totalPrice, setTotalPrice] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    //eslint-disable-next-line
    const total = countMassive.reduce((acc, product) => acc + product.price * product.count, 0);

    setTotalPrice(total);
  }, [countMassive]);

  const deleteProduct = (productToDelete: Product) => {
    //eslint-disable-next-line
    const updatedCart = productsInCart.filter(product => product.name !== productToDelete.name);

    setProductsInCart(updatedCart);
  };

  const getCount = (productName: string) => {
    return countMassive.find(item => item.name === productName)?.count || 1;
  };

  const handleChangeCount = (param: 'inc' | 'dec', productName: string) => {
    const updated = countMassive.map(item => {
      if (item.name === productName) {
        //eslint-disable-next-line
        const newCount = param === 'inc' ? item.count + 1 : Math.max(1, item.count - 1);

        return { ...item, count: newCount };
      }

      return item;
    });

    setCountMassive(updated);
  };

  return (
    <div className={styles.cart}>
      <div
        className={styles.cart__back}
        onClick={() => {
          navigate(-1);
        }}
      >
        <img src={arrowBack} alt="arrowBack" />
        <p>Back</p>
      </div>

      <div className={styles.cartWrapper}>
        <h1 className={styles.cart__title}>Cart</h1>
        {productsInCart.map(product => (
          <div key={product.id} className={styles.cart__product}>
            <img
              src={closeIcon}
              alt="Remove product"
              className={styles.cart__icon}
              onClick={() => deleteProduct(product)}
            />

            <img src={`./${product.image}`} alt={product.name} className={styles.cart__img} />

            <h4 className={styles.cart__productTitle}>{product.name}</h4>

            <div className={styles.cart__countSection}>
              <img
                src={minusIcon}
                alt="Decrease count"
                className={clsx(styles.cart__icon, styles.cart__minus)}
                onClick={() => handleChangeCount('dec', product.name)}
              />

              <p className={styles.cart__count}>{getCount(product.name)}</p>

              <img
                src={plusIcon}
                alt="Increase count"
                className={clsx(styles.cart__icon, styles.cart__plus)}
                onClick={() => handleChangeCount('inc', product.name)}
              />
            </div>
            <p className={styles.cart__price}>${product.price}</p>
          </div>
        ))}
        <div className={styles.cart__totalSection}>
          <h3 className={styles.cart__totalPrice}>${totalPrice}</h3>
          {/*eslint-disable-next-line */}
          <p className={styles.cart__postPrice}>Total for {productsInCart.length} items</p>
          <div className={styles.cart__line}></div>
          {/*eslint-disable-next-line */}
          <button onClick={e => e.preventDefault()} className={styles.cart__button}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};
