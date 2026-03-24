import {configureStore} from '@reduxjs/toolkit';
import todoReducer from '../features/Todo/todoSlice'; 

// we call this configureStore function to create the store
export const store = configureStore({
    reducer: todoReducer,
});