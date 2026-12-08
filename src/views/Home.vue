<template>
  <article class="home">
    <h1>Best Wu 的技术博客</h1>
    <p>笔记按主题放在左边。点开一篇即可阅读，正文来自仓库里的 Markdown。</p>
    <section v-for="group in categories" :key="group.name">
      <h2>{{ group.name }}</h2>
      <ul>
        <li v-for="post in group.posts" :key="post.route">
          <router-link :to="post.route">{{ post.title }}</router-link>
          <span v-if="post.status !== '已还原'" class="draft">未写正文</span>
        </li>
      </ul>
    </section>
  </article>
</template>

<script setup>
import { categories } from '../posts'
</script>
