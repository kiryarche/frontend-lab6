<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { getTodos } from '../utils/storage'

const route = useRoute()
const taskId = Number(route.params.id)

const task = computed(() => {
  return getTodos().find((todo) => todo.id === taskId)
})
</script>

<template>
  <main>
    <template v-if="task">
      <h1>Задача #{{ task.id }}</h1>

      <p>
        <strong>Название:</strong> {{ task.title }}
      </p>

      <p>
        <strong>Статус:</strong>
        {{ task.completed ? 'выполнена' : 'не выполнена' }}
      </p>

      <RouterLink :to="`/task/${task.id}/complete`">
        Изменить статус
      </RouterLink>

      <br />

      <RouterLink :to="`/task/${task.id}/delete`">
        Удалить
      </RouterLink>
    </template>

    <p v-else>
      Задача не найдена.
    </p>
  </main>
</template>