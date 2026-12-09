import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import Antd from 'ant-design-vue'
// 注意版本！3.x 才是这个 css
import 'ant-design-vue/dist/antd.css'
// 拿到全部图标
import * as Icons from '@ant-design/icons-vue'

const app = createApp(App)
app.use(Antd).use(store).use(router).mount('#app')

// 循环全局注册所有图标组件
const icons = Icons
for (const i in icons) {
    app.component(i, icons[i])
}
