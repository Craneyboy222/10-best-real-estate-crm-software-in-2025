import React from 'react';
import { usePagination, DOTS } from '../hooks/usePagination';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/solid';
import clsx from 'clsx';

interface PaginationProps {
  onPageChange: (page: number) => void;
  totalCount: number;
  siblingCount?: number;
  currentPage: number;
  pageSize: number;
  className?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  onPageChange,
  totalCount,
  siblingCount = 1,
  currentPage,
  pageSize,
  className
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  let lastPage = paginationRange[paginationRange.length - 1];
  return (
    <ul className={clsx('flex list-none', className)}>
      <li
        className={clsx('p-2 cursor-pointer', {
          'text-gray-300': currentPage === 1
        })}
        onClick={onPrevious}
      >
        <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
      </li>
      {paginationRange.map((pageNumber, index) => {
        if (pageNumber === DOTS) {
          return <li key={index} className="p-2">...</li>;
        }

        return (
          <li
            key={index}
            className={clsx('p-2 cursor-pointer', {
              'text-blue-500': pageNumber === currentPage
            })}
            onClick={() => onPageChange(Number(pageNumber))}
          >
            {pageNumber}
          </li>
        );
      })}
      <li
        className={clsx('p-2 cursor-pointer', {
          'text-gray-300': currentPage === lastPage
        })}
        onClick={onNext}
      >
        <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
      </li>
    </ul>
  );
};

export default Pagination;