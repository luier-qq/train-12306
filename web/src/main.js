import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import Antd, {notification} from 'ant-design-vue';
import 'ant-design-vue/dist/antd.css';
import * as Icons from '@ant-design/icons-vue';
import axios from 'axios';
import './assets/js/enums';

const app = createApp(App);
app.use(Antd).use(store).use(router).mount('#app');

// 全局使用图标
const icons = Icons;
for (const i in icons) {
    app.component(i, icons[i]);
}

/**
 * axios拦截器
 */
// 请求拦截器
axios.interceptors.request.use(function (config) {
    console.log('请求参数：', config);
    // 👇 加了可选链 ?. ，如果是空对象就不会报错
    const _token = store.state.member?.token;
    if (_token) {
        config.headers.token = _token;
        console.log("请求headers增加token:", _token);
    }
    return config;
}, error => {
    return Promise.reject(error);
});

// 响应拦截器
axios.interceptors.response.use(function (response) {
    console.log('返回结果：', response);
    return response;
}, error => {
    console.log('返回错误：', error);

    // 👇 加了保护壳，防止 error.response 为空导致白屏
    if (error.response) {
        const status = error.response.status;
        if (status === 401) {
            console.log("未登录或登录超时，跳到登录页");
            store.commit("setMember", {});
            notification.error({ description: "未登录或登录超时" });
            router.push('/login');
        } else {
            notification.error({ description: error.response.data.message || '请求失败' });
        }
    } else {
        notification.error({ description: "网络连接失败，请检查后端服务是否启动！" });
    }
    return Promise.reject(error);
});

// 这里配置代理的基础路径，确保你的 .env 文件里有 VUE_APP_SERVER
axios.defaults.baseURL = process.env.VUE_APP_SERVER;

console.log('环境：', process.env.NODE_ENV);
console.log('服务端：', process.env.VUE_APP_SERVER);