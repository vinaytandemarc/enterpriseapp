import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const Pagination = ({
  table,
  showPageSizeSelector = true,
  showPageInfo = true,
  showNavigationInfo = true,
  pageSizeOptions = [5, 10, 20, 50],
  className = "",
}) => {
  // Step 1: Get pagination state from table
  const {
    getState,
    getPageCount,
    getCanPreviousPage,
    getCanNextPage,
    previousPage,
    nextPage,
    setPageIndex,
    setPageSize,
    getFilteredRowModel,
  } = table;

  const { pageIndex, pageSize } = getState().pagination;
  const totalFilteredRows = getFilteredRowModel().rows.length;
  const totalPages = getPageCount();

  // Step 2: Calculate display information
  const startRow = totalFilteredRows === 0 ? 0 : pageIndex * pageSize + 1;
  const endRow = Math.min((pageIndex + 1) * pageSize, totalFilteredRows);

  // Step 3: Handle page size change
  const handlePageSizeChange = (newPageSize) => {
    setPageSize(Number(newPageSize));
  };

  // Step 4: Handle direct page navigation
  const handlePageChange = (newPageIndex) => {
    setPageIndex(newPageIndex);
  };

  return (
    <div className={`flex items-center justify-between ${className}`}>
      {/* Step 5: Left side - Page Information */}
      {showPageInfo && (
        <div className="flex items-center gap-2 text-sm text-gray-700">
          {totalFilteredRows > 0 ? (
            <span>
              Showing <span className="font-medium">{startRow}</span> to{' '}
              <span className="font-medium">{endRow}</span> of{' '}
              <span className="font-medium">{totalFilteredRows}</span> results
            </span>
          ) : (
            <span>No results to show</span>
          )}
        </div>
      )}

      {/* Step 6: Center - Navigation Controls */}
      {showNavigationInfo && totalPages > 1 && (
        <div className="flex items-center gap-2">
          {/* First Page Button */}
          <button
            onClick={() => handlePageChange(0)}
            disabled={!getCanPreviousPage()}
            className="p-2 rounded-md border border-gray-300 text-gray-500 hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-500 transition-colors"
            title="Go to first page"
            aria-label="Go to first page"
          >
            <ChevronsLeft size={16} />
          </button>

          {/* Previous Page Button */}
          <button
            onClick={() => previousPage()}
            disabled={!getCanPreviousPage()}
            className="p-2 rounded-md border border-gray-300 text-gray-500 hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-500 transition-colors"
            title="Go to previous page"
            aria-label="Go to previous page"
          >
            <ChevronLeft size={16} />
          </button>

          {/* Page Numbers Display */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">
              Page{' '}
              <span className="font-medium">{pageIndex + 1}</span> of{' '}
              <span className="font-medium">{totalPages}</span>
            </span>
          </div>

          {/* Next Page Button */}
          <button
            onClick={() => nextPage()}
            disabled={!getCanNextPage()}
            className="p-2 rounded-md border border-gray-300 text-gray-500 hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-500 transition-colors"
            title="Go to next page"
            aria-label="Go to next page"
          >
            <ChevronRight size={16} />
          </button>

          {/* Last Page Button */}
          <button
            onClick={() => handlePageChange(totalPages - 1)}
            disabled={!getCanNextPage()}
            className="p-2 rounded-md border border-gray-300 text-gray-500 hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-gray-500 transition-colors"
            title="Go to last page"
            aria-label="Go to last page"
          >
            <ChevronsRight size={16} />
          </button>
        </div>
      )}

      {/* Step 7: Right side - Page Size Selector */}
      {showPageSizeSelector && (
        <div className="flex items-center gap-2">
          <label htmlFor="pageSize" className="text-sm text-gray-700 font-medium">
            Show:
          </label>
          <select
            id="pageSize"
            value={pageSize}
            onChange={(e) => handlePageSizeChange(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size} rows
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
};

export default Pagination;