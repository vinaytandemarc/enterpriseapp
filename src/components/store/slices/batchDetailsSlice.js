import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import batchDetailsService from '../../services/batchDetailsService'

// Async thunk for fetching batch records
export const fetchBatchRecords = createAsyncThunk(
  'batchDetails/fetchBatchRecords',
  async (batchId, { rejectWithValue }) => {
    try {
      const response = await batchDetailsService.getBatchRecords(batchId)
      return { batchId, records: response.data }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Async thunk for updating a single record
export const updateRecord = createAsyncThunk(
  'batchDetails/updateRecord',
  async ({ recordId, updateData }, { rejectWithValue }) => {
    try {
      const response = await batchDetailsService.updateRecord(recordId, updateData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Async thunk for updating multiple records
export const updateMultipleRecords = createAsyncThunk(
  'batchDetails/updateMultipleRecords',
  async (records, { rejectWithValue }) => {
    try {
      const response = await batchDetailsService.updateMultipleRecords(records)
      return response.data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Async thunk for deleting single record
export const deleteRecord = createAsyncThunk(
  'batchDetails/deleteRecord',
  async (recordId, { rejectWithValue }) => {
    try {
      await batchDetailsService.deleteRecord(recordId)
      return recordId
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Async thunk for deleting multiple records
export const deleteMultipleRecords = createAsyncThunk(
  'batchDetails/deleteMultipleRecords',
  async (recordIds, { rejectWithValue }) => {
    try {
      await batchDetailsService.deleteMultipleRecords(recordIds)
      return recordIds
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Async thunk for adding new record
export const addRecord = createAsyncThunk(
  'batchDetails/addRecord',
  async ({ batchId, recordData }, { rejectWithValue }) => {
    try {
      const response = await batchDetailsService.addRecord(batchId, recordData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Async thunk for fetching batch summary
export const fetchBatchSummary = createAsyncThunk(
  'batchDetails/fetchBatchSummary',
  async (batchId, { rejectWithValue }) => {
    try {
      const response = await batchDetailsService.getBatchSummary(batchId)
      return response.data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Initial state
const initialState = {
  records: [],
  selectedRecords: [],
  editedRecords: {},
  currentBatchId: null,
  batchSummary: null,
  loading: false,
  error: null,
  isSelectAll: false,
}

// Batch Details slice
const batchDetailsSlice = createSlice({
  name: 'batchDetails',
  initialState,
  reducers: {
    // Initialize/replace records with a provided array (used for static/dummy data)
    setRecords: (state, action) => {
      state.records = Array.isArray(action.payload) ? action.payload : []
      state.selectedRecords = []
      state.editedRecords = {}
      state.isSelectAll = false
      state.error = null
    },
    // Selection management
    toggleRecordSelection: (state, action) => {
      const recordId = action.payload
      const index = state.selectedRecords.indexOf(recordId)
      
      if (index > -1) {
        state.selectedRecords.splice(index, 1)
      } else {
        state.selectedRecords.push(recordId)
      }
      
      // Update select all state
      state.isSelectAll = state.selectedRecords.length === state.records.length
    },

    toggleSelectAll: (state) => {
      if (state.isSelectAll) {
        state.selectedRecords = []
        state.isSelectAll = false
      } else {
        state.selectedRecords = state.records.map(record => record.id)
        state.isSelectAll = true
      }
    },

    clearSelection: (state) => {
      state.selectedRecords = []
      state.isSelectAll = false
    },

    // Editing management
    updateLocalRecord: (state, action) => {
      const { recordId, field, value } = action.payload
      
      if (!state.editedRecords[recordId]) {
        state.editedRecords[recordId] = {}
      }
      
      state.editedRecords[recordId][field] = value
      
      // Also update in records array for immediate UI feedback
      const record = state.records.find(r => r.id === recordId)
      if (record) {
        record[field] = value
      }
    },

    clearEditedRecords: (state) => {
      state.editedRecords = {}
    },

    removeEditedRecord: (state, action) => {
      const recordId = action.payload
      delete state.editedRecords[recordId]
    },

    // Error management
    clearError: (state) => {
      state.error = null
    },

    // Reset state
    resetBatchDetails: (state) => {
      return initialState
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch batch records
      .addCase(fetchBatchRecords.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchBatchRecords.fulfilled, (state, action) => {
        state.loading = false
        state.records = action.payload.records
        state.currentBatchId = action.payload.batchId
        state.selectedRecords = []
        state.editedRecords = {}
        state.isSelectAll = false
        state.error = null
      })
      .addCase(fetchBatchRecords.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.records = []
      })

      // Update single record
      .addCase(updateRecord.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateRecord.fulfilled, (state, action) => {
        state.loading = false
        console.log('Redux updateRecord.fulfilled - payload:', action.payload) // Debug log
        const index = state.records.findIndex(record => record.id === action.payload.id)
        console.log('Redux updateRecord.fulfilled - found index:', index) // Debug log
        if (index !== -1) {
          console.log('Redux updateRecord.fulfilled - updating record at index', index) // Debug log
          state.records[index] = { ...state.records[index], ...action.payload }
        }
        // Remove from edited records
        delete state.editedRecords[action.payload.id]
        state.error = null
      })
      .addCase(updateRecord.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // Update multiple records
      .addCase(updateMultipleRecords.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateMultipleRecords.fulfilled, (state, action) => {
        state.loading = false
        action.payload.forEach(updatedRecord => {
          const index = state.records.findIndex(record => record.id === updatedRecord.id)
          if (index !== -1) {
            state.records[index] = { ...state.records[index], ...updatedRecord }
          }
        })
        state.editedRecords = {}
        state.error = null
      })
      .addCase(updateMultipleRecords.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // Delete single record
      .addCase(deleteRecord.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteRecord.fulfilled, (state, action) => {
        state.loading = false
        state.records = state.records.filter(record => record.id !== action.payload)
        state.selectedRecords = state.selectedRecords.filter(id => id !== action.payload)
        delete state.editedRecords[action.payload]
        state.error = null
      })
      .addCase(deleteRecord.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // Delete multiple records
      .addCase(deleteMultipleRecords.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteMultipleRecords.fulfilled, (state, action) => {
        state.loading = false
        const deletedIds = action.payload
        state.records = state.records.filter(record => !deletedIds.includes(record.id))
        state.selectedRecords = []
        state.isSelectAll = false
        // Clear edited records for deleted items
        deletedIds.forEach(id => delete state.editedRecords[id])
        state.error = null
      })
      .addCase(deleteMultipleRecords.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // Add new record
      .addCase(addRecord.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addRecord.fulfilled, (state, action) => {
        state.loading = false
        // Add new record with updated row number
        const newRecord = {
          ...action.payload,
          rowNumber: state.records.length + 1
        }
        state.records.push(newRecord)
        state.error = null
      })
      .addCase(addRecord.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      // Fetch batch summary
      .addCase(fetchBatchSummary.fulfilled, (state, action) => {
        state.batchSummary = action.payload
      })
      .addCase(fetchBatchSummary.rejected, (state, action) => {
        state.error = action.payload
      })
  },
})

// Export actions
export const { 
  setRecords,
  toggleRecordSelection, 
  toggleSelectAll, 
  clearSelection,
  updateLocalRecord,
  clearEditedRecords,
  removeEditedRecord,
  clearError,
  resetBatchDetails
} = batchDetailsSlice.actions

// Export reducer
export default batchDetailsSlice.reducer 