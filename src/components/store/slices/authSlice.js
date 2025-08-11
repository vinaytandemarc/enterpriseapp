import { createSlice } from '@reduxjs/toolkit'

// Initial state for authentication
const initialState = {
  isAuthenticated: false,
  user: null,
  loading: false,
  error: null,
}

// Auth slice with reducers for login/logout actions
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true
      state.error = null
    },
    loginSuccess: (state, action) => {
      state.loading = false
      state.isAuthenticated = true
      state.user = action.payload
      state.error = null
    },
    loginFailure: (state, action) => {
      state.loading = false
      state.isAuthenticated = false
      state.user = null
      state.error = action.payload
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
      state.error = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
})

// Export actions for use in components
export const { loginStart, loginSuccess, loginFailure, logout, clearError } = authSlice.actions

// Export reducer for store
export default authSlice.reducer 