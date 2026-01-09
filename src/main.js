import { createApp } from 'vue'   // 引入Vue
import './style.css'   // 引入全局样式
import App from './App.vue'  // 引入根组件App.vue

// 引入路由
import router from './router'
//引入ElementPlus
import ElementPlus from "element-plus";
//引入ElementPlus样式
import "element-plus/dist/index.css";
//引入ElementPlus图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
//引入中文语言包
import zhCn from 'element-plus/es/locale/lang/zh-cn'
//引入 pinia
import { createPinia } from 'pinia'
//创建 pinia 实例
const pinia = createPinia()

// 创建Vue应用实例
var app = createApp(App);

// 使用路由、ElementPlus和pinia并挂载应用
app.use(ElementPlus, {locale: zhCn}).use(router).use(pinia).mount('#app')
//全局注册图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}