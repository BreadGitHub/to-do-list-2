import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addTodo } from "../features/todosSlice"
import styles from '../styles/todoInput.module.css'

const TodoInput = () => {
    const [text, setText] = useState('')
    const dispatch = useDispatch()

    const handleAdd = () => {
        if (text.trim()) {
            dispatch(addTodo(text))
            setText('')
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleAdd()
        }
    }

    return (
        <div className={styles.inputContainer}>
            <input type="text" placeholder="add new todo" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={handleKeyDown} className={styles.input}/>
            <button onClick={handleAdd} className={styles.addButton}>Add</button>
        </div>
    )
}

export default TodoInput