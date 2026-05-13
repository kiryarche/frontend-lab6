<script setup>
import { RouterLink } from 'vue-router'
import { useTodoStore } from '../stores/todoStore'

const todoStore = useTodoStore()
</script>

<template>
  <main>
    <h1>Todo List with Pinia</h1>

    <p v-if="todoStore.todos.length === 0">
      Список задач пуст.
    </p>

    <ul v-else class="todo-list">
      <li
        v-for="todo in todoStore.todos"
        :key="todo.id"
        class="todo-item"
      >
        <div>
          <strong>#{{ todo.id }}</strong>

          <RouterLink :to="`/task/${todo.id}`">
            {{ todo.title }}
          </RouterLink>

          <span v-if="todo.completed" class="done">
            выполнена
          </span>

          <span v-else class="not-done">
            не выполнена
          </span>
        </div>

        <div class="actions">
          <RouterLink :to="`/task/${todo.id}/complete`">
            Изменить статус
          </RouterLink>

          <RouterLink :to="`/task/${todo.id}/delete`">
            Удалить
          </RouterLink>
        </div>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.todo-list {
  padding: 0;
  list-style: none;
}

.todo-item {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  border: 1px solid #ccc;
  padding: 12px;
  margin-bottom: 10px;
  border-radius: 6px;
  background: #f8f8f8;
}

.actions {
  display: flex;
  gap: 10px;
}

.done {
  margin-left: 10px;
  color: green;
}

.not-done {
  margin-left: 10px;
  color: red;
}

a {
  color: #1a5fb4;
}
</style>