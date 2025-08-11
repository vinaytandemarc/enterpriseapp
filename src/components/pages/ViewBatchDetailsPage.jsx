import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { Trash2, ArrowLeft, AlertCircle } from 'lucide-react'
import DataTable from '../table/DataTable'
import Button from '../ui/Button'
import StatusBadge from '../ui/StatusBadge'
import Checkbox from '../ui/Checkbox'
import ActionButtons from '../forms/ActionButtons/ActionButtons'
import EditRecordModal from '../forms/EditRecordModal'
import EditableCell from '../forms/EditableCell/EditableCell'
import { 
  fetchBatchRecords,
  updateRecord,
  deleteRecord,
  deleteMultipleRecords,
  toggleRecordSelection,
  toggleSelectAll,
  clearSelection,
  clearError,
  resetBatchDetails
} from '../store/slices/batchDetailsSlice'

const ViewBatchDetailsPage = () => {
  const { batchId } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  
  const { 
    records, 
    selectedRecords, 
    loading, 
    error, 
    isSelectAll 
  } = useSelector((state) => state.batchDetails)

  // Inline editing state
  const [editingRowId, setEditingRowId] = useState(null)
  const [editingDraft, setEditingDraft] = useState({})

  const isEditing = (rowId) => editingRowId === rowId

  const handleStartInlineEdit = (record) => {
    setEditingRowId(record.id)
    setEditingDraft({ ...record })
  }

  const handleInlineDraftUpdate = (columnId, value) => {
    setEditingDraft(prev => ({ ...prev, [columnId]: value }))
  }

  const handleCancelInlineEdit = () => {
    setEditingRowId(null)
    setEditingDraft({})
  }

  const handleSaveInlineEdit = async (record) => {
    try {
      const changes = {}
      Object.keys(editingDraft).forEach(key => {
        const newValue = editingDraft[key]
        const oldValue = record[key]
        const newValueStr = String(newValue ?? '').trim()
        const oldValueStr = String(oldValue ?? '').trim()
        if (newValueStr !== oldValueStr) {
          changes[key] = newValue
        }
      })

      if (Object.keys(changes).length > 0) {
        await dispatch(updateRecord({ recordId: record.id, updateData: changes })).unwrap()
      }
    } catch (error) {
      console.error('Failed to save inline edits:', error)
    } finally {
      handleCancelInlineEdit()
    }
  }

  // Track modal edit state
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalEditRecord, setModalEditRecord] = useState(null)

  // Fetch batch records on component mount
  useEffect(() => {
    if (batchId) {
      dispatch(fetchBatchRecords(batchId))
    }
    
    // Cleanup on unmount
    return () => {
      dispatch(resetBatchDetails())
    }
  }, [dispatch, batchId])

  // Handle back navigation
  const handleGoBack = () => {
    navigate('/rosters')
  }

  // Handle individual record selection
  const handleRecordSelection = (recordId) => {
    dispatch(toggleRecordSelection(recordId))
  }

  // Handle select all toggle
  const handleSelectAll = () => {
    dispatch(toggleSelectAll())
  }

  // Handle modal edit
  const handleModalEdit = (record) => {
    setModalEditRecord(record)
    setIsModalOpen(true)
  }

  // Handle modal edit save
  const handleModalSave = async (recordId, formData) => {
    try {
      const changes = {}
      // Compare formData with original record to find changes
      const originalRecord = records.find(r => r.id === recordId)
      
      Object.keys(formData).forEach(key => {
        const newValue = formData[key]
        const oldValue = originalRecord[key]
        
        // Convert both to strings for comparison to handle type differences
        const newValueStr = String(newValue || '').trim()
        const oldValueStr = String(oldValue || '').trim()
        
        if (newValueStr !== oldValueStr) {
          changes[key] = newValue
        }
      })

      console.log('Changes detected:', changes) // Debug log

      if (Object.keys(changes).length > 0) {
        await dispatch(updateRecord({ 
          recordId: recordId, 
          updateData: changes 
        })).unwrap()
      } else {
        console.log('No changes detected, skipping update')
      }
    } catch (error) {
      console.error('Failed to save record via modal:', error)
      throw error // Re-throw to let modal handle the error
    }
  }

  // Handle modal close
  const handleModalClose = () => {
    setIsModalOpen(false)
    setModalEditRecord(null)
  }
  



  // Handle single record delete
  const handleDeleteRecord = async (record) => {
    if (window.confirm(`Are you sure you want to delete record ${record.rowNumber}?`)) {
      try {
        await dispatch(deleteRecord(record.id)).unwrap()
      } catch (error) {
        console.error('Failed to delete record:', error)
      }
    }
  }

  // Handle bulk delete
  const handleBulkDelete = async () => {
    if (selectedRecords.length === 0) {
      alert('Please select records to delete')
      return
    }

    if (window.confirm(`Are you sure you want to delete ${selectedRecords.length} selected records?`)) {
      try {
        await dispatch(deleteMultipleRecords(selectedRecords)).unwrap()
        dispatch(clearSelection())
        
      } catch (error) {
        console.error('Failed to delete records:', error)
      }
    }
  }



  // Clear error handler
  const handleClearError = () => {
    dispatch(clearError())
  }

  // Status options for dropdown
  const statusOptions = [
    { value: 'Success', label: 'Success' },
    { value: 'Failed', label: 'Failed' },
    { value: 'Pending', label: 'Pending' }
  ]

  // Define table columns with conditional inline editing
  const columns = useMemo(() => [
    {
      id: 'select',
      header: () => (
        <Checkbox
          checked={isSelectAll}
          onChange={handleSelectAll}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={selectedRecords.includes(row.original.id)}
          onChange={() => handleRecordSelection(row.original.id)}
        />
      ),
    },
    {
      id: 'rowNumber',
      header: 'Row #',
      accessorKey: 'rowNumber',
      cell: (info) => (
        <span className="text-sm font-medium text-gray-900">
          {info.getValue()}
        </span>
      )
    },
    {
      id: 'recordType',
      header: 'Record Type',
      accessorKey: 'recordType',
      cell: ({ row, getValue }) => (
        isEditing(row.original.id) ? (
          <EditableCell
            value={editingDraft.recordType}
            type="text"
            columnId="recordType"
            onUpdate={handleInlineDraftUpdate}
          />
        ) : (
          <span className="text-sm text-gray-900">{getValue()}</span>
        )
      )
    },
    {
      id: 'processedAt',
      header: 'Processed At',
      accessorKey: 'processedAt',
      cell: ({ row, getValue }) => (
        isEditing(row.original.id) ? (
          <EditableCell
            value={editingDraft.processedAt}
            type="date"
            columnId="processedAt"
            onUpdate={handleInlineDraftUpdate}
          />
        ) : (
          <span className="text-xs text-gray-500">{getValue()}</span>
        )
      )
    },
    {
      id: 'processedBy',
      header: 'Processed By',
      accessorKey: 'processedBy',
      cell: ({ row, getValue }) => (
        isEditing(row.original.id) ? (
          <EditableCell
            value={editingDraft.processedBy}
            type="text"
            columnId="processedBy"
            onUpdate={handleInlineDraftUpdate}
          />
        ) : (
          <span className="text-sm text-gray-700">{getValue()}</span>
        )
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      cell: ({ row, getValue }) => (
        isEditing(row.original.id) ? (
          <EditableCell
            value={editingDraft.status}
            type="select"
            columnId="status"
            onUpdate={handleInlineDraftUpdate}
            options={statusOptions}
          />
        ) : (
          <StatusBadge status={getValue()} />
        )
      )
    },
    {
      id: 'errorMessage',
      header: 'Error Message',
      accessorKey: 'errorMessage',
      cell: (info) => {
        // Error message column is always read-only, never editable
        const errorMessage = info.getValue()
        return errorMessage ? (
          <div className="flex items-center space-x-1 text-red-600">
            <AlertCircle className="h-4 w-4" />
            <span className="text-xs truncate max-w-[200px]" title={errorMessage}>
              {errorMessage}
            </span>
          </div>
        ) : (
          <span className="text-xs text-gray-400">-</span>
        )
      }
    },
    {
      id: 'createdDate',
      header: 'Created Date',
      accessorKey: 'createdDate',
      cell: (info) => {
        return (
          <span className="text-xs text-gray-600">
            {info.getValue() || '-'}
          </span>
        )
      }
    },
    {
      id: 'lastModified',
      header: 'Last Modified',
      accessorKey: 'lastModified',
      cell: (info) => (
        <span className="text-xs text-gray-500">
          {info.getValue() || '-'}
        </span>
      )
    },
    {
      id: 'sourceSystem',
      header: 'Source System',
      accessorKey: 'sourceSystem',
      cell: (info) => {
        return (
          <div className="flex items-center">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {info.getValue() || 'Unknown'}
            </span>
          </div>
        )
      }
    },
    {
      id: 'dataQualityScore',
      header: 'Quality Score',
      accessorKey: 'dataQualityScore',
      cell: (info) => {
        const score = info.getValue() || 0
        const getScoreColor = (score) => {
          if (score >= 80) return 'text-green-600 bg-green-100'
          if (score >= 60) return 'text-yellow-600 bg-yellow-100'
          return 'text-red-600 bg-red-100'
        }
        
        return (
          <div className="flex items-center">
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getScoreColor(score)}`}>
              {score}%
            </span>
          </div>
        )
      }
    },
    {
      id: 'comments',
      header: 'Comments/Notes',
      accessorKey: 'comments',
      cell: ({ row, getValue }) => (
        isEditing(row.original.id) ? (
          <EditableCell
            value={editingDraft.comments}
            type="text"
            columnId="comments"
            onUpdate={handleInlineDraftUpdate}
          />
        ) : (
          <span className="text-xs text-gray-600 truncate max-w-[200px]" title={getValue()}>
            {getValue() || '-'}
          </span>
        )
      )
    }
  ], [selectedRecords, isSelectAll, editingRowId])



  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button 
            variant="outline" 
            onClick={handleGoBack}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Rosters</span>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Batch Details: {batchId}
            </h1>
            <p className="text-gray-600">
              {records.length} records • {selectedRecords.length} selected
            </p>
          </div>
        </div>
      </div>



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

      {/* DataTable */}
      <DataTable
        data={records}
        columns={columns}
        title=""
        searchPlaceholder="Search records..."
        initialPageSize={5}
        pageSizeOptions={[5, 10, 20, 50]}
        enableSearch={true}
        enablePagination={true}
        enableActions={true}
        
        enableStickyColumns={true}
        stickyCellsInheritBg={false}
        stickyCellClassName="bg-gray-50"
        getRowClassName={(original) => {
          const status = String(original?.status || '').toLowerCase()
          if (status === 'failed') return 'bg-red-50'
          if (status === 'pending') return 'bg-yellow-50'
          return ''
        }}
        actionColumnTitle="Actions"
        maxWidth="max-w-full"
        className="bg-white rounded-lg shadow"
        customActions={
          <Button
            variant="danger"
            onClick={handleBulkDelete}
            disabled={selectedRecords.length === 0}
            className="flex items-center space-x-2"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete Selected ({selectedRecords.length})</span>
          </Button>
        }
        actionButtons={(row) => {
          const r = row.original
          const editing = isEditing(r.id)
          return (
            <ActionButtons
              isEditing={editing}
              onEdit={!editing ? () => handleStartInlineEdit(r) : undefined}
              onModalEdit={!editing ? () => handleModalEdit(r) : undefined}
              onDelete={() => handleDeleteRecord(r)}
              onSave={editing ? () => handleSaveInlineEdit(r) : undefined}
              onCancel={editing ? handleCancelInlineEdit : undefined}
            />
          )
        }}
      />

      {/* Edit Record Modal */}
      <EditRecordModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        record={modalEditRecord}
        onSave={handleModalSave}
        statusOptions={statusOptions}
      />

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg flex items-center space-x-3">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-r-transparent"></div>
            <span className="text-gray-700">Processing batch records...</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default ViewBatchDetailsPage 