import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import DataTable from '../../table/DataTable'
import StatusBadge from '../../ui/StatusBadge'
import ProgressBar from '../../ui/ProgressBar'
import { 
  fetchRosterBatches,
  clearError 
} from '../../store/slices/rosterSlice'

const BatchRecordsTab = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { batches, loading, error } = useSelector((state) => state.roster)

  // Fetch data on component mount
  useEffect(() => {
    dispatch(fetchRosterBatches())
  }, [dispatch])

  // Handle batch row click to view details
  const handleBatchClick = (batch) => {
    navigate(`/rosters/${batch.batchId}`)
  }

  // Clear error when component unmounts or user dismisses
  const handleClearError = () => {
    dispatch(clearError())
  }

  // Define table columns according to requirements
  const columns = useMemo(() => [
    {
      id: 'batchId',
      header: 'Batch ID',
      accessorKey: 'batchId',
      cell: (info) => (
        <button
          onClick={() => handleBatchClick(info.row.original)}
          className="font-mono text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
        >
          {info.getValue()}
        </button>
      )
    },
    {
      id: 'source',
      header: 'Source',
      accessorKey: 'source',
      cell: (info) => (
        <button
          onClick={() => handleBatchClick(info.row.original)}
          className="text-sm text-gray-900 hover:text-gray-700 cursor-pointer text-left w-full"
        >
          {info.getValue()}
        </button>
      )
    },
    {
      id: 'totalRecords',
      header: 'Total Records',
      accessorKey: 'totalRecords',
      cell: (info) => (
        <button
          onClick={() => handleBatchClick(info.row.original)}
          className="text-sm font-medium text-gray-900 hover:text-gray-700 cursor-pointer"
        >
          {info.getValue()?.toLocaleString()}
        </button>
      )
    },
    {
      id: 'successCount',
      header: 'Success Count',
      accessorKey: 'successCount',
      cell: (info) => (
        <button
          onClick={() => handleBatchClick(info.row.original)}
          className="text-sm font-medium text-green-600 hover:text-green-800 cursor-pointer"
        >
          {info.getValue()?.toLocaleString()}
        </button>
      )
    },
    {
      id: 'failureCount',
      header: 'Failure Count',
      accessorKey: 'failureCount',
      cell: (info) => (
        <button
          onClick={() => handleBatchClick(info.row.original)}
          className="text-sm font-medium text-red-600 hover:text-red-800 cursor-pointer"
        >
          {info.getValue()?.toLocaleString()}
        </button>
      )
    },
    {
      id: 'timeStamp',
      header: 'Time Stamp',
      accessorKey: 'timeStamp',
      cell: (info) => (
        <button
          onClick={() => handleBatchClick(info.row.original)}
          className="text-xs text-gray-500 hover:text-gray-700 cursor-pointer"
        >
          {info.getValue()}
        </button>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      cell: (info) => (
        <button
          onClick={() => handleBatchClick(info.row.original)}
          className="cursor-pointer"
        >
          <StatusBadge status={info.getValue()} />
        </button>
      )
    },
    {
      id: 'progress',
      header: 'Progress Bar',
      accessorKey: 'progress',
      cell: (info) => (
        <button
          onClick={() => handleBatchClick(info.row.original)}
          className="w-32 cursor-pointer"
        >
          <ProgressBar progress={info.getValue()} size="sm" />
        </button>
      )
    }
  ], [navigate])

  return (
    <div className="space-y-4">      

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded flex justify-between items-center">
          <span>{error}</span>
          <button 
            onClick={handleClearError}
            className="text-red-500 hover:text-red-700 ml-4"
          >
            ✕
          </button>
        </div>
      )}

      {/* DataTable - Full Width */}
      <DataTable
        data={batches}
        columns={columns}
        title=""
        searchPlaceholder="Search batches..."
        initialPageSize={15}
        pageSizeOptions={[10, 15, 25, 50, 100]}
        enableSearch={true}
        enablePagination={true}
        enableActions={false}
        maxWidth="max-w-full"
        className="bg-white rounded-lg shadow hover:shadow-md transition-shadow"
      />

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg flex items-center space-x-3">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-r-transparent"></div>
            <span className="text-gray-700">Loading roster batches...</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default BatchRecordsTab 