import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './styles/global.css'

const loading = document.getElementById('app-loading')
if (loading) loading.remove()

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.config.errorHandler = (err, _instance, info) => {
  console.error('Vue Error:', err, info)
}
app.mount('#app')
