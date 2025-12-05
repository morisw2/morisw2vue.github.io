import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "My Awesome Project",
  description: "A VitePress Site",
  /*locales: {
    root: {
      label: 'Chinese',
      lang: 'zh'
    },
    zh: {
      label: 'Chinese',
      lang: 'zh', // 可选，将作为 `lang` 属性添加到 `html` 标签中
      link: '/zh/guide' // 默认 /fr/ -- 显示在导航栏翻译菜单上，可以是外部的

      // 其余 locale 特定属性...
    }
  },*/
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '/markdown-examples' },
      { text: '菜单', link: '/api/' },
    {
      text: '菜单1',
      items: [
        { text: 'GitHub', link: 'https://github.com/...' },
        { text: '更新日志', link: '/changelog' }
      ]
    },
    {
      text: '菜单2',
      items: [
        { text: 'GitHub', link: 'https://github.com/...' },
        { text: '更新日志', link: '/changelog' }
      ]
    },
    {
      text: '菜单3',
      items: [
        { text: 'GitHub', link: 'https://github.com/...' },
        { text: '更新日志', link: '/changelog' }
      ]
    }
    ],
search: {
    provider: 'local',
    options: {
      // 可选：自定义搜索提示
      placeholder: '搜索文档...'
    }
  },
    sidebar: [
      {
        text: 'Examples',
        items: [
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' },
          { text: 'doc布局', link: '/index2' },
          { text: 'page布局', link: '/index3' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2019-present Evan You'
    }
  }
})
