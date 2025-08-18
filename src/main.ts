import { createApp } from 'vue'
import pinia from './store/index'
import App from './pages/App/App.vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import MainPage from './components/MainPage/MainPage.vue'
import Favorites from './pages/Favorites/Favorites.vue'
import ItemsListPage from './pages/ItemsListPage/ItemsListPage.vue'
import CartPage from './pages/CartPage/CartPage.vue'


const app = createApp(App)

const routes = [
  { path: '/', component: ItemsListPage },
  { path: '/favorites', component: Favorites },
  { path: '/cart', component: CartPage },
  { path: '/profile', component: MainPage },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

app.use(pinia)
app.use(router)

app.mount('#app')
