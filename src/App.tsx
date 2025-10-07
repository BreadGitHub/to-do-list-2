import './App.css'
import styles from './styles/app.module.css'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

function App() {

  return (
    <div className={styles.appContainer}>
      <h1>Todo list</h1>
      <TodoInput/>
      <TodoList/>
    </div>
  )
}

export default App
