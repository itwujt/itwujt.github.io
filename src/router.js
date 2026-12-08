import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import NotFound from './views/NotFound.vue'
import { posts } from './posts'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    ...posts.map((post) => ({
      path: post.route,
      component: post.component,
      meta: post,
    })),
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.meta?.title ? `${to.meta.title} · Best Wu` : 'Best Wu'
})

export default router
