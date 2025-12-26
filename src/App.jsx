import React, { useState, useEffect } from 'react'

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem('todos')
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  })
  const [text, setText] = useState('')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  function addTodo(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos(prev => [
      { id: Date.now(), text: trimmed, done: false },
      ...prev
    ])
    setText('')
  }

  function toggleTodo(id) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  function clearCompleted() {
    setTodos(prev => prev.filter(t => !t.done))
  }

  return (
    <div className="app">
      <h1 className="title">Todos</h1>

      <form onSubmit={addTodo} className="add-form">
        <input
          className="input"
          placeholder="Add a new todo..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button className="btn" type="submit">Add</button>
      </form>

      <ul className="todo-list">
        {todos.length === 0 && <li className="empty">No todos yet</li>}
        {todos.map(todo => (
          <li key={todo.id} className={`todo ${todo.done ? 'done' : ''}`}>
            <label>
              <input type="checkbox" checked={todo.done} onChange={() => toggleTodo(todo.id)} />
              <span className="todo-text">{todo.text}</span>
            </label>
            <button className="del" onClick={() => deleteTodo(todo.id)}>✕</button>
          </li>
        ))}
      </ul>

      <div className="footer">
        <span>{todos.filter(t => !t.done).length} left</span>
        <div>
          <button className="btn small" onClick={() => setTodos([])}>Clear all</button>
          <button className="btn small" onClick={clearCompleted}>Clear completed</button>
        </div>
      </div>
    </div>
  )
}

export default App
