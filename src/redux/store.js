import { configureStore } from '@reduxjs/toolkit'
import pasterReducer from '../redux/pasteSlice'

export const store = configureStore({
  reducer: {
    paste: pasterReducer,
  },
})