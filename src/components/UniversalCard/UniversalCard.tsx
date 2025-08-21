import React from 'react';
import style from './UniversalCard.module.scss';
import { Product } from '../../types/Product';
import clsx from 'clsx';
import { useData } from '../../context/DataContext';
import heart from '../../images/icons/heart.png';
import heartFilled from '../../images/icons/heartFilled.png';
import { useLocation, useNavigate } from 'react-router-dom';

type Props = {
  product: Product;
};

const UniversalCard: React.FC<Props> = ({ product }) => {
  //eslint-disable-next-line
  const { productsInFavs, productsInCart, setProductsInFavs, setProductsInCart } = useData();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isInFav = () => {
    return productsInFavs.some(favProduct => {
      return favProduct.id === product.id;
    });
  };

  const isInCart = () => {
    return productsInCart.some(cartProduct => {
      return cartProduct.id === product.id;
    });
  };

  const handleCartClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();

    let newCart: Product[];

    if (isInCart()) {
      //eslint-disable-next-line
      newCart = productsInCart.filter(newCartItem => newCartItem.id !== product.id);
    } else {
      newCart = [...productsInCart, product];
    }

    setProductsInCart(newCart);
    localStorage.setItem('carts', JSON.stringify(newCart));
  };

  const handleFavClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();

    let newFav: Product[];

    if (isInFav()) {
      //eslint-disable-next-line
      newFav = productsInFavs.filter(newFavItem => newFavItem.id !== product.id);
    } else {
      newFav = [...productsInFavs, product];
    }

    setProductsInFavs(newFav);
    localStorage.setItem('favs', JSON.stringify(newFav));
  };

  const handleOpenProductDetails = (productId: string) => {
    navigate(`${pathname}/${productId}`);
  };

  return (
    <div className={style.card}>
      <img
        src={`./${product.image}`}
        alt={product.name}
        className={style.card__img}
        onClick={() => {
          handleOpenProductDetails(product.name);
        }}
      />
      <p
        className={style.card__title}
        onClick={() => {
          handleOpenProductDetails(product.name);
        }}
      >
        {product.name}
      </p>
      <span className={style.card__prices}>
        <p className={style.card__price}>${product.fullPrice}</p>
        {/* eslint-disable-next-line */}
        <p className={clsx(style.card__price, style['card__price--lined'])}>${product.price}</p>
      </span>
      <div className={style.card__line}></div>
      <div className={style.card__info}>
        <p className={style.card__infoTitle}>Screen</p>
        <p className={style.card__infoContent}>{product.screen}</p>
      </div>
      <div className={style.card__info}>
        <p className={style.card__infoTitle}>Capacity</p>
        <p className={style.card__infoContent}>{product.capacity}</p>
      </div>
      <div className={style.card__info}>
        <p className={style.card__infoTitle}>RAM</p>
        <p className={style.card__infoContent}>{product.ram}</p>
      </div>
      <div className={style.card__buttons}>
        <button
          className={
            isInCart()
              ? `${style.card__buttonAdd} ${style['card__buttonAdd--reverse']}`
              : style.card__buttonAdd
          }
          onClick={e => handleCartClick(e)}
        >
          {isInCart() ? 'Added to cart' : 'Add to cart'}
        </button>
        {/*eslint-disable-next-line */}
        <button className={style.card__buttonFav} onClick={e => handleFavClick(e)}>
          <img src={isInFav() ? heartFilled : heart} alt="favButtonImg" />
        </button>
      </div>
    </div>
  );
};

export default UniversalCard;
