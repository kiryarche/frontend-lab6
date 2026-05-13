const STORAGE_KEY = 'routing_todos'

export function getTodos() {
  const savedTodos = localStorage.getItem(STORAGE_KEY)

  if (!savedTodos) {
    return []
  }

  return JSON.parse(savedTodos)
}

export function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

export function getNextId(todos) {
  if (todos.length === 0) {
    return 1
  }

  return Math.max(...todos.map((todo) => todo.id)) + 1
}