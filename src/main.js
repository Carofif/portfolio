import { createApp } from 'vue'
import { Field, Input, Modal, Notification, Select } from 'buefy'
import App from './App.vue'
import router from './router'
import './assets/styles/main.scss'

const app = createApp(App)

app.use(router)
;[Field, Input, Modal, Notification, Select].forEach(composant => app.use(composant))

app.mount('#app')
