import React from 'react'
import styles from '../styles/todoItem.module.css'


interface TodoItemProps {
    todo: {
        id: number
        text: string
        completed: boolean
    }

    onToggle: () => void
    onDelete: () => void
}

const TodoItem: React.FC<TodoItemProps> = ({todo, onToggle, onDelete}) => {
    return (
        <li className={`&{styles.item} &{todo.completed ? styles.completed : ''}`}>
            <input type="checkbox"
            checked={todo.completed}
            onChange={onToggle}
            className={styles.checkbox} />
            <span className={styles.text}>{todo.text}</span>
            <button onClick={onDelete} className={styles.deleteButton}>Delete</button>
        </li>
    )    
}

export default TodoItem