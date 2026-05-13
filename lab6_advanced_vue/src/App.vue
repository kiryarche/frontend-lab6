<script setup>
import { ref, watch, onMounted } from 'vue'
import Popup from './components/Popup.vue'

const API_URL = 'https://jsonplaceholder.typicode.com/todos'
const USER_ID = 1

const todos = ref([])
const newTodoTitle = ref('')
const loading = ref(false)
const error = ref('')
const showDeletePopup = ref(false)
const todoToDelete = ref(null)

onMounted(() => {
  const savedTodos = localStorage.getItem('todos')

  if (savedTodos) {
    todos.value = JSON.parse(savedTodos)
  }
})

watch(
  todos,
  () => {
    localStorage.setItem('todos', JSON.stringify(todos.value))
  },
  { deep: true }
)

async function addTodo() {
  const title = newTodoTitle.value.trim()

  if (!title) {
    return
  }

  loading.value = true
  error.value = ''

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      body: JSON.stringify({
        title: title,
        completed: false,
        userId: USER_ID
      }),
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error('Ошибка добавления задачи')
    }

    const createdTodo = await response.json()

    todos.value.push({
      id: Date.now(),
      title: createdTodo.title,
      completed: createdTodo.completed,
      userId: USER_ID
    })

    newTodoTitle.value = ''
  } catch (e) {
    error.value = 'Не удалось добавить задачу'
  } finally {
    loading.value = false
  }
}

async function toggleTodo(todo) {
  loading.value = true
  error.value = ''

  try {
    const response = await fetch(`${API_URL}/${todo.id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        completed: !todo.completed
      }),
      headers: {
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error('Ошибка изменения задачи')
    }

    todo.completed = !todo.completed
  } catch (e) {
    error.value = 'Не удалось изменить задачу'
  } finally {
    loading.value = false
  }
}

function askDeleteTodo(todo) {
  todoToDelete.value = todo
  showDeletePopup.value = true
}

async function confirmDeleteTodo() {
  if (!todoToDelete.value) {
    return
  }

  loading.value = true
  error.value = ''

  try {
    const response = await fetch(`${API_URL}/${todoToDelete.value.id}`, {
      method: 'DELETE'
    })

    if (!response.ok) {
      throw new Error('Ошибка удаления задачи')
    }

    todos.value = todos.value.filter((todo) => todo.id !== todoToDelete.value.id)

    showDeletePopup.value = false
    todoToDelete.value = null
  } catch (e) {
    error.value = 'Не удалось удалить задачу'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="container">
    <h1>Todo List</h1>

    <form class="form" @submit.prevent="addTodo">
      <input
        v-model="newTodoTitle"
        type="text"
        placeholder="Введите новую задачу"
      />

      <button type="submit" :disabled="loading">
        Добавить
      </button>
    </form>

    <p v-if="error" class="error">
      {{ error }}
    </p>

    <p v-if="loading">
      Выполняется запрос...
    </p>

    <ul class="todo-list">
      <li
        v-for="todo in todos"
        :key="todo.id"
        class="todo-item"
      >
        <label>
          <input
            type="checkbox"
            :checked="todo.completed"
            @change="toggleTodo(todo)"
          />

          <span :class="{ completed: todo.completed }">
            {{ todo.title }}
          </span>
        </label>

        <button @click="askDeleteTodo(todo)">
          Удалить
        </button>
      </li>
    </ul>

    <p v-if="todos.length === 0">
      Список задач пуст.
    </p>

    <Popup
      :show="showDeletePopup"
      @close="showDeletePopup = false"
    >
      <h2>Удаление задачи</h2>

      <p>
        Вы действительно хотите удалить задачу
        "{{ todoToDelete?.title }}"?
      </p>

      <button @click="confirmDeleteTodo">
        Да, удалить
      </button>

      <button @click="showDeletePopup = false">
        Отмена
      </button>
    </Popup>
  </main>
</template>

<style scoped>
.container {
  max-width: 760px;
  margin: 40px auto;
  padding: 24px;
  font-family: Arial, sans-serif;
  color: #222;
  background: #ffffff;
  border-radius: 10px;
}

h1 {
  text-align: center;
  color: #222;
  margin-bottom: 24px;
}

.form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

input[type='text'] {
  flex: 1;
  padding: 10px;
  font-size: 16px;
  color: #222;
  background: #fff;
  border: 1px solid #aaa;
  border-radius: 4px;
}

button {
  padding: 10px 14px;
  cursor: pointer;
  color: #222;
  background: #f2f2f2;
  border: 1px solid #888;
  border-radius: 4px;
  font-size: 15px;
}

button:hover {
  background: #e6e6e6;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.todo-list {
  padding: 0;
  list-style: none;
}

.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #ccc;
  margin-bottom: 10px;
  padding: 12px;
  border-radius: 6px;
  background: #f8f8f8;
  color: #222;
}

.todo-item label {
  display: flex;
  align-items: center;
  gap: 8px;
}

.todo-item span {
  color: #222;
  font-size: 16px;
}

.completed {
  text-decoration: line-through;
  color: #777;
}

.error {
  color: #b00020;
  font-weight: bold;
}
</style>