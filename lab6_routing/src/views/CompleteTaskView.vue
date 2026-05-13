<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getTodos, saveTodos } from '../utils/storage'

const route = useRoute()
const message = ref('')

onMounted(() => {
  const taskId = Number(route.params.id)
  const todos = getTodos()
  const todo = todos.find((item) => item.id === taskId)

  if (todo) {
    todo.completed = !todo.completed
    saveTodos(todos)
    message.value = 'Task status has been changed'
  } else {
    message.value = 'Task not found'
  }
})
</script>

<template>
  <main>
    <h1>{{ message }}</h1>

    <RouterLink to="/">
      Вернуться к списку задач
    </RouterLink>
  </main>
</template>