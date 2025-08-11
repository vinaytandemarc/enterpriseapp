import { configureStore } from '@reduxjs/toolkit'
import authSlice from './slices/authSlice'
import rosterSlice from './slices/rosterSlice'
import batchDetailsSlice from './slices/batchDetailsSlice'

export const store = configureStore({
  reducer: {
    auth: authSlice,
    roster: rosterSlice,
    batchDetails: batchDetailsSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
})

export default store 