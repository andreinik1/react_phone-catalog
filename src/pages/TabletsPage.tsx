import React, { useMemo } from 'react';
import styles from './modules/PhonesPage.module.scss';
import { useData } from '../context/DataContext';
import UniversalCard from '../components/UniversalCard';
import Pagination from '../components/Pagination';
import SelectPage from '../components/selectPage';
import Sorting from '../components/Sorting';
import { useUrlPagination } from '../hooks/useUrlPagination';

export const TabletsPage: React.FC = () => {
  const { products } = useData();

  const tablets = useMemo(
    () => products.filter(product => product.category === 'tablets'),
    [products],
  );

  //eslint-disable-next-line
  const { perPage, currentPage, totalPages, sortValue, setParams } = useUrlPagination(
    tablets.length,
  );

  const sortedProducts = useMemo(() => {
    const sorted = [...tablets];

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
  }, [tablets, sortValue]);

  const paginatedProducts = useMemo(() => {
    if (perPage === 0) {
      return sortedProducts;
    }

    const start = currentPage * perPage;
    const end = start + perPage;

    return sortedProducts.slice(start, end);
  }, [sortedProducts, perPage, currentPage]);

  const handleSortChange = (value: string) => setParams({ sort: value });
  const handlePageChange = (page: number) => setParams({ page });
  //eslint-disable-next-line
  const handlePerPageChange = (value: number | 'all') => setParams({ perPage: value, page: 0 });

  return (
    <div className={styles.phonePage}>
      <div className={styles.phones}>
        <h1 className={styles.phones__title}>Tablets</h1>
        <p className={styles.phones__phoneCount}>{tablets.length} models</p>
        <div className={styles.phones__phoneSort}>
          <Sorting sortValue={sortValue} setSortValue={handleSortChange} />
          <Pagination
            currPagination={[perPage, totalPages]}
            setCurrPagination={pagination => handlePerPageChange(pagination[0])}
            productCount={tablets.length}
            setCurrentPage={handlePageChange}
          />
        </div>

        {paginatedProducts.map(tablet => (
          <UniversalCard product={tablet} key={tablet.id} />
        ))}
      </div>

      {perPage > 0 && (
        <SelectPage
          currPagination={totalPages}
          currentPage={currentPage}
          setCurrentPage={handlePageChange}
        />
      )}
    </div>
  );
};
