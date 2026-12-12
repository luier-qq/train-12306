const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,

  // 👇 核心：添加代理配置
  devServer: {
    port: 9000, // 你的前端端口
    proxy: {
      '/member': {
        target: 'http://localhost:8000', // 指向你后端的 Gateway 网关
        changeOrigin: true
      }
    }
  }
})