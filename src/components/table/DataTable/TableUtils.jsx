import React from 'react';

// Table Column Width Utilities
export const getColumnWidth = (columnId, columnType = 'default') => {
  const widthMap = {
    // Fixed width columns
    select: '60px',
    actions: '120px',
    status: '100px',
    
    // Dynamic width columns based on content type
    id: '80px',
    date: '120px',
    datetime: '160px',
    boolean: '80px',
    number: '100px',
    
    // Text columns
    email: '200px',
    name: '150px',
    description: '250px',
    errorMessage: '300px',
    
    // Default
    default: '150px'
  };
  
  return widthMap[columnId] || widthMap[columnType] || widthMap.default;
};

// Table Responsive Wrapper Component
export const ResponsiveTableContainer = ({ children, showScrollHint = true }) => {
  return (
    <div className="relative">
      {/* Main table container */}
      <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        {children}
      </div>
      
      {/* Scroll hints */}
      {showScrollHint && (
        <>
          <div className="absolute top-0 right-0 h-full w-8 bg-gradient-to-l from-white to-transparent pointer-events-none opacity-50"></div>
          <div className="absolute top-0 left-0 h-full w-8 bg-gradient-to-r from-white to-transparent pointer-events-none opacity-50"></div>
        </>
      )}
      
      {/* Mobile scroll instruction */}
      <div className="sm:hidden text-center text-xs text-gray-500 mt-2">
        ← Swipe left/right to view more columns →
      </div>
    </div>
  );
};

// Column configuration helper
export const createStickyColumns = (columns) => {
  return columns.map((column, index) => {
    const isFirstColumn = index === 0;
    const isLastColumn = index === columns.length - 1;
    
    return {
      ...column,
      meta: {
        ...column.meta,
        sticky: isFirstColumn ? 'left' : isLastColumn ? 'right' : false,
        width: getColumnWidth(column.id, column.type)
      }
    };
  });
};

// Table performance helper for large datasets
export const TablePerformanceWrapper = ({ children, itemCount, threshold = 50 }) => {
  if (itemCount > threshold) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
        <div className="flex items-center">
          <div className="text-yellow-600 text-sm">
            ⚡ Large dataset detected ({itemCount} rows). Consider using pagination or filters for better performance.
          </div>
        </div>
      </div>
    );
  }
  
  return children;
};

export default {
  getColumnWidth,
  ResponsiveTableContainer,
  createStickyColumns,
  TablePerformanceWrapper
}; 