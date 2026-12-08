<template>
  <article class="home">
    <h1>Best Wu 的技术博客</h1>
    <section v-for="group in categories" :key="group.name">
      <h2>{{ group.name }}</h2>
      <ul>
        <li v-for="post in group.posts" :key="post.route">
          <router-link :to="post.route">{{ post.title }}</router-link>
        </li>
      </ul>
    </section>
  </article>
</template>

<script setup>
import { categories } from '../posts'
</script>
