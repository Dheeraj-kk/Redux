import { createSlice, nanoid } from "@reduxjs/toolkit";

// we create a slice for todo feature

const initialState = {
  todos: [{ id: nanoid(), task: "Learn Redux Toolkit", isDone: false }],
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const newTodo = {
        id: nanoid(),
        task: action.payload,
        isDone: false,
      };
      state.todos.push(newTodo);
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
    markasDone: (state, action) => {
      const todoo = state.todos.find((todo) => todo.id === action.payload);
      if (todoo) {
        todoo.isDone = true;
      }
    },
  },
});

export default todoSlice.reducer;
export const { addTodo, deleteTodo, markasDone } = todoSlice.actions;
