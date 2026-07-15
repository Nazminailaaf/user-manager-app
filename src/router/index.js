import { createRouter, createWebHistory } from 'vue-router'
import UserList from '../views/UserList.vue'
import AddUser from '../views/AddUser.vue'
import EditUser from '../views/EditUser.vue'

const routes = [
  { path: '/', name: 'user-list', component: UserList },
  { path: '/add', name: 'add-user', component: AddUser },
  { path: '/edit/:id', name: 'edit-user', component: EditUser },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
