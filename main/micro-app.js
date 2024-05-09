const microApps = [
  {
    name: 'sub-vue2',
    entry: '//localhost:7101',
    activeRule: '/sub-vue2',
    container: '#subapp-container', // 子应用挂载的div
    props: {
      routerBase: '/sub-vue2' // 下发路由给子应用，子应用根据该值去定义qiankun环境下的路由
    }
  },
  {
    name: 'sub-react',
    entry: '//localhost:7100',
    activeRule: '/sub-react',
    container: '#subapp-container', // 子应用挂载的div
    props: {
      routerBase: '/sub-react'
    }
  }
]

export default microApps