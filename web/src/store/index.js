import { createStore } from 'vuex'

export default createStore({
  state: {
    // 👇 核心：定义 member 对象，给个空对象作为初始值
    member: {}
  },
  getters: {
  },
  mutations: {
    // 👇 核心：定义 setMember 方法，用来保存登录信息
    setMember(state, _member) {
      console.log('存储会员信息：', _member);
      state.member = _member;
    }
  },
  actions: {
  },
  modules: {
  }
})