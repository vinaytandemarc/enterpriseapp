import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';

const Filter = ({ 
  globalFilter, 
  setGlobalFilter, 
  totalRows, 
  filteredRows,
  placeholder = "Search across all columns..." 
}) => {
  // Step 1: Local state for the search input
  const [searchValue, setSearchValue] = useState(globalFilter || '');

  // Step 2: Debounced search to improve performance
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setGlobalFilter(searchValue);
    }, 300); // 300ms delay

    return () => clearTimeout(timeoutId);
  }, [searchValue, setGlobalFilter]);

  // Step 3: Handle input change
  const handleInputChange = (e) => {
    setSearchValue(e.target.value);
  };

  // Step 4: Handle clear search
  const handleClear = () => {
    setSearchValue('');
    setGlobalFilter('');
  };

  return (
    <div className="mb-4">
      {/* Step 5: Search Input Container */}
      <div className="relative max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        
        <input
          type="text"
          value={searchValue}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
        />
        
        {/* Step 6: Clear Button */}
        {searchValue && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <button
              onClick={handleClear}
              className="text-gray-400 hover:text-gray-600 focus:outline-none"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
      
      {/* Step 7: Search Statistics */}
      {searchValue && (
        <div className="mt-2 text-sm text-gray-600">
          {filteredRows > 0 ? (
            <span>
              Found <span className="font-semibold">{filteredRows}</span> of{' '}
              <span className="font-semibold">{totalRows}</span> results
            </span>
          ) : (
            <span className="text-red-600">
              No results found for "<span className="font-semibold">{searchValue}</span>"
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Filter;