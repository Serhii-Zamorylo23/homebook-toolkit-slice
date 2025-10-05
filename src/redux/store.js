import { configureStore } from "@reduxjs/toolkit"
import { phonebookReducer } from "./homebookSlice"

export const store=configureStore({
    reducer: phonebookReducer,
})