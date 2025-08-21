import React, { useState } from 'react';
import style from './Pagination.module.scss';
import arrow from '../../images/icons/arrowDown.png';

type Props = {
  currPagination: number[];
  setCurrPagination: (currPagination: number[]) => void;
  productCount: number;
  setCurrentPage: (page: number) => void;
};

const Pagination: React.FC<Props> = ({
  currPagination,
  setCurrPagination,
  productCount,
  setCurrentPage,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (value: string) => {
    const itemsPerPage = Number(value);
    //eslint-disable-next-line
    const pageCount = itemsPerPage === 0 ? 0 : Math.ceil(productCount / itemsPerPage);

    setCurrentPage(0);
    setCurrPagination([itemsPerPage, pageCount]);
    setIsOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <p className={style.pagination__title}>Items on page</p>
      <div className={style.selectWrapper}>
        <select
          className={style.pagination__selecting}
          value={currPagination[0]}
          onChange={e => handleChange(e.target.value)}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
        >
          <option value="4">4</option>
          <option value="8">8</option>
          <option value="16">16</option>
          <option value="0">All</option>
        </select>

        <img
          src={arrow}
          alt="arrow"
          className={`${style.selectArrow} ${isOpen ? style.selectArrowRotated : ''}`}
        />
      </div>
    </div>
  );
};

export default Pagination;
