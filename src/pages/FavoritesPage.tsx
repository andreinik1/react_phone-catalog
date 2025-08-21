import React from 'react';
import styles from './modules/PhonesPage.module.scss';
import { useData } from '../context/DataContext';
import UniversalCard from '../components/UniversalCard';

export const FavoritesPage: React.FC = () => {
  const { productsInFavs } = useData();

  return (
    <div className={styles.phonePage} style={{ marginBottom: '40px' }}>
      <div className={styles.phones}>
        <h1 className={styles.phones__title}>Favourites</h1>
        {/* eslint-disable-next-line*/}
        <p className={styles.phones__phoneCount}>{productsInFavs.length} models</p>

        {productsInFavs.map(product => (
          <UniversalCard product={product} key={product.id} />
        ))}
      </div>
    </div>
  );
};
