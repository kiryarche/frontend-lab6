<script setup>
import { onMounted } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { useTodoStore } from './stores/todoStore'

const todoStore = useTodoStore()

onMounted(() => {
  todoStore.loadTodos()
})
</script>

<template>
  <div class="app">
    <nav class="nav">
      <RouterLink to="/">Список задач</RouterLink>
      <RouterLink to="/add">Добавить задачу</RouterLink>
      <RouterLink to="/about">О нас</RouterLink>
    </nav>

    <RouterView />
  </div>
</template>

<style scoped>
.app {
  max-width: 800px;
  margin: 40px auto;
  padding: 20px;
  font-family: Arial, sans-serif;
  color: #222;
  background: white;
  border-radius: 10px;
}

.nav {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.nav a {
  color: #1a5fb4;
  text-decoration: none;
  font-weight: bold;
}

.nav a.router-link-active {
  text-decoration: underline;
}
</style>