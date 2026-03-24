import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/Todo/todoSlice";
export default function Todoform() {
    const[task, setTask] = useState("")
    const dispatch = useDispatch();

    const sumbitHandler = (e)=>{
        e.preventDefault();
        dispatch(addTodo(task));
        setTask("");
    }
  return (
    <>
      <form onSubmit={sumbitHandler}>
        <input
          type="text"
          name="task"
          value={task}
          onChange={(e)=>{
            return setTask(e.target.value);
          }}
        />
        <button>Add Task</button>
      </form>
    </>
  );
}
