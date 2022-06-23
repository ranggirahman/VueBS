import { createApp } from 'vue'
import router from './router'
import MainContainer from './layout/Restricted.vue'

// import from node module
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min'
import 'material-design-icons/iconfont/material-icons.css'

// other
import '../scss/custom.css'
import '../src/assets/css/material-icons.css'
import '../src/assets/css/custom.css'

const maincontainer = createApp(MainContainer)

maincontainer.use(router)
maincontainer.mount('#main-container')
