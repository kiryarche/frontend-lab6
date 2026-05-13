import { defineStore } from 'pinia'

const STORAGE_KEY = 'pinia_todos'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: []
  }),

  actions: {
    loadTodos() {
      const savedTodos = localStorage.getItem(STORAGE_KEY)

      if (savedTodos) {
        this.todos = JSON.parse(savedTodos)
      }
    },

    saveTodos() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.todos))
    },

    getNextId() {
      if (this.todos.length === 0) {
        return 1
      }

      return Math.max(...this.todos.map((todo) => todo.id)) + 1
    },

    addTodo(title) {
      const trimmedTitle = title.trim()

      if (!trimmedTitle) {
        return
      }

      this.todos.push({
        id: this.getNextId(),
        title: trimmedTitle,
        completed: false
      })

      this.saveTodos()
    },

    toggleTodo(id) {
      const todo = this.todos.find((item) => item.id === id)

      if (todo) {
        todo.completed = !todo.completed
        this.saveTodos()
      }
    },

    deleteTodo(id) {
      this.todos = this.todos.filter((todo) => todo.id !== id)
      this.saveTodos()
    },

    getTodoById(id) {
      return this.todos.find((todo) => todo.id === id)
    }
  }
})