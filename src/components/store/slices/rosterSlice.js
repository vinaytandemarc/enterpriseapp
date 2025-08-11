import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import rosterService from '../../services/rosterService'

// Async thunk for fetching roster batches
export const fetchRosterBatches = createAsyncThunk(
  'roster/fetchRosterBatches',
  async (_, { rejectWithValue }) => {
    try {
      const response = await rosterService.getRosterBatches()
      return response.data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Async thunk for creating roster batch
export const createRosterBatch = createAsyncThunk(
  'roster/createRosterBatch',
  async (batchData, { rejectWithValue }) => {
    try {
      const response = await rosterService.createRosterBatch(batchData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Async thunk for updating roster batch
export const updateRosterBatch = createAsyncThunk(
  'roster/updateRosterBatch',
  async ({ batchId, updateData }, { rejectWithValue }) => {
    try {
      const response = await rosterService.updateRosterBatch(batchId, updateData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Async thunk for deleting roster batch
export const deleteRosterBatch = createAsyncThunk(
  'roster/deleteRosterBatch',
  async (batchId, { rejectWithValue }) => {
    try {
      await rosterService.deleteRosterBatch(batchId)
      return batchId
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Async thunk for fetching statistics
export const fetchBatchStatistics = createAsyncThunk(
  'roster/fetchBatchStatistics',
  async (_, { rejectWithValue }) => {
    try {
      const response = await rosterService.getBatchStatistics()
      return response.data
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

// Initial state
const initialState = {
  batches: [],
  statistics: null,
  loading: false,
  error: null,
  selectedBatch: null,
}

// Roster slice
const rosterSlice = createSlice({
  name: 'roster',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    selectBatch: (state, action) => {
      state.selectedBatch = action.payload
    },
    clearSelectedBatch: (state) => {
      state.selectedBatch = null
    },
    updateBatchProgress: (state, action) => {
      const { batchId, progress, successCount, failureCount, status } = action.payload
      const batch = state.batches.find(b => b.batchId === batchId)
      if (batch) {
        batch.progress = progress
        batch.successCount = successCount
        batch.failureCount = failureCount
        batch.status = status
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch roster batches
      .addCase(fetchRosterBatches.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchRosterBatches.fulfilled, (state, action) => {
        state.loading = false
        state.batches = action.payload
        state.error = null
      })
      .addCase(fetchRosterBatches.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.batches = []
      })
      
      // Create roster batch
      .addCase(createRosterBatch.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createRosterBatch.fulfilled, (state, action) => {
        state.loading = false
        state.batches.unshift(action.payload)
        state.error = null
      })
      .addCase(createRosterBatch.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Update roster batch
      .addCase(updateRosterBatch.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateRosterBatch.fulfilled, (state, action) => {
        state.loading = false
        const index = state.batches.findIndex(batch => batch.batchId === action.payload.batchId)
        if (index !== -1) {
          state.batches[index] = { ...state.batches[index], ...action.payload }
        }
        state.error = null
      })
      .addCase(updateRosterBatch.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Delete roster batch
      .addCase(deleteRosterBatch.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteRosterBatch.fulfilled, (state, action) => {
        state.loading = false
        state.batches = state.batches.filter(batch => batch.batchId !== action.payload)
        state.error = null
      })
      .addCase(deleteRosterBatch.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Fetch statistics
      .addCase(fetchBatchStatistics.pending, (state) => {
        state.error = null
      })
      .addCase(fetchBatchStatistics.fulfilled, (state, action) => {
        state.statistics = action.payload
        state.error = null
      })
      .addCase(fetchBatchStatistics.rejected, (state, action) => {
        state.error = action.payload
      })
  },
})

// Export actions
export const { clearError, selectBatch, clearSelectedBatch, updateBatchProgress } = rosterSlice.actions

// Export reducer
export default rosterSlice.reducer 