<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useTodoStore } from '../stores/todoStore'

const route = useRoute()
const todoStore = useTodoStore()
const message = ref('')

onMounted(() => {
  const taskId = Number(route.params.id)

  todoStore.deleteTodo(taskId)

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