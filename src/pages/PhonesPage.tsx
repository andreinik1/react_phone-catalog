import React, { useMemo } from 'react';
import styles from './modules/PhonesPage.module.scss';
import { useData } from '../context/DataContext';
import UniversalCard from '../components/UniversalCard';
import Pagination from '../components/Pagination';
import SelectPage from '../components/selectPage';
import Sorting from '../components/Sorting';
import { useUrlPagination } from '../hooks/useUrlPagination';

export const PhonesPage: React.FC = () => {
  const { products } = useData();

  const phones = useMemo(
    () => products.filter(product => product.category === 'phones'),
    [products],
  );

  //eslint-disable-next-line
  const { perPage, currentPage, totalPages, sortValue, setParams } = useUrlPagination(
    phones.length,
  );

  const sortedProducts = useMemo(() => {
    const sorted = [...phones];

    switch (sortValue) {
      case 'title':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'age':
        sorted.sort((a, b) => a.year - b.year);
        break;
      case 'price':
        sorted.sort((a, b) => a.price - b.price);
        break;
    }

    return sorted;
  }, [phones, sortValue]);

  const paginatedProducts = useMemo(() => {
    if (perPage === 0) {
      return sortedProducts;
    }

    const start = currentPage * perPage;
    const end = start + perPage;

    return sortedProducts.slice(start, end);
  }, [sortedProducts, perPage, currentPage]);

  const handleSortChange = (value: string) => {
    setParams({ sort: value });
  };

  const handlePageChange = (page: number) => {
    setParams({ page });
  };

  const handlePerPageChange = (value: number | 'all') => {
    setParams({ perPage: value, page: 0 });
  };

  return (
    <div className={styles.phonePage}>
      <div className={styles.phones}>
        <h1 className={styles.phones__title}>Mobile phones</h1>
        <p className={styles.phones__phoneCount}>{phones.length} models</p>

        <div className={styles.phones__phoneSort}>
          <Sorting sortValue={sortValue} setSortValue={handleSortChange} />

          <Pagination
            currPagination={[perPage, totalPages]}
            setCurrPagination={pagination => handlePerPageChange(pagination[0])}
            productCount={phones.length}
            setCurrentPage={handlePageChange}
          />
        </div>

        {paginatedProducts.map(phone => (
          <UniversalCard product={phone} key={phone.id} />
        ))}
        <div className={styles.phones__selectPage}>
          {perPage > 0 && (
            <SelectPage
              currPagination={totalPages}
              currentPage={currentPage}
              setCurrentPage={handlePageChange}
            />
          )}
        </div>
      </div>
    </div>
  );
};
