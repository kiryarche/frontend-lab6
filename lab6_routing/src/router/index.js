import { createRouter, createWebHistory } from 'vue-router'

import TodoListView from '../views/TodoListView.vue'
import AddTodoView from '../views/AddTodoView.vue'
import TaskView from '../views/TaskView.vue'
import DeleteTaskView from '../views/DeleteTaskView.vue'
import CompleteTaskView from '../views/CompleteTaskView.vue'
import AboutView from '../views/AboutView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: TodoListView
    },
    {
      path: '/add',
      component: AddTodoView
    },
    {
      path: '/task/:id',
      component: TaskView
    },
    {
      path: '/task/:id/delete',
      component: DeleteTaskView
    },
    {
      path: '/task/:id/complete',
      component: CompleteTaskView
    },
    {
      path: '/about',
      component: AboutView
    }
  ]
})

export default router