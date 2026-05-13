<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getTodos, saveTodos } from '../utils/storage'

const route = useRoute()
const message = ref('')

onMounted(() => {
  const taskId = Number(route.params.id)
  const todos = getTodos()
  const filteredTodos = todos.filter((todo) => todo.id !== taskId)

  saveTodos(filteredTodos)

  message.value = 'Task deleted'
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