import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteTodo, selectTodos, toggleTodo } from "../features/todosSlice";
import TodoItem from "./TodoItem";
import styles from "../styles/todoList.module.css";

const TodoList: React.FC = () => {
  const todos = useSelector(selectTodos);
  const dispatch = useDispatch();

  return (
    <ul className={styles.list}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={() => dispatch(toggleTodo(todo.id))}
          onDelete={() => dispatch(deleteTodo(todo.id))}
        />
      ))}
    </ul>
  );
};

export default TodoList;

// import React from 'react'
// import { useSelector, useDispatch } from 'react-redux'
// import { selectTodos, toggleTodo, deleteTodo } from '../features/todosSlice'
// import TodoItem from './TodoItem'
// import styles from '../styles/todoList.module.css'

// const TodoList: React.FC = () => {
//   const todos = useSelector(selectTodos)
//   const dispatch = useDispatch()

//   return (
//     <ul className={styles.list}>
//       {todos.map(todo => (
//         <TodoItem
//           key={todo.id}
//           todo={todo}
//           onToggle={() => dispatch(toggleTodo(todo.id))}
//           onDelete={() => dispatch(deleteTodo(todo.id))}
//         />
//       ))}
//     </ul>
//   )
// }

// export default TodoList
