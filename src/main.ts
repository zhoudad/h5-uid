import { createApp } from 'vue'
import TDesign from 'tdesign-mobile-vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'
import 'tdesign-mobile-vue/es/style/index.css'

const app = createApp(App)

app.use(TDesign).use(router)

app.mount('#app')
