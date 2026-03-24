import React from 'react'
import {useSelector} from 'react-redux'
import Todoform from './Todoform';
import { useDispatch } from 'react-redux';
import { deleteTodo, markasDone } from '../features/Todo/todoSlice';

const Todo = () => {
    const todos= useSelector((state)=> state.todos);
    console.log(todos);
   const dispatch = useDispatch();

    const deleteHandler =(id)=>{
    dispatch(deleteTodo(id));
    }
    const doneHandler =(id)=>{
    dispatch(markasDone(id));
    }
  return (
    <div>
      <Todoform/>
      <h2>Todo Component</h2>
      <ul>
        {
          todos.map((todo)=>{
           return <li key = {todo.id}>{todo.task} &nbsp;
           <button onClick={()=> deleteHandler(todo.id)}>Delete</button> &nbsp;
           <button onClick={()=> doneHandler(todo.id)}>Mark as Done</button>
           </li>
          })
        }
      </ul>
    </div>
  )
}

export default Todo
