import React, { useState } from 'react';
import style from './Sorting.module.scss';
import arrow from '../../images/icons/arrowDown.png';
import { useSearchParams } from 'react-router-dom';

type Props = {
  sortValue: string;
  setSortValue: (valueSort: string) => void;
};

const Sorting: React.FC<Props> = ({ sortValue, setSortValue }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const handleChange = (sortParam: string) => {
    setSortValue(sortParam);
    setIsOpen(false);

    const params = new URLSearchParams(searchParams);

    if (!sortParam) {
      params.delete('sort');
    } else {
      params.set('sort', sortParam);
    }

    setSearchParams(params);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <p className={style.sorting__title}>Sort by</p>
      <div className={style.selectWrapper}>
        <select
          className={style.sorting__selecting}
          value={sortValue}
          onChange={e => {
            handleChange(e.target.value);
          }}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
        >
          <option value="age">Newest</option>
          <option value="title">Alphabetically</option>
          <option value="price">Cheapest</option>
          <option value="">All </option>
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

export default Sorting;
