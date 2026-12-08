<template>
  <div class="app">
    <header class="topbar">
      <button class="menu-button" type="button" @click="open = !open">
        {{ open ? '关闭菜单' : '菜单' }}
      </button>
      <router-link class="brand" to="/">Best Wu</router-link>
      <p class="contact">
        <span>wechat: 1227321179</span>
        <span>email: itwujt@sina.com</span>
      </p>
    </header>
    <div class="shell">
      <aside class="sidebar" :class="{ open }">
        <nav aria-label="文章">
          <section v-for="group in categories" :key="group.name" class="group">
            <h2>{{ group.name }}</h2>
            <router-link
              v-for="post in group.posts"
              :key="post.route"
              :to="post.route"
              :class="{ current: route.path === post.route, draft: post.status !== '已还原' }"
              @click="open = false"
            >
              {{ post.menu }}
            </router-link>
          </section>
        </nav>
      </aside>
      <main class="content" @click="open = false">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { categories } from './posts'

const route = useRoute()
const open = ref(false)
</script>
