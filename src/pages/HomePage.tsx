import React, { useEffect, useMemo, useState } from 'react';
import styles from './modules/HomePage.module.scss';
import arrowLeft from '../images/icons/arrowRight.png';
import { useData } from '../context/DataContext';
import UniversalCard from '../components/UniversalCard';
import { Product } from '../types/Product';

export const HomePage: React.FC = () => {
  const { products } = useData();

  const categories = [
    {
      name: 'Mobile phones',
      //eslint-disable-next-line
      productLength: products.filter(product => product.category === 'phones').length,
      img: './img/category-phones.webp',
    },
    {
      name: 'Tablets',
      //eslint-disable-next-line
      productLength: products.filter(product => product.category === 'tablets').length,
      img: './img/category-phones.webp',
    },
    {
      name: 'Accessories',
      //eslint-disable-next-line
      productLength: products.filter(product => product.category === 'accessories').length,
      img: './img/category-phones.webp',
    },
  ];

  const newModelsProducts = useMemo(() => {
    const sorted: Product[] = [...products];

    sorted.sort((a, b) => a.year - b.year);

    return sorted.splice(1, 12);
  }, [products]);

  const hotPricesProducts = useMemo(() => {
    //eslint-disable-next-line
    const sorted: Product[] = [...products.filter(product => product.category === 'phones')];
    //eslint-disable-next-line
    sorted.filter(currProduct => currProduct.price > 600).sort((a, b) => a.price - b.price);

    return sorted.splice(1, 12);
  }, [products]);

  return (
    <div className={styles.home}>
      <h1 className={styles.home__title}>Welcome to Nice Gadgets store!</h1>
      <div className={styles.home__banner}>
        <img
          src={arrowLeft}
          alt="arrowLeft"
          className={styles.home__icon}
          style={{ transform: 'rotate(180deg)' }}
        />
        <img src="" alt="bannerImg" className={styles.home__bannerImg} />
        <img src={arrowLeft} alt="arrowRihght" className={styles.home__icon} />
      </div>
      <div className={styles.home__brandContent}>
        <h2 className={styles.home__brandTitle}>Brand new models</h2>
        <div className={styles.homee__brandArrows}>
          <img
            src={arrowLeft}
            alt="leftArrowBrand"
            className={styles.home__icon}
            style={{ transform: 'rotate(180deg)', marginRight: '16px' }}
          />
          {/*eslint-disable-next-line*/}
          <img src={arrowLeft} alt="rightArrowBrand" className={styles.home__icon} />
        </div>
      </div>
      <div className={styles.home__brandModels}>
        {newModelsProducts.map((product: Product) => (
          <UniversalCard key={product.id} product={product} />
        ))}
      </div>
      <div className={styles.home__category}>
        <h1 className={styles.home__categoryTitle}>Shop by category</h1>
        <div className={styles.home__categoryContent}>
          {categories.map(categoryElement => (
            <div key={categoryElement.name}>
              <div className={styles.home__categoryImgContent}>
                <img src={`${categoryElement.img}`} alt="" className={styles.home__categoryImg} />
              </div>
              {/*eslint-disable-next-line*/}
              <h3 className={styles.home__categoryContentTitle}>{categoryElement.name}</h3>
              {/*eslint-disable-next-line*/}
              <p className={styles.home__categoryText}>{categoryElement.productLength} models</p>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.home__pricesContent}>
        <h2 className={styles.home__pricesTitle}>Hot prices</h2>
        <div className={styles.homee__brandArrows}>
          <img
            src={arrowLeft}
            alt="leftArrowBrand"
            className={styles.home__icon}
            style={{ transform: 'rotate(180deg)', marginRight: '16px' }}
          />
          {/*eslint-disable-next-line*/}
          <img src={arrowLeft} alt="rightArrowBrand" className={styles.home__icon} />
        </div>
      </div>
      <div className={styles.home__hotPriceModels}>
        {hotPricesProducts.map((product: Product) => (
          <UniversalCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
