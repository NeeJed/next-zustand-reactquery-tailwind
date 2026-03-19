import React, { memo } from "react";
import { ITasksData } from "../stores/tasksStore";

interface IPaginationProps extends Pick<ITasksData, "totalPages"> {
  currentPage: number;
  onPageChange: (page: number) => void;
}

const Pagination = memo(
  ({ totalPages, currentPage, onPageChange }: IPaginationProps) => {
    if (totalPages <= 1) return null;

    let pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    if (pages.length > 10) {
      if (currentPage > 5) {
        if (currentPage + 5 > pages.length) {
          pages = pages.slice(pages.length - 10, pages.length);
        } else {
          pages = pages.slice(currentPage - 5, currentPage + 5);
        }
      } else {
        pages = pages.slice(0, 10);
      }
    }

    return (
      <div className="flex justify-center gap-2 flex-wrap mt-4">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded disabled:opacity-50"
        >
          Предыдущая
        </button>
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-3 py-1 rounded ${
              page === currentPage
                ? "bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded disabled:opacity-50"
        >
          Следующая
        </button>
      </div>
    );
  }
);

export default Pagination;
