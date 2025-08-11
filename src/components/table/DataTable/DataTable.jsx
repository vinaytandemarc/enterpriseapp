import React, { useState, useMemo } from 'react';
import { 
    useReactTable,
    createColumnHelper,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    flexRender,
} from '@tanstack/react-table';
import ActionButtons from '../../forms/ActionButtons/ActionButtons';
import Filter from './Filter';
import Pagination from './Pagination';
// ColumnVisibilityToggle removed

const DataTable = ({
  // Required Props
  data = [],                           // Array of data objects
  columns = [],                        // Array of column definitions
  
  // Optional Configuration Props
  title = "Data Table",                // Table title
  searchPlaceholder = "Search...",     // Search input placeholder
  initialPageSize = 5,                 // Default page size
  pageSizeOptions = [5, 10, 20, 50],   // Available page size options
  
  // Feature Toggle Props
  enableSearch = true,                 // Show/hide search functionality
  enablePagination = true,             // Show/hide pagination
  showTableInfo = false,               // Show/hide table statistics
  // enableColumnVisibility removed
  
  // Custom Actions Props
  customActions = null,                // Custom action buttons in table controls
  
  // Actions Props
  enableActions = false,               // Show/hide actions column
  onEdit = null,                       // Edit handler function
  onDelete = null,                     // Delete handler function
  actionColumnTitle = "Actions",       // Actions column header
  actionButtons = null,                // Custom action buttons render function
  
  // Sticky Column Props
  enableStickyColumns = false,         // Enable/disable sticky first and last columns
  
  // Styling Props
  className = "",                      // Additional CSS classes
  maxWidth = "max-w-6xl",             // Container max width
  // Empty State Behavior
  showEmptyState = true,                // When true, render an empty-state card if no data; otherwise render table with headers only
  // Row/Cell customization
  getRowClassName = null,               // Optional function (rowOriginal, row) => string of classes for <tr>
  stickyCellsInheritBg = false,         // When true and sticky columns enabled, sticky cells use bg-inherit instead of bg-white
  stickyCellClassName = '',             // Optional classes applied to sticky cells when stickyCellsInheritBg is false
}) => {
  // Global filter state
  const [globalFilter, setGlobalFilter] = useState('');

  // Pagination state
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: initialPageSize,
  });

  // Create column helper
  const columnHelper = createColumnHelper();
  
  // Process column definitions
  const tableColumns = useMemo(() => {
    let processedColumns = [];
    
    // If no columns provided, auto-generate from first data object
    if (columns.length === 0 && data.length > 0) {
      processedColumns = Object.keys(data[0]).map(key => 
        columnHelper.accessor(key, {
          header: key.charAt(0).toUpperCase() + key.slice(1), // Capitalize first letter
          cell: info => info.getValue(),
        })
      );
    } else {
      // Process provided column definitions
      processedColumns = columns.map(colDef => {
        return columnHelper.accessor(colDef.id || colDef.accessorKey, {
          header: colDef.header || colDef.id,
          cell: colDef.cell || (info => info.getValue()),
        });
      });
    }
    
    // Add actions column if enabled
    if (enableActions && (onEdit || onDelete || actionButtons)) {
      const actionsColumn = columnHelper.display({
        id: 'actions',
        header: actionColumnTitle,
        cell: ({ row }) => {
          // Use custom action buttons if provided
          if (actionButtons) {
            return actionButtons(row);
          }
          
          // Default action buttons
          return (
            <ActionButtons
              onEdit={onEdit ? () => onEdit(row.original) : null}
              onDelete={onDelete ? () => onDelete(row.original) : null}
            />
          );
        },
      });
      processedColumns.push(actionsColumn);
    }
    
    return processedColumns;
  }, [columns, data, columnHelper, enableActions, onEdit, onDelete, actionColumnTitle]);

  // Create table instance
  const table = useReactTable({
    data,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: 'includesString',
    state: {
      globalFilter,
      pagination,
    },
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    initialState: {
      columnVisibility: {}, // All columns visible by default
    },
  });

  // Handle empty data: optionally render an empty-state card, otherwise render table with headers
  const shouldRenderEmptyState = showEmptyState && (!data || data.length === 0);
  if (shouldRenderEmptyState) {
    return (
      <div className={`p-6 ${maxWidth} mx-auto ${className}`}>
        <h1 className="text-2xl font-bold mb-6 text-gray-800">{title}</h1>
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-lg text-gray-500">No data available</p>
          <p className="text-sm text-gray-400 mt-2">Please provide data to display in the table</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`p-6 ${maxWidth} mx-auto ${className}`}>
      {/* Table Title */}
      <h1 className="text-2xl font-bold mb-6 text-gray-800">{title}</h1>
      
      {/* Table Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        {/* Search Filter */}
        {enableSearch && (
          <div className="flex-1 max-w-md">
            <Filter
              globalFilter={globalFilter}
              setGlobalFilter={setGlobalFilter}
              totalRows={data.length}
              filteredRows={table.getFilteredRowModel().rows.length}
              placeholder={searchPlaceholder}
            />
          </div>
        )}
        
        {/* Custom Actions (Column visibility removed) */}
        <div className="flex items-center gap-3">{customActions}</div>
      </div>
      
      {/* Table Container with Enhanced Horizontal Scrolling */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Scroll Indicator */}
        <div className="relative">
          {/* Horizontal Scroll Container */}
          <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            {/* Table with minimum width to ensure columns don't get too cramped */}
            <table className="w-full" style={{ minWidth: 'max-content' }}>
              {/* Table Header */}
              <thead className="bg-gray-50 sticky top-0 z-10">
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header, index) => (
                      <th
                        key={header.id}
                        className={`px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap border-r border-gray-200 last:border-r-0 ${
                          // Make first column (usually checkbox) and last column (usually actions) sticky only if enabled
                          enableStickyColumns ? (
                            index === 0 ? 'sticky left-0 bg-gray-50 z-20' : 
                            index === headerGroup.headers.length - 1 ? 'sticky right-0 bg-gray-50 z-20' : ''
                          ) : ''
                        }`}
                        style={{ 
                          minWidth: header.id === 'select' ? '60px' : 
                                   header.id === 'actions' ? '120px' : 
                                   '150px' // Minimum width for data columns
                        }}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              
              {/* Table Body */}
              <tbody className="bg-white divide-y divide-gray-200">
                {table.getRowModel().rows.map(row => (
                  <tr
                    key={row.id}
                    className={`hover:bg-gray-50 transition-colors ${
                      typeof getRowClassName === 'function' ? getRowClassName(row.original, row) : ''
                    }`}
                  >
                    {row.getVisibleCells().map((cell, index) => (
                      <td 
                        key={cell.id} 
                        className={`px-4 py-3 whitespace-nowrap text-sm text-gray-900 border-r border-gray-100 last:border-r-0 ${
                          // Make first column (usually checkbox) and last column (usually actions) sticky only if enabled
                          enableStickyColumns ? (
                            index === 0 
                              ? `sticky left-0 ${stickyCellsInheritBg ? 'bg-inherit' : (stickyCellClassName || 'bg-white')} z-10` 
                              : index === row.getVisibleCells().length - 1 
                                ? `sticky right-0 ${stickyCellsInheritBg ? 'bg-inherit' : (stickyCellClassName || 'bg-white')} z-10` 
                                : ''
                          ) : ''
                        }`}
                        style={{ 
                          minWidth: cell.column.id === 'select' ? '60px' : 
                                   cell.column.id === 'actions' ? '120px' : 
                                   '150px' // Minimum width for data columns
                        }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Scroll Hints */}
          <div className="absolute top-0 right-0 h-full w-8 bg-gradient-to-l from-white to-transparent pointer-events-none opacity-50"></div>
          <div className="absolute top-0 left-0 h-full w-8 bg-gradient-to-r from-white to-transparent pointer-events-none opacity-50"></div>
        </div>
        
        {/* No Search Results Message */}
        {table.getFilteredRowModel().rows.length === 0 && globalFilter && (
          <div className="text-center py-8 text-gray-500">
            <p>No results found for "<span className="font-medium">{globalFilter}</span>"</p>
            <p className="text-sm mt-2">Try adjusting your search terms.</p>
          </div>
        )}
      </div>
      
      {/* Pagination Controls */}
      {enablePagination && (
        <Pagination
          table={table}
          className="mt-6"
          showPageInfo={true}
          showNavigationInfo={true}
          showPageSizeSelector={true}
          pageSizeOptions={pageSizeOptions}
        />
      )}
    </div>
  );
};

export default DataTable; 