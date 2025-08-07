// import './assets/reset.css'
import './assets/block.css'

import { createApp } from 'vue'
import App from './App.vue'
// import router from './router'

const app = createApp(App)
// app.config.compilerOptions.isCustomElement = tag => tag.startsWith('cropper-')

// app.use(router)
app.mount('#app')
