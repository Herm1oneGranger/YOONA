const { createApp } = Vue;

createApp({
  data() {
    return {
      searchKeyword: '',
      activeCategory: '全部',
      isModalOpen: false,
      currentArticle: null,
      draft: {
        title: '',
        category: '',
        summary: '',
        content: ''
      },
      articles: [
        {
          id: 1,
          title: 'Vue 组件规范',
          category: '研发',
          summary: '统一组件命名、目录结构和 props 设计规范。',
          content: '组件命名采用 PascalCase，通用组件放在 /components/base；复杂模块建议拆分容器组件与展示组件。',
          updatedAt: '2026-05-20'
        },
        {
          id: 2,
          title: '新员工入职流程',
          category: '人事',
          summary: '包括账号开通、权限申请和导师安排。',
          content: '入职前 3 天提交账号申请单，第一周内完成安全培训，第二周安排业务影子学习。',
          updatedAt: '2026-05-18'
        },
        {
          id: 3,
          title: '客户问题分级处理',
          category: '运营',
          summary: '按 P1/P2/P3 优先级响应客户反馈。',
          content: 'P1 30 分钟内响应，P2 4 小时内响应，P3 1 个工作日内响应，并在知识库同步处理结论。',
          updatedAt: '2026-05-15'
        }
      ]
    };
  },
  computed: {
    categories() {
      return [...new Set(this.articles.map((item) => item.category))];
    },
    filteredArticles() {
      return this.articles.filter((item) => {
        const matchCategory = this.activeCategory === '全部' || item.category === this.activeCategory;
        const keyword = this.searchKeyword.trim().toLowerCase();
        const text = `${item.title}${item.summary}${item.content}`.toLowerCase();
        return matchCategory && (!keyword || text.includes(keyword));
      });
    }
  },
  methods: {
    selectArticle(article) {
      this.currentArticle = article;
    },
    openCreateModal() {
      this.isModalOpen = true;
    },
    closeCreateModal() {
      this.isModalOpen = false;
      this.draft = { title: '', category: '', summary: '', content: '' };
    },
    createArticle() {
      if (!this.draft.title || !this.draft.category || !this.draft.summary || !this.draft.content) {
        alert('请完整填写信息');
        return;
      }

      const newArticle = {
        id: Date.now(),
        ...this.draft,
        updatedAt: new Date().toISOString().slice(0, 10)
      };

      this.articles.unshift(newArticle);
      this.currentArticle = newArticle;
      this.closeCreateModal();
    }
  },
  mounted() {
    this.currentArticle = this.articles[0];
  }
}).mount('#app');
