import { configureStore } from "@reduxjs/toolkit";
import todosReducer from './features/todosSlice'

export const store = configureStore({
    reducer: {
        todos: todosReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AddDispatch = typeof store.dispatch