import React from 'react';
import styles from './selectPage.module.scss';
import arrow from '../../images/icons/arrowRight.png';
import clsx from 'clsx';

type Props = {
  currPagination: number;
  currentPage: number;
  setCurrentPage: (currentPage: number) => void;
};

//eslint-disable-next-line
const SelectPage: React.FC<Props> = ({ currPagination, currentPage, setCurrentPage }) => {
  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < currPagination - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleChange = (i: number) => {
    setCurrentPage(i);
  };

  return (
    <div className={styles.selectPageWrapper}>
      {/*eslint-disable-next-line */}
      <button className={styles.pageItem} onClick={handlePrev} disabled={currentPage === 0}>
        {/*eslint-disable-next-line */}
        <img src={arrow} alt="arrow" className={clsx(styles.rotatedIcon, styles.pageImg)} />
      </button>

      <ul className={styles.selectPage}>
        {Array.from({ length: currPagination }, (_, i) => (
          <li
            key={i}
            className={`${styles.pageItem} ${currentPage === i ? styles['pageItem--active'] : ''}`}
            onClick={() => handleChange(i)}
          >
            <a className={styles.pageLink}>{i + 1}</a>
          </li>
        ))}
      </ul>

      <button
        className={styles.pageItem}
        onClick={handleNext}
        disabled={currentPage === currPagination - 1}
      >
        <img src={arrow} alt="arrow" className={styles.pageImg} />
      </button>
    </div>
  );
};

export default SelectPage;
