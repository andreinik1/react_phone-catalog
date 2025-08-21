// hooks/useUrlPagination.ts
import { useSearchParams } from 'react-router-dom';

export const useUrlPagination = (totalItems: number) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const perPageParam = searchParams.get('perPage');
  const pageParam = searchParams.get('page');
  const sortParam = searchParams.get('sort');

  const perPage = perPageParam === 'all' ? 0 : Number(perPageParam || 0);
  const currentPage = Math.max((Number(pageParam) || 1) - 1, 0);
  const sortValue = sortParam || '';

  const totalPages = perPage === 0 ? 0 : Math.ceil(totalItems / perPage);
  //eslint-disable-next-line
  const setParams = (newParams: { perPage?: number | 'all'; page?: number; sort?: string }) => {
    const updated = new URLSearchParams(searchParams.toString());

    if (newParams.perPage !== undefined) {
      //eslint-disable-next-line
      updated.set('perPage', newParams.perPage === 0 ? 'all' : String(newParams.perPage));
    }

    if (newParams.page !== undefined) {
      updated.set('page', String(newParams.page + 1));
    }

    if (newParams.sort !== undefined) {
      if (newParams.sort) {
        updated.set('sort', newParams.sort);
      } else {
        updated.delete('sort');
      }
    }

    setSearchParams(updated);
  };

  return {
    perPage,
    currentPage,
    totalPages,
    sortValue,
    setParams,
  };
};
