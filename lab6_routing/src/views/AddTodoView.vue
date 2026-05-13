<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { getTodos, saveTodos, getNextId } from '../utils/storage'

const router = useRouter()
const title = ref('')

function addTodo() {
  const trimmedTitle = title.value.trim()

  if (!trimmedTitle) {
    return
  }

  const todos = getTodos()

  const newTodo = {
    id: getNextId(todos),
    title: trimmedTitle,
    completed: false
  }

  todos.push(newTodo)
  saveTodos(todos)

  router.push('/')
}
</script>

<template>
  <main>
    <h1>Добавить задачу</h1>

    <form class="form" @submit.prevent="addTodo">
      <input
        v-model="title"
        type="text"
        placeholder="Введите задачу"
      />

      <button type="submit">
        Добавить
      </button>
    </form>
  </main>
</template>

<style scoped>
.form {
  display: flex;
  gap: 10px;
}

input {
  flex: 1;
  padding: 10px;
  color: #222;
  background: white;
  border: 1px solid #aaa;
}

button {
  padding: 10px 14px;
  cursor: pointer;
}
</style>